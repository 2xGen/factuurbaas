'use client';

import { usePathname } from 'next/navigation';
import { trackConsentEvent } from '@/lib/consentAnalytics';
import { ArrowIcon, btn } from '@/components/site/editorial';

export default function MortgageFormLink({ children, placement = 'page', className }) {
  const pathname = usePathname();

  function onClick() {
    trackConsentEvent('mortgage_cta_click', {
      sourcePage: pathname || '/hypotheek-zzp',
      placement,
      leadType: 'mortgage',
      partner: 'haruna',
      campaign: '',
    });
  }

  return (
    <a href="#hypotheek-formulier" onClick={onClick} className={className || `${btn.primary} mt-8`}>
      {children}
      <ArrowIcon />
    </a>
  );
}
