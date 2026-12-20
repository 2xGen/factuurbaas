'use client';

import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { trackConsentEvent } from '@/lib/consentAnalytics';
import { validateMortgageLead } from '@/lib/mortgageLead';

const MortgageLeadSessionContext = createContext(null);

const empty = {
  mortgagePurpose: '',
  entrepreneurDuration: '',
  name: '',
  email: '',
  phone: '',
  consent: false,
  website: '',
};

function readUtm(searchParams) {
  const utm = {};
  for (const key of ['utm_source', 'utm_medium', 'utm_campaign']) {
    const value = searchParams.get(key);
    if (value) utm[key] = value;
  }
  return utm;
}

function attribution(searchParams, sourcePage) {
  return {
    sourcePage,
    leadType: 'mortgage',
    partner: 'haruna',
    campaign: searchParams.get('utm_campaign') || '',
  };
}

function currentSearchParams() {
  if (typeof window === 'undefined') return new URLSearchParams();
  return new URLSearchParams(window.location.search);
}

export function useMortgageLeadController(source = '/hypotheek-zzp', { trackView = true } = {}) {
  const sourcePage = source.startsWith('/') ? source : `/${source}`;
  const [step, setStep] = useState(0);
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [forwarded, setForwarded] = useState(false);
  const started = useRef(false);
  const ignoreSubmit = useRef(false);

  useEffect(() => {
    if (!trackView) return;
    trackConsentEvent('mortgage_form_view', attribution(currentSearchParams(), sourcePage));
  }, [sourcePage, trackView]);

  function markStart() {
    if (started.current) return;
    started.current = true;
    trackConsentEvent('mortgage_form_start', attribution(currentSearchParams(), sourcePage));
  }

  function setField(key, value) {
    markStart();
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined, form: undefined }));
  }

  function validateCurrentStep() {
    const result = validateMortgageLead({
      ...values,
      name: step < 2 ? 'Tijdelijk' : values.name,
      email: step < 2 ? 'tijdelijk@example.com' : values.email,
      consent: step < 2 ? true : values.consent,
      sourcePage,
    });
    const next = {};
    if (step === 0 && result.errors?.mortgagePurpose) next.mortgagePurpose = result.errors.mortgagePurpose;
    if (step === 1 && result.errors?.entrepreneurDuration) {
      next.entrepreneurDuration = result.errors.entrepreneurDuration;
    }
    if (step === 2) {
      for (const key of ['name', 'email', 'phone', 'consent']) {
        if (result.errors?.[key]) next[key] = result.errors[key];
      }
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function nextStep() {
    if (!validateCurrentStep()) return;
    ignoreSubmit.current = true;
    setErrors({});
    setStep((current) => Math.min(current + 1, 2));
    queueMicrotask(() => {
      ignoreSubmit.current = false;
    });
  }

  async function submit(event) {
    event.preventDefault();
    if (ignoreSubmit.current) {
      ignoreSubmit.current = false;
      return;
    }
    if (submitting || done) return;
    if (step < 2) {
      nextStep();
      return;
    }
    if (!validateCurrentStep()) return;

    setSubmitting(true);
    setErrors({});
    const searchParams = currentSearchParams();
    trackConsentEvent('mortgage_form_submit', attribution(searchParams, sourcePage));
    try {
      const response = await fetch('/api/leads/hypotheek', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...values,
          sourcePage,
          utm: readUtm(searchParams),
        }),
      });
      const body = await response.json().catch(() => ({}));
      if (body.stored || body.ok) {
        trackConsentEvent('mortgage_lead_created', attribution(searchParams, sourcePage));
        trackConsentEvent('commercial_lead_submitted', {
          ...attribution(searchParams, sourcePage),
          leadType: 'mortgage',
          partner: 'haruna',
        });
      }
      if (body.forwarded) {
        trackConsentEvent('mortgage_lead_forwarded', attribution(searchParams, sourcePage));
      }
      if (body.stored || body.ok) {
        setForwarded(Boolean(body.forwarded));
        setDone(true);
        return;
      }
      if (!response.ok) {
        const fields = body.fields || {};
        setErrors({
          form: body.error || 'Versturen lukt nu niet. Probeer het opnieuw of mail mail@factuurbaas.nl.',
          ...fields,
        });
        if (fields.mortgagePurpose) setStep(0);
        else if (fields.entrepreneurDuration) setStep(1);
        return;
      }
      setDone(true);
    } catch {
      setErrors({ form: 'Versturen lukt nu niet. Controleer je verbinding en probeer het opnieuw.' });
    } finally {
      setSubmitting(false);
    }
  }

  return {
    step,
    setStep,
    values,
    errors,
    setErrors,
    submitting,
    done,
    forwarded,
    setField,
    nextStep,
    submit,
  };
}

export function MortgageLeadSessionProvider({ source, children }) {
  const controller = useMortgageLeadController(source);
  const [modalOpen, setModalOpen] = useState(false);

  function openLeadForm() {
    if (typeof window !== 'undefined' && window.matchMedia('(max-width: 1023px)').matches) {
      setModalOpen(true);
      return;
    }
    document.getElementById('hypotheek-formulier')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  return (
    <MortgageLeadSessionContext.Provider value={{ ...controller, modalOpen, setModalOpen, openLeadForm }}>
      {children}
    </MortgageLeadSessionContext.Provider>
  );
}

export function useMortgageLeadSession() {
  return useContext(MortgageLeadSessionContext);
}
