'use client';

import { useEffect } from 'react';
import { X } from 'lucide-react';
import MortgageLeadForm from '@/components/leads/MortgageLeadForm';
import { useMortgageLeadSession } from '@/components/leads/MortgageLeadSession';
import { btn } from '@/components/site/editorial';

export const STARTER_FORM_HEADING = "Hypotheekadvies voor startende zzp'ers";
export const STARTER_FORM_TRUST = 'Gratis en vrijblijvend. Haruna neemt contact met je op.';

export function MortgageLeadBenefits({ items }) {
  return (
    <ul className="mt-6 space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5 text-[15px] leading-relaxed text-ink-700">
          <span className="mt-2 h-px w-3 shrink-0 bg-ember" aria-hidden />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function MortgageLeadMobileCta() {
  const session = useMortgageLeadSession();
  if (!session) return null;

  return (
    <div className="mt-8 lg:hidden">
      <button type="button" onClick={session.openLeadForm} className={`${btn.primary} w-full`}>
        Vraag vrijblijvend hypotheekadvies aan
      </button>
      <p className="mt-3 text-sm text-ink-500">Gratis aanvragen · Geen verplichtingen</p>
    </div>
  );
}

export function MortgageLeadModal({
  heading = STARTER_FORM_HEADING,
  trust = STARTER_FORM_TRUST,
}) {
  const session = useMortgageLeadSession();

  useEffect(() => {
    if (!session?.modalOpen) return undefined;
    function onKey(event) {
      if (event.key === 'Escape') session.setModalOpen(false);
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [session]);

  if (!session?.modalOpen) return null;

  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center bg-ink/50 p-3 sm:items-center lg:hidden">
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Hypotheekadvies aanvragen"
        className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-paper-50 p-3 shadow-paper"
      >
        <div className="mb-2 flex justify-end">
          <button
            type="button"
            onClick={() => session.setModalOpen(false)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-ink-500 hover:bg-white hover:text-ink"
            aria-label="Formulier sluiten"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <MortgageLeadForm
          id="hypotheek-formulier-modal"
          variant="modal"
          heading={heading}
          trust={trust}
        />
      </div>
    </div>
  );
}

export function MortgageLeadStickyBar() {
  const session = useMortgageLeadSession();
  if (!session || session.done) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-ink/10 bg-paper-50/95 p-3 backdrop-blur lg:hidden">
      <button type="button" onClick={session.openLeadForm} className={`${btn.primary} w-full`}>
        Vraag vrijblijvend hypotheekadvies aan
      </button>
    </div>
  );
}
