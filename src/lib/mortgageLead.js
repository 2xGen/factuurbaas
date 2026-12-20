export const MORTGAGE_CONSENT_VERSION = 'haruna-2026-12-20';

export const MORTGAGE_CONSENT_TEXT =
  'Ik geef toestemming om mijn contactgegevens met Haruna B.V. te delen, zodat Haruna contact met mij kan opnemen over mijn aanvraag.';

export const MORTGAGE_PURPOSES = [
  { id: 'buy', label: 'Een woning kopen' },
  { id: 'calculate', label: 'Mijn hypotheekmogelijkheden' },
  { id: 'existing', label: 'Mijn bestaande hypotheek' },
  { id: 'other', label: 'Anders' },
];

export const ENTREPRENEUR_DURATIONS = [
  { id: 'under_1', label: 'Korter dan 1 jaar' },
  { id: '1_to_3', label: '1–3 jaar' },
  { id: 'over_3', label: 'Langer dan 3 jaar' },
  { id: 'not_started', label: 'Ik moet nog beginnen' },
];

export const MORTGAGE_STATUSES = [
  { id: 'new', label: 'New' },
  { id: 'forwarded', label: 'Forwarded' },
  { id: 'contacted', label: 'Contacted' },
  { id: 'appointment', label: 'Appointment' },
  { id: 'customer', label: 'Customer' },
  { id: 'closed_lost', label: 'Closed lost' },
  { id: 'invalid', label: 'Invalid' },
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function labelForPurpose(id) {
  return MORTGAGE_PURPOSES.find((item) => item.id === id)?.label || id || '—';
}

export function labelForDuration(id) {
  if (!id) return 'Niet ingevuld';
  return ENTREPRENEUR_DURATIONS.find((item) => item.id === id)?.label || id;
}

function clean(value, max) {
  return String(value || '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max);
}

export function firstName(fullName) {
  const part = clean(fullName, 80).split(' ')[0];
  return part || 'daar';
}

export function validateMortgageLead(body) {
  const errors = {};
  const purpose = clean(body?.mortgagePurpose, 20);
  const durationRaw = clean(body?.entrepreneurDuration, 20);
  const name = clean(body?.name, 120);
  const email = clean(body?.email, 160).toLowerCase();
  const phone = clean(body?.phone, 40);
  const consent = body?.consent === true;

  if (!MORTGAGE_PURPOSES.some((item) => item.id === purpose)) {
    errors.mortgagePurpose = 'Kies waar je advies over wilt.';
  }
  if (durationRaw && !ENTREPRENEUR_DURATIONS.some((item) => item.id === durationRaw)) {
    errors.entrepreneurDuration = 'Kies een geldige optie of ga verder zonder keuze.';
  }
  if (name.length < 2) errors.name = 'Vul je naam in.';
  if (!EMAIL_RE.test(email)) errors.email = 'Vul een geldig e-mailadres in.';
  if (phone && phone.replace(/\D/g, '').length < 8) {
    errors.phone = 'Vul een geldig telefoonnummer in of laat dit veld leeg.';
  }
  if (!consent) errors.consent = 'Geef toestemming om je gegevens met Haruna te delen.';

  if (Object.keys(errors).length) return { ok: false, errors };

  const utm = {};
  const source = body?.utm && typeof body.utm === 'object' ? body.utm : {};
  for (const key of ['utm_source', 'utm_medium', 'utm_campaign']) {
    const value = clean(source[key], 120);
    if (value) utm[key] = value;
  }

  const sourcePage = clean(body?.sourcePage, 180) || '/hypotheek-zzp';

  return {
    ok: true,
    lead: {
      mortgagePurpose: purpose,
      entrepreneurDuration: durationRaw || null,
      name,
      email,
      phone: phone || null,
      consent: true,
      sourcePage: sourcePage.startsWith('/') ? sourcePage : `/${sourcePage}`,
      landingPage: '/hypotheek-zzp',
      utm,
    },
  };
}
