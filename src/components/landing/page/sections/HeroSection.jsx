'use client';

import React from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ChevronRight,
  Euro,
  FileDown,
  FileText,
  FolderOpen,
  Home,
  MapPin,
  Scale,
  Shield,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { trackConsentEvent } from '@/lib/consentAnalytics';

const TRUST = [
  { icon: Euro, label: '100% gratis' },
  { icon: ShieldCheck, label: 'Geen account nodig' },
  { icon: MapPin, label: 'Administratie in eigen beheer' },
  { icon: FileDown, label: 'PDF & UBL/XML' },
];

const SERVICES = [
  {
    id: 'invoice',
    href: '/create-invoice',
    title: 'Gratis factuur maken',
    description: 'Direct aan de slag, zonder account',
    icon: FileText,
    primary: true,
  },
  {
    id: 'bookkeeper',
    href: '/boekhouder-vinden',
    title: 'Een boekhouder vinden',
    description: 'Bespaar tijd en besteed je boekhouding uit',
    icon: Users,
  },
  {
    id: 'software',
    href: '/boekhoudprogramma-vergelijken',
    title: 'Boekhoudsoftware vergelijken',
    description: 'Vergelijk functies, prijzen en mogelijkheden',
    icon: Scale,
  },
  {
    id: 'mortgage',
    href: '/hypotheek-zzp',
    title: "Een hypotheek als zzp'er",
    description: 'Ontdek hoeveel je kunt lenen',
    icon: Home,
  },
  {
    id: 'insurance',
    href: '/tools/aov-zzp',
    title: 'Zakelijk verzekeren',
    description: 'Bescherm jezelf en je onderneming',
    icon: Shield,
  },
  {
    id: 'administration',
    href: '/dashboard',
    title: 'Mijn administratie openen',
    description: 'Verder met je eigen FactuurBaas-bestand',
    icon: FolderOpen,
  },
];

const rise = (delay) => ({ animationDelay: `${delay}ms` });

