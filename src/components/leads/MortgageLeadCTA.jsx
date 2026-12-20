'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { trackConsentEvent } from '@/lib/consentAnalytics';
import { ArrowIcon, btn } from '@/components/site/editorial';
import { useMortgageLeadSession } from '@/components/leads/MortgageLeadSession';

const HREF = '/hypotheek-zzp';

export default function MortgageLeadCTA({
  variant = 'article-inline',
  sourcePage,
  placement,
  title = "Een hypotheek afsluiten als zzp'er?",
  body = 'Ontdek jouw hypotheekmogelijkheden met persoonlijk advies van onze samenwerkingspartner Haruna.',
  label = 'Vraag vrijblijvend hypotheekadvies aan',
  supporting = 'Gratis aanvragen · Geen verplichtingen',
}) {
  const pathname = usePathname();
  const page = sourcePage || pathname || '';
  const session = useMortgageLeadSession();

  function onClick(event) {
    trackConsentEvent('mortgage_cta_click', {
      sourcePage: page,
      placement: placement || variant,
      leadType: 'mortgage',
      partner: 'haruna',
      campaign: '',
    });
    if (session) {
      event.preventDefault();
      session.openLeadForm();
    }
  }

  if (variant === 'sidebar') {
    return (
      <aside className="not-prose rounded-2xl border border-ember/30 bg-ember-50 p-5">
        <p className="font-display text-xl font-normal leading-snug tracking-[-0.02em] text-ink">{title}</p>
        <p className="mt-2 text-sm leading-relaxed text-ink-500">{body}</p>
        <Link href={HREF} onClick={onClick} className={`${btn.primary} mt-4`}>
          {label}
          <ArrowIcon />
        </Link>
        <p className="mt-3 text-xs text-ink-500">{supporting}</p>
      </aside>
    );
  }

  if (variant === 'calculator-result') {
    return (
      <div className="not-prose mt-6 rounded-2xl border border-ink/[0.08] bg-white p-5 shadow-paper">
        <p className="font-display text-xl font-normal leading-snug tracking-[-0.02em] text-ink">{title}</p>
        <p className="mt-2 text-sm leading-relaxed text-ink-500">{body}</p>
        <Link href={HREF} onClick={onClick} className={`${btn.primary} mt-4`}>
          {label}
          <ArrowIcon />
        </Link>
        <p className="mt-3 text-xs text-ink-500">{supporting}</p>
      </div>
    );
  }

  return (
    <aside className="not-prose my-10 rounded-2xl border border-ember/30 bg-ember-50 p-6 shadow-[0_1px_2px_rgba(6,26,48,0.04),0_16px_40px_-24px_rgba(210,96,26,0.55)] sm:p-8">
      <p className="font-display text-[1.65rem] font-normal leading-[1.15] tracking-[-0.02em] text-ink">{title}</p>
      <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-ink-500">{body}</p>
      <Link href={HREF} onClick={onClick} className={`${btn.primary} mt-5`}>
        {label}
        <ArrowIcon />
      </Link>
      <p className="mt-3 text-sm text-ink-500">{supporting}</p>
    </aside>
  );
}
