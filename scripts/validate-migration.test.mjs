import assert from 'node:assert/strict';
import test from 'node:test';
import { validateMigrationFile } from '../src/lib/localAdmin/validateMigration.js';

function source(overrides = {}) {
  return {
    profile: {
      company_name: 'Studio Noord',
      company_kvk: '12345678',
      company_iban: 'NL00BANK',
      logo_url: 'data:image/png;base64,abc',
      referral_code: 'BAAS1234',
    },
    invoices: [{ id: 'inv-1', items: [{ name: 'Werk' }, { name: 'Reis' }] }],
    quotes: [{ id: 'q-1', items: [{ name: 'Offerte' }] }],
    clients: [{ id: 'c-1' }],
    time_entries: [{ id: 't-1' }],
    incomes: [{ id: 'i-1' }],
    expenses: [{ id: 'e-1' }],
    ...overrides,
  };
}

function fileFrom(payload) {
  return {
    kind: 'factuurbaas-admin',
    schemaVersion: 1,
    company: payload.profile,
    invoices: payload.invoices,
    quotes: payload.quotes,
    clients: payload.clients,
    timeEntries: payload.time_entries,
    incomes: payload.incomes,
    expenses: payload.expenses,
  };
}

test('a complete file has no problems', () => {
  const payload = source();
  assert.deepEqual(validateMigrationFile(payload, fileFrom(payload)), []);
});

test('a missing invoice blocks deletion', () => {
  const payload = source();
  const doc = fileFrom(payload);
  doc.invoices = [];
  const problems = validateMigrationFile(payload, doc);
  assert.equal(problems.some((problem) => problem.includes('facturen')), true);
});

test('missing invoice lines block deletion', () => {
  const payload = source();
  const doc = fileFrom(payload);
  doc.invoices = [{ id: 'inv-1', items: [{ name: 'Werk' }] }];
  const problems = validateMigrationFile(payload, doc);
  assert.equal(problems.some((problem) => problem.includes('regels')), true);
});

test('a logo that is only a storage path blocks deletion', () => {
  const payload = source();
  const doc = fileFrom(payload);
  doc.company = { ...doc.company, logo_url: 'user/logo.png' };
  const problems = validateMigrationFile(payload, doc);
  assert.equal(problems.some((problem) => problem.includes('logo')), true);
});

test('an unknown file format is rejected', () => {
  const problems = validateMigrationFile(source(), { kind: 'other' });
  assert.equal(problems.length, 1);
});
