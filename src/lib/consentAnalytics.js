import { track } from '@vercel/analytics';

const STORAGE_KEY = 'factuurbaas_cookie_consent';
const CONSENT_VERSION = 1;

const ALLOWED_KEYS = new Set([
  'placement',
  'service',
  'destination',
  'partner',
  'leadType',
  'sourcePage',
  'sourceType',
  'campaign',
  'prefilled',
  'bron',
  'step',
  'legalForm',
  'source',
]);

export function hasAnalyticsConsent() {
  if (typeof window === 'undefined') return false;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw);
    return parsed?.version === CONSENT_VERSION && Boolean(parsed.analytics);
  } catch {
    return false;
  }
}

function sanitizeProperties(properties = {}) {
  const safe = {};
  for (const [key, value] of Object.entries(properties)) {
    if (!ALLOWED_KEYS.has(key) || value == null) continue;
    const text = String(value).trim().slice(0, 80);
    if (text) safe[key] = text;
  }
  return safe;
}

/** Sends a Vercel Analytics event only after analytics cookie consent. Never pass personal data. */
export function trackConsentEvent(name, properties = {}) {
  if (!name || !hasAnalyticsConsent()) return;
  track(name, sanitizeProperties(properties));
}
