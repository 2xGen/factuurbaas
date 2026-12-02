/**
 * Simple in-memory rate limit for admin login (per serverless isolate).
 * Not a substitute for edge/WAF limits, but blocks casual brute force.
 */

const WINDOW_MS = 15 * 60 * 1000;
const MAX_ATTEMPTS = 8;

/** @type {Map<string, { count: number, resetAt: number }>} */
const attempts = new Map();

function clientKey(request) {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0].trim();
  return request.headers.get('x-real-ip') || 'unknown';
}

export function checkAdminLoginRateLimit(request) {
  const key = clientKey(request);
  const now = Date.now();
  const entry = attempts.get(key);

  if (!entry || now >= entry.resetAt) {
    attempts.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return { ok: true, remaining: MAX_ATTEMPTS - 1 };
  }

  if (entry.count >= MAX_ATTEMPTS) {
    return {
      ok: false,
      retryAfterSec: Math.max(1, Math.ceil((entry.resetAt - now) / 1000)),
    };
  }

  entry.count += 1;
  return { ok: true, remaining: MAX_ATTEMPTS - entry.count };
}

export function clearAdminLoginRateLimit(request) {
  attempts.delete(clientKey(request));
}
