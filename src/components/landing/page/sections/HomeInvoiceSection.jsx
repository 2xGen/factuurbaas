'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import HeroInvoice from '@/components/landing/page/HeroInvoice';
import { trackConsentEvent } from '@/lib/consentAnalytics';

export default function HomeInvoiceSection() {
  return (
    <section className="border-t border-ink/10 bg-paper text-ink" aria-labelledby="home-invoice-heading">
      <div className="container mx-auto px-4 py-16 sm:px-6 sm:py-20 lg:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14 xl:gap-20">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ember">Gratis factureren</p>
            <h2
              id="home-invoice-heading"
              className="mt-4 max-w-[14ch] font-display text-[2.2rem] font-normal leading-[1.05] tracking-[-0.03em] sm:text-5xl"
            >
              Een professionele factuur, direct als PDF of UBL/XML.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-500 sm:text-lg">
              Vul je gegevens in, controleer de btw en download je factuur. Geen account, geen abonnement.
              Vaker factureren? Bewaar facturen en klanten in je eigen FactuurBaas-bestand.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/create-invoice"
                onClick={() =>
                  trackConsentEvent('hero_invoice_cta_click', {
                    placement: 'homepage_invoice',
                    destination: '/create-invoice',
                  })
                }
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-ink px-6 text-[15px] font-medium text-white transition-colors hover:bg-ink-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember focus-visible:ring-offset-2"
              >
                Maak gratis factuur
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                href="/voorbeeld"
                className="inline-flex h-12 items-center justify-center rounded-full border border-ink/15 bg-white/60 px-6 text-[15px] font-medium text-ink transition-colors hover:border-ink/30 hover:bg-white"
              >
                Bekijk voorbeelden
              </Link>
            </div>
            <p className="mt-5 text-sm text-ink-500">
              <Link
                href="/administratiebestand"
                className="text-ink underline decoration-ink/20 underline-offset-4 hover:decoration-ember"
              >
                Gratis factureren, zonder je administratie uit handen te geven.
              </Link>
            </p>
          </div>
          <div className="min-w-0">
            <HeroInvoice />
          </div>
        </div>
      </div>
    </section>
  );
}