function ServiceRow({ service }) {
  const Icon = service.icon;
  const primary = Boolean(service.primary);

  return (
    <Link
      href={service.href}
      onClick={() =>
        trackConsentEvent('service_selection_click', {
          placement: 'hero',
          service: service.id,
          destination: service.href,
        })
      }
      className={`group flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember focus-visible:ring-offset-2 sm:px-3.5 sm:py-3 ${
        primary
          ? 'bg-ink text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] hover:bg-ink-950'
          : 'border border-ink/10 bg-white text-ink hover:border-ink/25 hover:bg-paper'
      }`}
    >
      <span
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
          primary ? 'bg-white/10 text-white' : 'bg-paper text-ink'
        }`}
      >
        <Icon className="h-4 w-4" strokeWidth={2} />
      </span>
      <span className="min-w-0 flex-1">
        <span className={`block text-[14px] font-medium leading-tight sm:text-[15px] ${primary ? 'text-white' : 'text-ink'}`}>
          {service.title}
        </span>
        <span className={`mt-0.5 block text-[12px] leading-snug sm:text-[13px] ${primary ? 'text-white/70' : 'text-ink-500'}`}>
          {service.description}
        </span>
      </span>
      <ChevronRight
        className={`h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 ${
          primary ? 'text-white/70' : 'text-ink-400'
        }`}
        aria-hidden
      />
    </Link>
  );
}

const HeroSection = () => {
  const reduce = useReducedMotion();

  return (
    <section className="grain relative isolate bg-paper text-ink">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden>
        <div className="bg-ledger mask-fade-y absolute inset-0" />
        <div className="absolute -right-40 -top-40 h-[38rem] w-[38rem] rounded-full bg-[radial-gradient(circle,rgba(210,96,26,0.14),transparent_65%)]" />
        <div className="absolute -bottom-56 -left-40 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(10,42,77,0.08),transparent_65%)]" />
      </div>

      <div className="container relative mx-auto px-4 pb-10 pt-6 sm:px-6 sm:pb-16 sm:pt-10 lg:pb-20 lg:pt-14">
        <div className="grid items-start gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12 xl:gap-16">
          <div>
            <p
              className="inline-flex items-center gap-2.5 rounded-full border border-ink/10 bg-white/70 py-1.5 pl-2.5 pr-3.5 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-700 backdrop-blur motion-safe:animate-rise"
              style={rise(0)}
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-500 motion-safe:animate-pulse-dot" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Gratis. Eenvoudig. In eigen beheer.
            </p>

            <h1
              className="mt-4 max-w-[16ch] font-display text-[2.05rem] font-normal leading-[1.02] tracking-[-0.03em] text-ink sm:mt-5 sm:text-[2.75rem] lg:text-[3.05rem] xl:text-[3.25rem] motion-safe:animate-rise"
              style={rise(80)}
            >
              Gratis factuur maken{' '}
              <span className="relative inline-block whitespace-nowrap italic text-ink-700">
                zonder account
                <svg
                  className="absolute -bottom-2 left-0 h-3 w-full text-ember sm:-bottom-3 sm:h-4"
                  viewBox="0 0 300 16"
                  preserveAspectRatio="none"
                  fill="none"
                  aria-hidden
                >
                  <motion.path
                    d="M3 11.5C58 5.5 122 3.5 186 5.2c38 1 74 3.4 111 6.8"
                    stroke="currentColor"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    initial={reduce ? false : { pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.9, delay: 0.55, ease: [0.65, 0, 0.35, 1] }}
                  />
                </svg>
              </span>
            </h1>

            <div
              className="mt-4 max-w-[34rem] space-y-3 text-[1.02rem] leading-relaxed text-ink-500 sm:mt-6 sm:text-lg motion-safe:animate-rise"
              style={rise(180)}
            >
              <p>
                Maak binnen enkele minuten een professionele factuur en download deze direct als PDF of UBL/XML.
              </p>
              <p>
                Meer dan alleen factureren. Ontdek gratis tools, vergelijk zakelijke diensten en vind professionele ondersteuning voor jouw onderneming.
              </p>
            </div>

            <div className="mt-6 motion-safe:animate-rise sm:mt-8" style={rise(260)}>
              <Link
                href="/create-invoice"
                onClick={() =>
                  trackConsentEvent('hero_invoice_cta_click', {
                    placement: 'hero',
                    destination: '/create-invoice',
                  })
                }
                className="group inline-flex h-[3.15rem] w-full items-center justify-center gap-2 rounded-full bg-ink px-7 text-[15px] font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_10px_24px_-10px_rgba(10,42,77,0.7)] transition-all duration-300 hover:bg-ink-950 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_16px_32px_-12px_rgba(10,42,77,0.8)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember focus-visible:ring-offset-2 sm:h-[3.25rem] sm:w-auto"
              >
                Maak gratis factuur
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <p className="mt-3 text-sm text-ink-500 sm:mt-4">100% gratis · Geen account · Geen abonnement</p>
            </div>
          </div>

          <aside
            className="rounded-2xl border border-ink/10 bg-white p-4 shadow-paper motion-safe:animate-rise sm:p-5"
            style={rise(220)}
            aria-labelledby="hero-services-heading"
          >
            <h2 id="hero-services-heading" className="font-display text-[1.45rem] font-normal leading-tight tracking-[-0.02em] text-ink sm:text-[1.65rem]">
              Wat wil je vandaag regelen?
            </h2>
            <p className="mt-1.5 text-sm text-ink-500">Jouw onderneming. Jouw volgende stap.</p>
            <nav className="mt-4 flex flex-col gap-2" aria-label="Diensten">
              {SERVICES.map((service) => (
                <ServiceRow key={service.id} service={service} />
              ))}
            </nav>
            <p className="mt-4 text-center">
              <Link
                href="/tools"
                onClick={() =>
                  trackConsentEvent('service_selection_click', {
                    placement: 'hero',
                    service: 'all_tools',
                    destination: '/tools',
                  })
                }
                className="text-sm font-medium text-ink underline decoration-ink/20 underline-offset-4 hover:decoration-ember focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember focus-visible:ring-offset-2"
              >
                Bekijk alle tools en diensten →
              </Link>
            </p>
          </aside>
        </div>

        <ul
          className="mt-10 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-ink/10 pt-6 sm:mt-16 sm:gap-y-4 sm:pt-7 lg:mt-20 lg:grid-cols-4 motion-safe:animate-rise"
          style={rise(420)}
        >
          {TRUST.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-3 text-sm text-ink-700">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-ink/10 bg-white/70">
                <Icon className="h-3.5 w-3.5 text-ember" strokeWidth={2} />
              </span>
              {label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default HeroSection;
