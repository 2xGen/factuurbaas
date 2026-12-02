'use client';

import { Analytics } from '@vercel/analytics/next';
import { useCookieConsent } from '@/contexts/CookieConsentContext';

/** Loads Vercel Analytics only after analytics cookie consent. */
export default function ConsentAwareAnalytics() {
  const { consent } = useCookieConsent();
  if (!consent?.analytics) return null;
  return <Analytics />;
}
