'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Reveal, Stagger, staggerItem } from '@/components/landing/page/motion';

const facts = [
  {
    title: 'Gemaakt voor Nederland',
    text: 'Een Nederlandstalig factuurprogramma met Nederlandse btw-tarieven, factuursjablonen en handige tools voor ondernemers.',
  },
  {
    title: 'Jouw gegevens in eigen beheer',
    text: 'Je bepaalt zelf waar je jouw administratiebestand bewaart. Nieuwe administratieve gegevens worden niet centraal opgeslagen door FactuurBaas.',
    href: '/veiligheid',
    link: 'Meer over privacy en veiligheid',
  },
  {
    title: 'Gratis blijven factureren',
    text: 'Maak onbeperkt facturen en download deze als PDF of UBL/XML. Zonder verplicht abonnement.',
    href: '/waarom-gratis',
    link: 'Waarom FactuurBaas gratis is',
  },
];

export default function WhyFreeHomeSection() {
  return (
    <section className="relative bg-paper text-ink">
      <div className="container mx-auto grid gap-14 px-4 pb-20 pt-8 sm:px-6 sm:pb-28 sm:pt-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24 lg:pb-32 lg:pt-12">
        <Reveal className="lg:sticky lg:top-32 lg:self-start">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ember">FactuurBaas.nl</p>
          <h2 className="mt-5 max-w-[14ch] font-display text-[2.4rem] font-normal leading-[1.02] tracking-[-0.03em] sm:text-5xl lg:text-[3.4rem]">
            Een gratis factuurprogramma voor <em className="text-ink-700">Nederlandse</em> ondernemers
          </h2>
          <p className="mt-5 max-w-sm text-base leading-relaxed text-ink-500">
            FactuurBaas is ontwikkeld voor zzp&apos;ers, freelancers en kleine ondernemers die eenvoudig en
            professioneel willen factureren.
          </p>
          <img
            src="/crown-favicon.svg"
            alt=""
            className="mt-10 hidden h-12 w-12 opacity-90 lg:block"
            aria-hidden
          />
        </Reveal>

        <Stagger as="dl" className="border-t border-ink/15">
          {facts.map((fact, index) => (
            <motion.div
              key={fact.title}
              variants={staggerItem}
              className="relative border-b border-ink/15 py-8 pl-16 sm:py-10 sm:pl-[5.5rem]"
            >
              <dt className="font-display text-2xl leading-tight sm:text-[1.9rem]">
                <span
                  className="absolute left-0 top-9 font-display text-2xl italic leading-none text-ember sm:top-11 sm:text-3xl"
                  aria-hidden
                >
                  {String(index + 1).padStart(2, '0')}
                </span>
                {fact.title}
              </dt>
              <dd className="mt-3 max-w-lg text-base leading-relaxed text-ink-500 sm:text-[1.05rem]">
                {fact.text}
              </dd>
              {fact.href && (
                <dd className="mt-4">
                  <Link
                    href={fact.href}
                    className="group/link inline-flex items-center gap-1 text-sm font-medium text-ink underline decoration-ink/20 underline-offset-[6px] transition-colors hover:decoration-ember"
                  >
                    {fact.link}
                    <ArrowUpRight className="h-3.5 w-3.5 text-ember transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
                  </Link>
                </dd>
              )}
            </motion.div>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
