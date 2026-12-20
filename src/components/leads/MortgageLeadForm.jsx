'use client';

import Link from 'next/link';
import { ArrowLeft, Check } from 'lucide-react';
import { ArrowIcon, btn } from '@/components/site/editorial';
import {
  ENTREPRENEUR_DURATIONS,
  MORTGAGE_CONSENT_TEXT,
  MORTGAGE_PURPOSES,
} from '@/lib/mortgageLead';
import { useMortgageLeadController, useMortgageLeadSession } from '@/components/leads/MortgageLeadSession';

const inputClass =
  'mt-1.5 w-full rounded-xl border border-ink/15 bg-paper-50 px-4 py-3 text-base text-ink outline-none transition-colors placeholder:text-ink-400 focus:border-ink focus:bg-white focus:ring-2 focus:ring-ember/40';
const compactInputClass =
  'mt-1 w-full rounded-lg border border-ink/15 bg-paper-50 px-3 py-2 text-sm text-ink outline-none transition-colors placeholder:text-ink-400 focus:border-ink focus:bg-white focus:ring-2 focus:ring-ember/40';
const compactPrimaryBtn =
  'group inline-flex min-h-10 items-center justify-center gap-1.5 rounded-full bg-ink px-4 py-2 text-[13px] font-medium text-white shadow-[0_1px_2px_rgba(6,26,48,0.2),0_8px_20px_-8px_rgba(6,26,48,0.5)] transition-colors hover:bg-ink-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember focus-visible:ring-offset-2';
const compactSecondaryBtn =
  'group inline-flex min-h-10 items-center justify-center gap-1.5 rounded-full border border-ink/15 bg-white px-4 py-2 text-[13px] font-medium text-ink transition-colors hover:border-ink/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember focus-visible:ring-offset-2';

export default function MortgageLeadForm(props) {
  const session = useMortgageLeadSession();
  if (session) return <MortgageLeadFormView {...props} controller={session} />;
  return <StandaloneMortgageLeadForm {...props} />;
}

function StandaloneMortgageLeadForm(props) {
  const controller = useMortgageLeadController(props.source || '/hypotheek-zzp');
  return <MortgageLeadFormView {...props} controller={controller} />;
}

