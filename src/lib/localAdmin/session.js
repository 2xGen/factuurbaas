/**
 * In-memory FactuurBaas administration. Never persisted to Supabase or IndexedDB.
 * Feature-flagged via NEXT_PUBLIC_LOCAL_ADMIN=1
 */

const MAX_BYTES = 20 * 1024 * 1024;

const state = {
  doc: null,
  fileName: '',
  handle: null,
  dirty: false,
  lastSavedAt: null,
  revision: 0,
};

const listeners = new Set();

export function isLocalAdminEnabled() {
  return process.env.NEXT_PUBLIC_LOCAL_ADMIN === '1';
}

export function hasOpenAdmin() {
  return Boolean(state.doc);
}

export function getAdminMeta() {
  return {
    open: Boolean(state.doc),
    fileName: state.fileName,
    dirty: state.dirty,
    lastSavedAt: state.lastSavedAt,
    revision: state.revision,
  };
}

export function subscribeAdmin(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function emit() {
  state.revision += 1;
  listeners.forEach((fn) => {
    try {
      fn(getAdminMeta());
    } catch {
      /* ignore subscriber errors */
    }
  });
}

export function emptyAdmin(fileName = 'Mijn-administratie.factuurbaas') {
  const now = new Date().toISOString();
  return {
    kind: 'factuurbaas-admin',
    schemaVersion: 1,
    createdAt: now,
    modifiedAt: now,
    company: {},
    invoices: [],
    quotes: [],
    clients: [],
    timeEntries: [],
    incomes: [],
    expenses: [],
  };
}

function assertOpen() {
  if (!state.doc) {
    throw new Error('Open eerst een administratiebestand.');
  }
}

function touch() {
  state.doc.modifiedAt = new Date().toISOString();
  state.dirty = true;
  emit();
}

export function listLocal(collection) {
  if (!state.doc) return [];
  return [...(state.doc[collection] || [])];
}

export function upsertLocal(collection, item) {
  assertOpen();
  const id = item.id || crypto.randomUUID();
  const now = new Date().toISOString();
  const next = {
    ...item,
    id,
    updated_at: now,
    created_at: item.created_at || now,
  };
  const list = state.doc[collection] || [];
  const idx = list.findIndex((row) => row.id === id);
  if (idx === -1) state.doc[collection] = [next, ...list];
  else {
    const copy = [...list];
    copy[idx] = next;
    state.doc[collection] = copy;
  }
  touch();
  return next;
}

export function removeLocal(collection, id) {
  assertOpen();
  state.doc[collection] = (state.doc[collection] || []).filter((row) => row.id !== id);
  touch();
}

export function patchLocal(collection, id, patch) {
  assertOpen();
  const list = state.doc[collection] || [];
  const idx = list.findIndex((row) => row.id === id);
  if (idx === -1) return null;
  const next = { ...list[idx], ...patch, updated_at: new Date().toISOString() };
  const copy = [...list];
  copy[idx] = next;
  state.doc[collection] = copy;
  touch();
  return next;
}

export function removeLocalWhere(collection, predicate) {
  assertOpen();
  state.doc[collection] = (state.doc[collection] || []).filter((row) => !predicate(row));
  touch();
}

function isPlainObject(value) {
  return value && typeof value === 'object' && !Array.isArray(value);
}

export function parseAdminText(text, fallbackName = 'administratie.factuurbaas') {
  if (typeof text !== 'string' || text.length > MAX_BYTES) {
    throw new Error('Bestand is te groot of ongeldig (max. 20 MB).');
  }
  let json;
  try {
    json = JSON.parse(text);
  } catch {
    throw new Error('Dit bestand is geen geldig FactuurBaas-administratiebestand.');
  }
  if (!isPlainObject(json)) throw new Error('Ongeldig administratiebestand.');

  if (json.kind === 'factuurbaas-admin' && json.schemaVersion === 1) {
    return normalizeAdmin(json);
  }

  if (json.source === 'factuurbaas.nl' || Array.isArray(json.invoices)) {
    return normalizeAdmin(importLegacyExport(json));
  }

  throw new Error('Onbekend bestandsformaat. Gebruik een .factuurbaas-bestand of een FactuurBaas-export.');
}

function asArray(value) {
  return Array.isArray(value) ? value : [];
}

function normalizeAdmin(doc) {
  return {
    kind: 'factuurbaas-admin',
    schemaVersion: 1,
    createdAt: doc.createdAt || new Date().toISOString(),
    modifiedAt: doc.modifiedAt || new Date().toISOString(),
    company: isPlainObject(doc.company) ? doc.company : {},
    invoices: asArray(doc.invoices),
    quotes: asArray(doc.quotes),
    clients: asArray(doc.clients),
    timeEntries: asArray(doc.timeEntries),
    incomes: asArray(doc.incomes),
    expenses: asArray(doc.expenses),
  };
}

function importLegacyExport(json) {
  return {
    kind: 'factuurbaas-admin',
    schemaVersion: 1,
    createdAt: json.exportedAt || new Date().toISOString(),
    modifiedAt: new Date().toISOString(),
    company: json.profile || {},
    invoices: asArray(json.invoices),
    quotes: asArray(json.quotes),
    clients: asArray(json.clients),
    timeEntries: asArray(json.time_entries || json.timeEntries),
    incomes: asArray(json.incomes),
    expenses: asArray(json.expenses),
  };
}

export function serializeAdmin() {
  assertOpen();
  return JSON.stringify(state.doc, null, 2);
}

export function openNewAdmin(fileName = 'Mijn-administratie.factuurbaas') {
  state.doc = emptyAdmin(fileName);
  state.fileName = fileName;
  state.handle = null;
  state.dirty = true;
  state.lastSavedAt = null;
  emit();
}

export function openParsedAdmin(doc, fileName, handle = null, { dirty = false } = {}) {
  state.doc = doc;
  state.fileName = fileName || 'administratie.factuurbaas';
  state.handle = handle;
  state.dirty = dirty;
  state.lastSavedAt = null;
  emit();
}

export function closeAdmin() {
  state.doc = null;
  state.fileName = '';
  state.handle = null;
  state.dirty = false;
  state.lastSavedAt = null;
  emit();
}

export function markSaved(fileName) {
  if (fileName) state.fileName = fileName;
  state.dirty = false;
  state.lastSavedAt = new Date().toISOString();
  emit();
}

export function getFileHandle() {
  return state.handle;
}

export function setFileHandle(handle) {
  state.handle = handle || null;
}

function supportsFileSystemAccess() {
  return typeof window !== 'undefined' && typeof window.showOpenFilePicker === 'function';
}

export async function pickAndOpenAdminFile() {
  if (supportsFileSystemAccess()) {
    const [handle] = await window.showOpenFilePicker({
      types: [
        {
          description: 'FactuurBaas administratie',
          accept: { 'application/json': ['.factuurbaas', '.json'] },
        },
      ],
      multiple: false,
    });
    const file = await handle.getFile();
    const text = await file.text();
    const doc = parseAdminText(text, file.name);
    openParsedAdmin(doc, file.name, handle);
    return;
  }

  await openViaInput();
}

function openViaInput() {
  return new Promise((resolve, reject) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.factuurbaas,.json,application/json';
    input.onchange = async () => {
      try {
        const file = input.files?.[0];
        if (!file) {
          reject(new Error('Geen bestand gekozen.'));
          return;
        }
        const text = await file.text();
        const doc = parseAdminText(text, file.name);
        openParsedAdmin(doc, file.name, null);
        resolve();
      } catch (err) {
        reject(err);
      }
    };
    input.click();
  });
}

