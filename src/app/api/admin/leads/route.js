import { NextResponse } from 'next/server';
import { isAdminRequest } from '@/lib/adminAuth';
import { createServiceRoleClient } from '@/lib/supabaseAdmin';
import { MORTGAGE_STATUSES } from '@/lib/mortgageLead';
import {
  harunaForwardingEnabled,
  sendAdminEmail,
  sendApplicantEmail,
  sendPartnerEmail,
} from '@/lib/mortgageLeadMail';
import { getResendClient } from '@/lib/welcomeEmail';

export async function GET(request) {
  if (!(await isAdminRequest())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const admin = createServiceRoleClient();
  if (!admin) {
    return NextResponse.json({ error: 'Server misconfigured.' }, { status: 500 });
  }

  const type = new URL(request.url).searchParams.get('type') || 'all';
  const leads = [];

  if (type === 'all' || type === 'accounting') {
    const { data, error } = await admin
      .from('accountant_leads')
      .select('id, created_at, contact_name, email, phone, source_page, partner, source')
      .order('created_at', { ascending: false })
      .limit(200);
    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
    for (const row of data || []) {
      leads.push({
        id: row.id,
        leadType: 'accounting',
        partner: row.partner || 'wrkd',
        name: row.contact_name,
        email: row.email,
        phone: row.phone,
        createdAt: row.created_at,
        sourcePage: row.source_page || row.source,
        emailStatus: '—',
        status: '—',
        mortgagePurpose: null,
        entrepreneurDuration: null,
      });
    }
  }

  if (type === 'all' || type === 'mortgage') {
    const { data, error } = await admin
      .from('mortgage_leads')
      .select(
        'id, created_at, full_name, email, phone, source_page, partner, status, partner_email_status, mortgage_purpose, entrepreneur_duration'
      )
      .order('created_at', { ascending: false })
      .limit(200);
    if (error) {
      const missing = /mortgage_leads|schema cache|does not exist/i.test(error.message || '');
      return NextResponse.json(
        {
          error: missing
            ? 'Voer supabase/ADD_MORTGAGE_LEADS.sql uit.'
            : error.message,
        },
        { status: missing ? 503 : 500 }
      );
    }
    for (const row of data || []) {
      leads.push({
        id: row.id,
        leadType: 'mortgage',
        partner: row.partner || 'haruna',
        name: row.full_name,
        email: row.email,
        phone: row.phone,
        createdAt: row.created_at,
        sourcePage: row.source_page,
        emailStatus: row.partner_email_status || '—',
        status: row.status || 'new',
        mortgagePurpose: row.mortgage_purpose,
        entrepreneurDuration: row.entrepreneur_duration,
      });
    }
  }

  leads.sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
  return NextResponse.json({ leads, forwardingEnabled: harunaForwardingEnabled() });
}

export async function PATCH(request) {
  if (!(await isAdminRequest())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const admin = createServiceRoleClient();
  if (!admin) return NextResponse.json({ error: 'Server misconfigured.' }, { status: 500 });

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Ongeldige aanvraag.' }, { status: 400 });
  }

  const id = String(body?.id || '');
  if (!id) return NextResponse.json({ error: 'Lead ontbreekt.' }, { status: 400 });

  const { data: lead, error } = await admin.from('mortgage_leads').select('*').eq('id', id).maybeSingle();
  if (error || !lead) return NextResponse.json({ error: 'Lead niet gevonden.' }, { status: 404 });

  if (body.action === 'retry') {
    if (!harunaForwardingEnabled()) {
      return NextResponse.json(
        { error: 'Doorsturen naar Haruna staat uit. Zet HARUNA_LEAD_FORWARDING niet op 0 om opnieuw te versturen.' },
        { status: 409 }
      );
    }
    const resend = getResendClient();
    if (!resend) return NextResponse.json({ error: 'E-mail is niet geconfigureerd.' }, { status: 503 });

    const now = new Date().toISOString();
    if (lead.partner_email_status !== 'sent') {
      const partner = await sendPartnerEmail(resend, lead);
      if (partner.error) {
        await admin
          .from('mortgage_leads')
          .update({ partner_email_status: 'failed', updated_at: now })
          .eq('id', id);
        return NextResponse.json({ error: 'Doorsturen is opnieuw mislukt.' }, { status: 502 });
      }
      await admin
        .from('mortgage_leads')
        .update({
          partner_email_status: 'sent',
          partner_email_at: now,
          status: lead.status === 'new' ? 'forwarded' : lead.status,
          updated_at: now,
        })
        .eq('id', id);
    }

    if (lead.admin_email_status !== 'sent') {
      const adminMail = await sendAdminEmail(resend, lead, 'sent');
      await admin
        .from('mortgage_leads')
        .update({
          admin_email_status: adminMail.error ? 'failed' : 'sent',
          admin_email_at: adminMail.error ? null : now,
          updated_at: now,
        })
        .eq('id', id);
    }

    if (lead.applicant_email_status !== 'sent') {
      const applicant = await sendApplicantEmail(resend, lead);
      await admin
        .from('mortgage_leads')
        .update({
          applicant_email_status: applicant.error ? 'failed' : 'sent',
          applicant_email_at: applicant.error ? null : now,
          updated_at: now,
        })
        .eq('id', id);
    }

    return NextResponse.json({ ok: true });
  }

  const status = String(body?.status || '');
  if (!MORTGAGE_STATUSES.some((item) => item.id === status)) {
    return NextResponse.json({ error: 'Ongeldige status.' }, { status: 400 });
  }

  const { error: updateError } = await admin
    .from('mortgage_leads')
    .update({ status, updated_at: new Date().toISOString() })
    .eq('id', id);
  if (updateError) return NextResponse.json({ error: updateError.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}