function MortgageLeadFormView({
  id = 'hypotheek-formulier',
  variant = 'embedded',
  heading = "Hypotheekadvies voor zzp'ers",
  trust = 'Vrijblijvend kennismaken met onze financiële adviespartner Haruna.',
  controller,
}) {
  const {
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
  } = controller;

  const compact = variant === 'sidebar';
  const fieldPrefix = `${id}-`;

  if (done) {
    return (
      <div
        id={id}
        className={`scroll-mt-28 rounded-2xl border border-ink/[0.08] bg-white text-center shadow-paper ${
          compact ? 'px-4 py-6' : 'px-6 py-10 sm:px-8'
        }`}
      >
        <span className={`mx-auto flex items-center justify-center rounded-full bg-ember/10 text-ember ${compact ? 'h-9 w-9' : 'h-12 w-12'}`}>
          <Check className={compact ? 'h-4 w-4' : 'h-6 w-6'} aria-hidden />
        </span>
        <h2 className={`font-display font-normal tracking-[-0.02em] text-ink ${compact ? 'mt-3 text-xl' : 'mt-5 text-3xl'}`}>
          Je aanvraag is ontvangen!
        </h2>
        <p className={`mx-auto max-w-md leading-relaxed text-ink-500 ${compact ? 'mt-2 text-[13px]' : 'mt-3 text-[15px]'}`}>
          {forwarded
            ? 'Bedankt voor je aanvraag. Onze samenwerkingspartner Haruna neemt contact met je op om jouw hypotheekmogelijkheden te bespreken.'
            : 'Bedankt voor je aanvraag. We hebben je gegevens ontvangen.'}
        </p>
        {forwarded ? (
          <p className={`mx-auto max-w-md leading-relaxed text-ink-500 ${compact ? 'mt-2 text-[13px]' : 'mt-3 text-[15px]'}`}>
            Je ontvangt ook een bevestiging per e-mail.
          </p>
        ) : null}
        <Link href="/" className={`${compact ? `${compactSecondaryBtn} mt-4` : `${btn.secondary} mt-6`}`}>
          Terug naar FactuurBaas
        </Link>
      </div>
    );
  }

  const displayStep = step + 1;
  const progress = displayStep === 1 ? 33 : displayStep === 2 ? 67 : 100;

  return (
    <form
      id={id}
      onSubmit={submit}
      className={`scroll-mt-28 rounded-2xl border border-ink/[0.08] bg-white shadow-paper ${compact ? 'p-3.5' : 'p-5 sm:p-6'}`}
      noValidate
    >
      <div className="flex items-baseline justify-between gap-4">
        <p className={`font-mono uppercase tracking-[0.16em] text-ink-400 ${compact ? 'text-[10px]' : 'text-[11px]'}`}>
          Stap {displayStep} van 3
        </p>
        <p className={`tabular-nums text-ink-400 ${compact ? 'text-xs' : 'text-sm'}`}>{progress}%</p>
      </div>
      <div className={`${compact ? 'mt-2' : 'mt-3'} flex gap-1.5`} aria-hidden>
        {[1, 2, 3].map((index) => (
          <span
            key={index}
            className={`h-1 flex-1 rounded-full ${index <= displayStep ? 'bg-ember' : 'bg-ink/10'}`}
          />
        ))}
      </div>
      <h2 className={`font-display font-normal leading-tight tracking-[-0.02em] text-ink ${compact ? 'mt-3 text-[1.05rem]' : 'mt-4 text-[1.45rem]'}`}>
        {heading}
      </h2>
      <p className={`leading-relaxed text-ink-500 ${compact ? 'mt-1 text-[12px] leading-snug' : 'mt-1.5 text-sm'}`}>{trust}</p>

      <div className={compact ? 'mt-3 space-y-3' : 'mt-4 space-y-4'}>
        {step === 0 && (
          <fieldset>
            <legend className={`font-medium text-ink ${compact ? 'text-[13px]' : 'text-sm'}`}>Waar wil je advies over?</legend>
            <div className={`mt-2 grid ${compact ? 'gap-1.5' : 'gap-2'}`}>
              {MORTGAGE_PURPOSES.map((item) => {
                const selected = values.mortgagePurpose === item.id;
                return (
                  <label
                    key={item.id}
                    className={`flex cursor-pointer items-center rounded-xl border transition-colors ${
                      compact ? 'gap-2 px-3 py-1.5 text-[13px]' : 'gap-3 px-4 py-2.5 text-[15px]'
                    } ${
                      selected ? 'border-ink bg-paper-50 text-ink' : 'border-ink/10 text-ink-700 hover:border-ink/30'
                    }`}
                  >
                    <input
                      type="radio"
                      name={`${fieldPrefix}mortgagePurpose`}
                      value={item.id}
                      checked={selected}
                      onChange={() => setField('mortgagePurpose', item.id)}
                      className="h-4 w-4 accent-ink"
                    />
                    {item.label}
                  </label>
                );
              })}
            </div>
            {errors.mortgagePurpose && <FieldError>{errors.mortgagePurpose}</FieldError>}
          </fieldset>
        )}

        {step === 1 && (
          <fieldset>
            <legend className={`font-medium text-ink ${compact ? 'text-[13px]' : 'text-sm'}`}>Hoelang ben je ondernemer?</legend>
            <p className={`mt-1 text-ink-500 ${compact ? 'text-[12px]' : 'text-sm'}`}>Je kunt verdergaan zonder een antwoord te kiezen.</p>
            <div className={`mt-2 grid ${compact ? 'gap-1.5' : 'gap-2'}`}>
              {ENTREPRENEUR_DURATIONS.map((item) => {
                const selected = values.entrepreneurDuration === item.id;
                return (
                  <label
                    key={item.id}
                    className={`flex cursor-pointer items-center rounded-xl border transition-colors ${
                      compact ? 'gap-2 px-3 py-1.5 text-[13px]' : 'gap-3 px-4 py-2.5 text-[15px]'
                    } ${
                      selected ? 'border-ink bg-paper-50 text-ink' : 'border-ink/10 text-ink-700 hover:border-ink/30'
                    }`}
                  >
                    <input
                      type="radio"
                      name={`${fieldPrefix}entrepreneurDuration`}
                      value={item.id}
                      checked={selected}
                      onChange={() => setField('entrepreneurDuration', item.id)}
                      className="h-4 w-4 accent-ink"
                    />
                    {item.label}
                  </label>
                );
              })}
            </div>
            {errors.entrepreneurDuration && <FieldError>{errors.entrepreneurDuration}</FieldError>}
          </fieldset>
        )}

        {step === 2 && (
          <>
            <TextField compact={compact} label="Naam" name="name" autoComplete="name" value={values.name} error={errors.name} onChange={(value) => setField('name', value)} />
            <TextField compact={compact} label="E-mailadres" name="email" type="email" autoComplete="email" value={values.email} error={errors.email} onChange={(value) => setField('email', value)} />
            <TextField compact={compact} label="Telefoonnummer (optioneel)" name="phone" type="tel" autoComplete="tel" required={false} value={values.phone} error={errors.phone} onChange={(value) => setField('phone', value)} />
            <CheckField compact={compact} checked={values.consent} error={errors.consent} onChange={(checked) => setField('consent', checked)}>
              {MORTGAGE_CONSENT_TEXT}{' '}
              <Link href="/privacybeleid" className="underline decoration-ink/25 underline-offset-4 hover:decoration-ember">
                Privacybeleid
              </Link>
            </CheckField>
          </>
        )}
      </div>

      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden>
        <label>
          Website
          <input
            tabIndex={-1}
            autoComplete="off"
            value={values.website}
            onChange={(event) => setField('website', event.target.value)}
          />
        </label>
      </div>

      {errors.form && <p className="mt-4 text-sm text-ember">{errors.form}</p>}

      <div className={`${compact ? 'mt-4' : 'mt-6'} flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between`}>
        {step > 0 ? (
          <button
            type="button"
            onClick={() => {
              setErrors({});
              setStep((current) => Math.max(0, current - 1));
            }}
            className={`inline-flex items-center justify-center gap-2 font-medium text-ink-500 hover:text-ink ${compact ? 'text-[12px]' : 'text-sm'}`}
          >
            <ArrowLeft className={compact ? 'h-3.5 w-3.5' : 'h-4 w-4'} aria-hidden />
            Vorige
          </button>
        ) : (
          <span className="hidden sm:block" />
        )}
        <button
          type="button"
          disabled={submitting}
          onClick={step < 2 ? nextStep : submit}
          className={compact ? `${compactPrimaryBtn} w-full whitespace-nowrap` : `${btn.primary} w-full sm:w-auto`}
        >
          {submitting ? 'Bezig met versturen…' : step < 2 ? 'Volgende stap' : 'Vraag vrijblijvend hypotheekadvies aan'}
          <ArrowIcon className={compact ? 'h-3.5 w-3.5' : undefined} />
        </button>
      </div>
      {step === 2 && (
        <p className={`text-ink-500 ${compact ? 'mt-2 text-[12px]' : 'mt-3 text-sm'}`}>Gratis aanvragen. Geen verplichting om een hypotheek af te sluiten.</p>
      )}
    </form>
  );
}

function TextField({ label, error, onChange, required = true, compact = false, ...props }) {
  return (
    <label className={`block font-medium text-ink ${compact ? 'text-[13px]' : 'text-sm'}`}>
      {label}
      <input
        className={compact ? compactInputClass : inputClass}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={Boolean(error)}
        required={required}
        {...props}
      />
      {error && <FieldError compact={compact}>{error}</FieldError>}
    </label>
  );
}

function CheckField({ checked, onChange, error, children, compact = false }) {
  return (
    <div>
      <label className={`flex items-start text-ink-500 ${compact ? 'gap-2 text-[12px] leading-snug' : 'gap-3 text-[13px] leading-relaxed'}`}>
        <input
          type="checkbox"
          className="mt-0.5 h-3.5 w-3.5 shrink-0 accent-ink"
          checked={checked}
          onChange={(event) => onChange(event.target.checked)}
        />
        <span>{children}</span>
      </label>
      {error && <FieldError compact={compact}>{error}</FieldError>}
    </div>
  );
}

function FieldError({ children, compact = false }) {
  return <span className={`mt-1 block font-normal text-ember ${compact ? 'text-[12px]' : 'mt-1.5 text-sm'}`}>{children}</span>;
}