export async function saveAdminFile() {
  assertOpen();
  const blob = new Blob([serializeAdmin()], { type: 'application/json' });
  const suggested = state.fileName?.endsWith('.factuurbaas')
    ? state.fileName
    : 'Mijn-administratie.factuurbaas';

  if (state.handle && typeof state.handle.createWritable === 'function') {
    try {
      const writable = await state.handle.createWritable();
      await writable.write(blob);
      await writable.close();
      markSaved(suggested);
      return { mode: 'handle' };
    } catch (err) {
      if (err?.name === 'AbortError') return { mode: 'cancelled' };
      state.handle = null;
    }
  }

  if (typeof window.showSaveFilePicker === 'function') {
    try {
      const handle = await window.showSaveFilePicker({
        suggestedName: suggested,
        types: [
          {
            description: 'FactuurBaas administratie',
            accept: { 'application/json': ['.factuurbaas'] },
          },
        ],
      });
      const writable = await handle.createWritable();
      await writable.write(blob);
      await writable.close();
      state.handle = handle;
      const file = await handle.getFile();
      markSaved(file.name || suggested);
      return { mode: 'picker' };
    } catch (err) {
      if (err?.name === 'AbortError') return { mode: 'cancelled' };
    }
  }

  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = suggested;
  a.click();
  URL.revokeObjectURL(url);
  markSaved(suggested);
  return { mode: 'download' };
}
