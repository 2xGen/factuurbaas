const COLLECTIONS = [
  ['invoices', 'invoices', 'facturen'],
  ['quotes', 'quotes', 'offertes'],
  ['clients', 'clients', 'klanten'],
  ['time_entries', 'timeEntries', 'uren'],
  ['incomes', 'incomes', 'inkomsten'],
  ['expenses', 'expenses', 'uitgaven'],
];

const COMPANY_FIELDS = [
  'company_name',
  'company_address',
  'company_street',
  'company_postal_code',
  'company_city',
  'company_country',
  'company_kvk',
  'company_btw',
  'company_iban',
  'hourly_rate',
  'hours_per_week',
  'weeks_per_year',
  'desired_net_monthly',
  'default_payment_term_days',
  'yearly_goal',
  'yearly_goal_year',
];

function idsOf(rows) {
  return (Array.isArray(rows) ? rows : []).map((row) => row?.id).filter(Boolean);
}

function sameIdSet(sourceRows, fileRows) {
  const source = idsOf(sourceRows);
  const file = new Set(idsOf(fileRows));
  if (source.length !== (sourceRows || []).length) return false;
  if (source.length !== file.size) return false;
  return source.every((id) => file.has(id));
}

function itemsTravelled(sourceRows, fileRows) {
  const fileById = new Map(idsOf(fileRows).map((id) => [id, fileRows.find((row) => row?.id === id)]));
  return (sourceRows || []).every((row) => {
    if (!Array.isArray(row?.items)) return true;
    const copy = fileById.get(row.id);
    return Array.isArray(copy?.items) && copy.items.length === row.items.length;
  });
}

/**
 * Compare a saved FactuurBaas file with the cloud export it was built from.
 * Returns a list of Dutch problems. Empty means the file is complete enough to offer deletion.
 */
export function validateMigrationFile(source, doc) {
  const problems = [];
  if (!source || typeof source !== 'object') {
    return ['De export is onvolledig.'];
  }
  if (!doc || doc.kind !== 'factuurbaas-admin' || doc.schemaVersion !== 1) {
    return ['Het bestand is geen geldig FactuurBaas-administratiebestand.'];
  }

  for (const [sourceKey, fileKey, label] of COLLECTIONS) {
    const sourceRows = source[sourceKey] || [];
    const fileRows = doc[fileKey] || [];
    if (!sameIdSet(sourceRows, fileRows)) {
      problems.push(`Niet alle ${label} staan in het bestand.`);
      continue;
    }
    if (!itemsTravelled(sourceRows, fileRows)) {
      problems.push(`Niet alle regels van ${label} staan in het bestand.`);
    }
  }

  const profile = source.profile || {};
  const company = doc.company || {};
  for (const field of COMPANY_FIELDS) {
    if (profile[field] == null || profile[field] === '') continue;
    if (company[field] !== profile[field]) {
      problems.push('Bedrijfsgegevens in het bestand wijken af van de online administratie.');
      break;
    }
  }

  if (profile.logo_url && !String(company.logo_url || '').startsWith('data:')) {
    problems.push('Het logo is niet volledig in het bestand opgenomen.');
  }

  return problems;
}
