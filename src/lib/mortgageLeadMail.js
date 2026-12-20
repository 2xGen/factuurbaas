import { firstName, labelForDuration, labelForPurpose } from '@/lib/mortgageLead';

const FROM = process.env.RESEND_FROM_EMAIL || 'FactuurBaas <mail@factuurbaas.nl>';
const PARTNER_TO = 'contact@haruna.nl';
const ADMIN_TO = process.env.BOEKHOUDER_LEAD_EMAIL || 'mail@factuurbaas.nl';

export function harunaForwardingEnabled() {
  return process.env.HARUNA_LEAD_FORWARDING === '1';
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatWhen(value) {
  return new Intl.DateTimeFormat('nl-NL', {
    dateStyle: 'long',
    timeStyle: 'short',
    timeZone: 'Europe/Amsterdam',
  }).format(new Date(value || Date.now()));
}

export async function sendPartnerEmail(resend, lead) {
  const phone = lead.phone || 'Niet ingevuld';
  const text = [
    'Beste Harm Jan,',
    '',
    'Via FactuurBaas is een nieuwe aanvraag voor hypotheekadvies binnengekomen.',
    '',
    'Contactgegevens',
    `Naam: ${lead.full_name}`,
    `E-mailadres: ${lead.email}`,
    `Telefoonnummer: ${phone}`,
    '',
    'Aanvraaggegevens',
    `Waar wil je advies over: ${labelForPurpose(lead.mortgage_purpose)}`,
    `Hoelang ondernemer: ${labelForDuration(lead.entrepreneur_duration)}`,
    `Referentie: ${lead.id}`,
    `Datum: ${formatWhen(lead.created_at)}`,
    'Bron: FactuurBaas.nl',
    '',
    'De aanvrager heeft toestemming gegeven om de contactgegevens met Haruna te delen en hierover benaderd te worden.',
    '',
    'Met vriendelijke groet,',
    '',
    'FactuurBaas.nl',
    '',
    'Automatische leadmelding',
  ].join('\n');

  return resend.emails.send({
    from: FROM,
    to: PARTNER_TO,
    replyTo: lead.email,
    subject: 'Nieuwe hypotheekaanvraag via FactuurBaas',
    text,
    html: `<p>Beste Harm Jan,</p><p>Via FactuurBaas is een nieuwe aanvraag voor hypotheekadvies binnengekomen.</p><p><strong>Contactgegevens</strong><br />Naam: ${escapeHtml(lead.full_name)}<br />E-mailadres: ${escapeHtml(lead.email)}<br />Telefoonnummer: ${escapeHtml(phone)}</p><p><strong>Aanvraaggegevens</strong><br />Waar wil je advies over: ${escapeHtml(labelForPurpose(lead.mortgage_purpose))}<br />Hoelang ondernemer: ${escapeHtml(labelForDuration(lead.entrepreneur_duration))}<br />Referentie: ${escapeHtml(lead.id)}<br />Datum: ${escapeHtml(formatWhen(lead.created_at))}<br />Bron: FactuurBaas.nl</p><p>De aanvrager heeft toestemming gegeven om de contactgegevens met Haruna te delen en hierover benaderd te worden.</p><p>Met vriendelijke groet,<br />FactuurBaas.nl</p><p>Automatische leadmelding</p>`,
  });
}

export async function sendAdminEmail(resend, lead, deliveryStatus) {
  const text = [
    'Hey Matthijs,',
    '',
    'Er is een nieuwe hypotheekaanvraag binnengekomen via FactuurBaas.',
    '',
    'Partner: Haruna',
    `Referentie: ${lead.id}`,
    `Datum: ${formatWhen(lead.created_at)}`,
    `Bronpagina: ${lead.source_page || '/hypotheek-zzp'}`,
    `Campagne: ${lead.utm_campaign || '—'}`,
    `Status verzending: ${deliveryStatus}`,
    '',
    'Bekijk de aanvraag in het FactuurBaas-dashboard.',
    '',
    'FactuurBaas Lead Management',
  ].join('\n');

  return resend.emails.send({
    from: FROM,
    to: ADMIN_TO,
    subject: 'Nieuwe hypotheekaanvraag via FactuurBaas',
    text,
  });
}

export async function sendApplicantEmail(resend, lead) {
  const name = firstName(lead.full_name);
  const text = [
    `Hoi ${name},`,
    '',
    'Bedankt voor je aanvraag voor hypotheekadvies via FactuurBaas!',
    '',
    'Je aanvraag is doorgestuurd naar onze samenwerkingspartner Haruna. Haruna neemt contact met je op om jouw hypotheekmogelijkheden te bespreken.',
    '',
    'Het indienen van je aanvraag is gratis en vrijblijvend. Je bent nergens toe verplicht.',
    '',
    'Met vriendelijke groet,',
    '',
    'Team FactuurBaas',
    '',
    'FactuurBaas.nl',
  ].join('\n');

  return resend.emails.send({
    from: FROM,
    to: lead.email,
    subject: 'Je aanvraag voor hypotheekadvies is ontvangen',
    text,
    html: `<p>Hoi ${escapeHtml(name)},</p><p>Bedankt voor je aanvraag voor hypotheekadvies via FactuurBaas!</p><p>Je aanvraag is doorgestuurd naar onze samenwerkingspartner Haruna. Haruna neemt contact met je op om jouw hypotheekmogelijkheden te bespreken.</p><p>Het indienen van je aanvraag is gratis en vrijblijvend. Je bent nergens toe verplicht.</p><p>Met vriendelijke groet,<br />Team FactuurBaas</p><p>FactuurBaas.nl</p>`,
  });
}
