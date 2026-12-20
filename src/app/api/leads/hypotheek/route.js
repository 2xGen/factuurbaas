import { randomUUID } from 'crypto';
import { NextResponse } from 'next/server';
import { createServiceRoleClient } from '@/lib/supabaseAdmin';
import { MORTGAGE_CONSENT_VERSION, validateMortgageLead } from '@/lib/mortgageLead';
import {
  harunaForwardingEnabled,
  sendAdminEmail,
  sendApplicantEmail,
  sendPartnerEmail,
} from '@/lib/mortgageLeadMail';
import { getResendClient } from '@/lib/welcomeEmail';

const DUPLICATE_WINDOW_MS = 180 * 24 * 60 * 60 * 1000;
const RATE_WINDOW_MS = 60 * 60 * 1000;
const RATE_MAX = 5;
const hits = new Map();

function clientIp(request) {
  const forwarded = request.headers.get('x-forwarded-for') || '';
  return forwarded.split(',')[0].trim() || request.headers.get('x-real-ip') || 'unknown';
}

function rateLimited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((time) => now - time < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  return false;
}

async function mark(admin, id, patch) {
  if (!admin) return;
  await admin
    .from('mortgage_leads')
    .update({ ...patch, updated_at: new Date().toISOString() })
    .eq('id', id);
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Ongeldige aanvraag.' }, { status: 400 });
  }

  if (String(body?.website || '').trim()) {
    return NextResponse.json({ ok: true, forwarded: true });
  }

  if (rateLimited(clientIp(request))) {
    return NextResponse.json(
      { error: 'Er zijn te veel aanvragen verstuurd. Probeer het later opnieuw.' },
      { status: 429 }
    );
  }

  const result = validateMortgageLead(body);
  if (!result.ok) {
    return NextResponse.json(
      { error: 'Controleer de verplichte velden.', fields: result.errors },
      { status: 400 }
    );
  }

  const lead = result.lead;
  const admin = createServiceRoleClient();
  if (!admin) {
    return NextResponse.json(
      { error: 'Versturen lukt nu niet. Mail ons via mail@factuurbaas.nl.' },
      { status: 503 }
    );
  }

  const since = new Date(Date.now() - DUPLICATE_WINDOW_MS).toISOString();
  const { data: existing, error: lookupError } = await admin
    .from('mortgage_leads')
    .select('id')
    .eq('email', lead.email)
    .gte('created_at', since)
    .limit(1);

  if (lookupError) {
    console.error('mortgage lead lookup failed:', lookupError.message);
    return NextResponse.json(
      { error: 'Versturen lukt nu niet. Mail ons via mail@factuurbaas.nl.' },
      { status: 503 }
    );
  }
  if (existing?.length) {
    return NextResponse.json(
      { error: 'We hebben deze aanvraag al ontvangen. Je hoeft het formulier niet opnieuw te versturen.' },
      { status: 409 }
    );
  }

  const leadId = randomUUID();
  const now = new Date().toISOString();
  const row = {
    id: leadId,
    lead_type: 'mortgage',
    partner: 'haruna',
    full_name: lead.name,
    email: lead.email,
    phone: lead.phone,
    mortgage_purpose: lead.mortgagePurpose,
    entrepreneur_duration: lead.entrepreneurDuration,
    source_page: lead.sourcePage,
    landing_page: lead.landingPage,
    utm_source: lead.utm.utm_source || null,
    utm_medium: lead.utm.utm_medium || null,
    utm_campaign: lead.utm.utm_campaign || null,
    consent_given: true,
    consent_at: now,
    consent_text_version: MORTGAGE_CONSENT_VERSION,
    status: 'new',
    partner_email_status: harunaForwardingEnabled() ? 'pending' : 'held',
    admin_email_status: 'pending',
    applicant_email_status: 'pending',
  };

  const { error: insertError } = await admin.from('mortgage_leads').insert(row);
  if (insertError) {
    console.error('mortgage lead insert failed:', insertError.message);
    return NextResponse.json(
      { error: 'Versturen lukt nu niet. Mail ons via mail@factuurbaas.nl.' },
      { status: 503 }
    );
  }

  const stored = { ...row, created_at: now };
  const resend = getResendClient();
  let partnerStatus = row.partner_email_status;
  let forwarded = false;

  if (!harunaForwardingEnabled()) {
    partnerStatus = 'held';
  } else if (!resend) {
    partnerStatus = 'failed';
    await mark(admin, leadId, { partner_email_status: 'failed' });
  } else {
    const partner = await sendPartnerEmail(resend, stored);
    if (partner.error) {
      partnerStatus = 'failed';
      console.error('mortgage partner mail failed:', partner.error.message);
      await mark(admin, leadId, { partner_email_status: 'failed' });
    } else {
      partnerStatus = 'sent';
      forwarded = true;
      await mark(admin, leadId, {
        partner_email_status: 'sent',
        partner_email_at: new Date().toISOString(),
        status: 'forwarded',
      });
    }
  }

  if (resend) {
    const adminMail = await sendAdminEmail(resend, stored, partnerStatus);
    await mark(admin, leadId, {
      admin_email_status: adminMail.error ? 'failed' : 'sent',
      admin_email_at: adminMail.error ? null : new Date().toISOString(),
    });
    if (adminMail.error) console.error('mortgage admin mail failed:', adminMail.error.message);

    if (forwarded) {
      const applicant = await sendApplicantEmail(resend, stored);
      await mark(admin, leadId, {
        applicant_email_status: applicant.error ? 'failed' : 'sent',
        applicant_email_at: applicant.error ? null : new Date().toISOString(),
      });
      if (applicant.error) console.error('mortgage applicant mail failed:', applicant.error.message);
    } else {
      await mark(admin, leadId, { applicant_email_status: 'held' });
    }
  }

  if (!forwarded) {
    return NextResponse.json(
      {
        ok: false,
        stored: true,
        forwarded: false,
        leadId,
        error: harunaForwardingEnabled()
          ? 'Je aanvraag is opgeslagen, maar het doorsturen is niet gelukt. We proberen dit opnieuw. Je hoeft het formulier niet opnieuw te versturen.'
          : 'Je aanvraag is ontvangen en opgeslagen. Het doorsturen naar Haruna staat nog niet aan, dus Haruna heeft je gegevens nog niet ontvangen.',
      },
      { status: 503 }
    );
  }

  return NextResponse.json({ ok: true, forwarded: true, leadId });
}
