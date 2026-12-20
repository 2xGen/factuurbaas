'use client';

import { Suspense } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Calculator } from 'lucide-react';
import { EASE_OUT, Reveal } from '@/components/landing/page/motion';
import {
  HYPOTHEEK_HUB_FAQS,
  HYPOTHEEK_HUB_H1,
  HYPOTHEEK_HUB_IMAGE,
  getHypotheekHubSections,
} from '@/lib/hypotheekHub';
import MortgageLeadCTA from '@/components/leads/MortgageLeadCTA';
import MortgageLeadForm from '@/components/leads/MortgageLeadForm';
import { MortgageLeadSessionProvider } from '@/components/leads/MortgageLeadSession';
import {
  MortgageLeadBenefits,
  MortgageLeadMobileCta,
  MortgageLeadModal,
  MortgageLeadStickyBar,
} from '@/components/leads/MortgageArticleLead';
import { FaqList, btn } from '@/components/site/editorial';

const CALCULATOR_HREF = '/tools/hypotheek-berekenen-zzp';
const SOURCE_PAGE = '/blogs/hypotheek-als-zzper';
const FORM_HEADING = 'Ontdek jouw hypotheekmogelijkheden';
const FORM_TRUST = 'Vrijblijvend kennismaken met onze financiële adviespartner Haruna.';
const LINK = 'text-warm-orange hover:underline';

const BENEFITS = [
  'Ook voor startende ondernemers.',
  'Inzicht in je hypotheekmogelijkheden.',
  'Persoonlijk en onafhankelijk hypotheekadvies.',
  'Gratis en vrijblijvend aanvragen.',
];

const QUICK_NAV = [
  {
    title: 'Hypotheek berekenen',
    body: 'Bereken een eerste indicatie van je maximale hypotheek en bruto maandlasten.',
    href: CALCULATOR_HREF,
    label: 'Bereken je hypotheek',
  },
  {
    title: 'Hypotheek als starter',
    body: 'Ontdek je mogelijkheden als je één of twee jaar ondernemer bent.',
    href: '/blogs/hypotheek-voor-startende-zzpers',
    label: 'Hypotheek voor starters',
  },
  {
    title: 'Inkomen en toetsinkomen',
    body: 'Lees hoe je winst en ondernemersinkomen worden beoordeeld.',
    href: '/blogs/welk-inkomen-telt-voor-hypotheek-als-zzper',
    label: 'Ontdek welk inkomen meetelt',
  },
  {
    title: 'Voorwaarden en jaarcijfers',
    body: 'Ontdek welke financiële gegevens je nodig hebt voor een hypotheek.',
    href: '/blogs/hypotheek-voor-startende-zzpers',
    label: 'Bekijk de voorwaarden',
  },
];

function CalculatorCta({
  label = 'Bereken je maximale hypotheek',
  className = 'my-8',
}) {
  return (
    <div className={`not-prose ${className}`}>
      <Link href={CALCULATOR_HREF} className={btn.secondary}>
        <Calculator className="h-4 w-4 text-ember" aria-hidden />
        {label}
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
      </Link>
    </div>
  );
}

function ResponsiveTable({ headers, rows, numericLast = false }) {
  return (
    <div className="not-prose my-8 overflow-x-auto rounded-2xl border border-ink/10 bg-white">
      <table className="w-full min-w-[32rem] text-left text-[15px]">
        <thead className="border-b border-ink/10 text-ink">
          <tr>
            {headers.map((header, index) => (
              <th
                key={header}
                className={`px-4 py-3 font-medium ${numericLast && index === headers.length - 1 ? 'text-right' : ''}`}
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="text-ink-500">
          {rows.map((row) => (
            <tr key={row[0]} className="border-b border-ink/10 last:border-0">
              {row.map((cell, index) => (
                <td
                  key={cell}
                  className={`px-4 py-3 ${numericLast && index === row.length - 1 ? 'text-right tabular-nums' : ''}`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function GuideCard({ article }) {
  return (
    <Link
      href={`/blogs/${article.slug}`}
      className="group flex h-full flex-col rounded-2xl border border-ink/[0.08] bg-white p-5 shadow-paper transition-colors hover:border-ink/20"
    >
      <span className="font-display text-xl leading-snug text-ink transition-colors group-hover:text-ink-700">
        {article.cardTitle}
      </span>
      <span className="mt-2 flex-1 text-sm leading-relaxed text-ink-500">{article.cardDescription}</span>
      <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-ink">
        Lees de gids
        <ArrowRight className="h-4 w-4 text-ember transition-transform duration-300 group-hover:translate-x-0.5" />
      </span>
    </Link>
  );
}

function HubPage() {
  const sections = getHypotheekHubSections();
  const reduce = useReducedMotion();

  return (
    <div className="bg-paper-50 text-ink">
      <header className="grain relative isolate overflow-hidden bg-paper">
        <div className="bg-ledger mask-fade-y pointer-events-none absolute inset-0 -z-10" aria-hidden />
        <div
          className="pointer-events-none absolute -right-40 -top-48 -z-10 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(210,96,26,0.12),transparent_65%)]"
          aria-hidden
        />
        <div className="container mx-auto max-w-6xl px-4 pb-12 pt-12 sm:px-6 sm:pb-16 sm:pt-16 lg:pt-20">
          <nav aria-label="Breadcrumb" className="motion-safe:animate-rise">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-400">
              <li>
                <Link href="/" className="transition-colors hover:text-ink">
                  Home
                </Link>
              </li>
              <li aria-hidden className="text-ink/20">/</li>
              <li>
                <Link href="/blogs?pillar=hypotheek" className="transition-colors hover:text-ink">
                  Hypotheek
                </Link>
              </li>
              <li aria-hidden className="text-ink/20">/</li>
              <li className="text-ink-500" aria-current="page">Hypotheek als zzp&apos;er</li>
            </ol>
          </nav>

          <div className="mt-8 grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_24rem] lg:gap-12">
            <div>
              <p
                className="font-mono text-[11px] uppercase tracking-[0.18em] text-ember motion-safe:animate-rise"
                style={{ animationDelay: '60ms' }}
              >
                Hypotheek voor ondernemers
              </p>
              <h1
                className="mt-4 max-w-[22ch] font-display text-[2.4rem] font-normal leading-[1.03] tracking-[-0.03em] sm:text-[3.4rem] lg:text-[3.2rem] motion-safe:animate-rise"
                style={{ animationDelay: '120ms' }}
              >
                {HYPOTHEEK_HUB_H1}
              </h1>
              <p
                className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-500 sm:text-xl motion-safe:animate-rise"
                style={{ animationDelay: '180ms' }}
              >
                Wil je als zzp&apos;er een huis kopen, verhuizen of je bestaande hypotheek aanpassen?
                Ook als zelfstandig ondernemer kun je een hypotheek afsluiten.
              </p>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-500 sm:text-lg">
                Ontdek hoeveel je kunt lenen, welk ondernemersinkomen meetelt en welke voorwaarden
                gelden voor jouw hypotheekaanvraag.
              </p>
              <MortgageLeadBenefits items={BENEFITS} />
              <div className="mt-8">
                <Link href={CALCULATOR_HREF} className={btn.secondary}>
                  <Calculator className="h-4 w-4 text-ember" aria-hidden />
                  Bereken je hypotheek als zzp&apos;er
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </Link>
              </div>
              <MortgageLeadMobileCta />
            </div>
            <div className="hidden lg:block">
              <MortgageLeadForm
                source={SOURCE_PAGE}
                id="hypotheek-formulier"
                variant="embedded"
                heading={FORM_HEADING}
                trust={FORM_TRUST}
              />
              <p className="mt-3 text-center text-sm text-ink-500">
                Gratis aanvragen · Persoonlijk advies · Geen verplichtingen
              </p>
            </div>
          </div>
        </div>
      </header>

      <section className="border-b border-ink/10 bg-paper-50" aria-labelledby="hub-quick-nav">
        <div className="container mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <h2 id="hub-quick-nav" className="font-display text-[1.85rem] font-normal tracking-[-0.03em] sm:text-[2.15rem]">
            Waar wil je meer over weten?
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {QUICK_NAV.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="group flex h-full min-h-[13.5rem] flex-col rounded-2xl border border-ink/[0.08] bg-white p-5 shadow-paper transition-colors hover:border-ink/20"
              >
                <span className="font-display text-xl leading-snug text-ink">{item.title}</span>
                <span className="mt-2 flex-1 text-sm leading-relaxed text-ink-500">{item.body}</span>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-ink">
                  {item.label}
                  <ArrowRight className="h-4 w-4 text-ember transition-transform duration-300 group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="container mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 28, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.25, ease: EASE_OUT }}
          className="relative mt-10 aspect-[16/10] overflow-hidden rounded-[1.25rem] bg-paper-200 shadow-paper ring-1 ring-ink/5 sm:aspect-[2/1] sm:rounded-[1.75rem]"
        >
          <img
            src={HYPOTHEEK_HUB_IMAGE.url}
            alt={HYPOTHEEK_HUB_IMAGE.alt}
            className="absolute inset-0 h-full w-full object-cover"
            fetchPriority="high"
          />
        </motion.div>
      </div>

      <div className="container mx-auto max-w-6xl px-4 pb-20 pt-14 sm:px-6 sm:pt-20 lg:pb-28">
        <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_24rem] lg:gap-12">
          <article className="article-body prose prose-lg mx-auto w-full max-w-[42rem] prose-p:leading-[1.75] prose-h2:text-[1.85rem] prose-h3:text-[1.35rem] sm:prose-h2:text-[2.15rem] lg:mx-0 lg:justify-self-end">
            <h2>Kun je als zzp&apos;er een hypotheek krijgen?</h2>
            <p>Ja, ook als zzp&apos;er of zelfstandig ondernemer kun je een hypotheek aanvragen.</p>
            <p>
              Het belangrijkste verschil met iemand in loondienst is de manier waarop je inkomen
              wordt vastgesteld. In plaats van een vaste loonstrook wordt gekeken naar de financiële
              resultaten van je onderneming.
            </p>
            <p>Bij een hypotheekaanvraag spelen onder andere de volgende factoren een rol:</p>
            <ul>
              <li>Je ondernemersinkomen en winst.</li>
              <li>Hoelang je zelfstandig ondernemer bent.</li>
              <li>Je persoonlijke en zakelijke financiële verplichtingen.</li>
              <li>Het inkomen van je eventuele partner.</li>
              <li>De waarde van de woning en beschikbare eigen middelen.</li>
            </ul>
            <p>De voorwaarden verschillen per geldverstrekker.</p>

            <h2>Hypotheek berekenen als zzp&apos;er</h2>
            <p>Hoeveel hypotheek kun je krijgen met jouw ondernemersinkomen?</p>
            <p>
              Je maximale hypotheek wordt onder andere bepaald door je toetsinkomen, hypotheekrente,
              financiële verplichtingen en de geldende financieringsnormen.
            </p>
            <p>
              Met de gratis hypotheekcalculator van FactuurBaas krijg je een eerste indicatie van je
              hypotheekbedrag en maandlasten.
            </p>
            <CalculatorCta />
            <p>
              De uitkomst is indicatief en houdt niet automatisch rekening met alle
              acceptatievoorwaarden voor ondernemers.
            </p>
            <p>Wil je weten hoeveel je daadwerkelijk kunt lenen?</p>
            <MortgageLeadCTA
              variant="article-inline"
              sourcePage={SOURCE_PAGE}
              placement="calculate"
              title="Wil je een persoonlijke hypotheekberekening?"
              body="Vraag vrijblijvend hypotheekadvies aan bij onze samenwerkingspartner Haruna."
              label="Vraag een persoonlijke hypotheekberekening aan"
              supporting="Gratis aanvragen · Persoonlijk advies · Geen verplichtingen"
            />

            <h2>Welk inkomen telt mee voor een hypotheek als zzp&apos;er?</h2>
            <p>Je omzet is niet hetzelfde als het inkomen waarmee je hypotheek wordt berekend.</p>
            <p>
              Bij een eenmanszaak vormt de fiscale winst uit onderneming een belangrijke basis voor
              de inkomensbeoordeling.
            </p>
            <h3>Voorbeeld ondernemersinkomen</h3>
            <ResponsiveTable
              headers={['Onderdeel', 'Jaarbedrag']}
              numericLast
              rows={[
                ['Omzet exclusief btw', '€75.000'],
                ['Zakelijke kosten', '€20.000'],
                ['Winst vóór inkomstenbelasting', '€55.000'],
              ]}
            />
            <p>De winst bedraagt in dit voorbeeld €55.000. Het daadwerkelijke toetsinkomen kan hiervan afwijken.</p>
            <p>
              Bij de beoordeling kunnen historische jaarcijfers, recente bedrijfsresultaten en de
              ontwikkeling van je onderneming worden meegenomen.
            </p>
            <p>
              Lees meer over{' '}
              <Link href="/blogs/welk-inkomen-telt-voor-hypotheek-als-zzper" className={LINK}>
                toetsinkomen voor een hypotheek
              </Link>{' '}
              en{' '}
              <Link href="/blogs/winst-uit-onderneming-voor-hypotheek" className={LINK}>
                winst uit onderneming
              </Link>
              .
            </p>

            <h2>Hoelang moet je zzp&apos;er zijn voor een hypotheek?</h2>
            <p>
              Je hoeft niet altijd drie jaar zelfstandig ondernemer te zijn om een hypotheek te
              kunnen krijgen.
            </p>
            <ResponsiveTable
              headers={['Ondernemersduur', 'Hypotheekmogelijkheden']}
              rows={[
                ['Korter dan 1 jaar', 'Afhankelijk van de geldverstrekker en je situatie'],
                ['1 jaar', 'Onder voorwaarden mogelijk, ook via de NHG-IKV-route'],
                ['2 jaar', 'Beoordeling op basis van beschikbare financiële historie'],
                ['3 jaar of langer', 'Meer historische financiële gegevens beschikbaar'],
              ]}
            />
            <p>
              Voor de NHG-Inkomensverklaring Ondernemer geldt minimaal twaalf maanden
              ondernemerschap.
            </p>
            <p>
              Lees meer over een{' '}
              <Link href="/blogs/hypotheek-voor-startende-zzpers" className={LINK}>
                hypotheek voor startende zzp&apos;ers
              </Link>{' '}
              of een{' '}
              <Link href="/blogs/hypotheek-voor-startende-zzpers" className={LINK}>
                hypotheek zonder drie jaar cijfers
              </Link>
              .
            </p>

            <h2>Welke documenten heb je nodig?</h2>
            <p>
              Afhankelijk van je onderneming en geldverstrekker kunnen de volgende documenten nodig
              zijn:
            </p>
            <ul>
              <li>Beschikbare jaarcijfers.</li>
              <li>Belastingaangiften.</li>
              <li>Tussentijdse financiële cijfers.</li>
              <li>KvK-uittreksel.</li>
              <li>Overzicht van leningen en andere verplichtingen.</li>
              <li>Eventuele inkomensverklaring voor ondernemers.</li>
            </ul>
            <p>Een overzichtelijke administratie helpt bij het onderbouwen van je inkomen.</p>
            <p>
              Heb je hulp nodig met je jaarcijfers of administratie? Via FactuurBaas kun je
              vrijblijvend een{' '}
              <Link href="/boekhouder-vinden" className={LINK}>
                boekhouder vinden
              </Link>
              .
            </p>

            <h2>Hypotheekadvies voor zzp&apos;ers en ondernemers</h2>
            <p>
              Heb je een wisselend inkomen, ben je pas gestart of wil je weten hoeveel hypotheek je
              kunt krijgen met jouw onderneming?
            </p>
            <p>
              Via FactuurBaas vraag je vrijblijvend hypotheekadvies aan bij onze
              samenwerkingspartner Haruna.
            </p>
            <ul>
              <li>Voor startende en ervaren ondernemers.</li>
              <li>Voor eenmanszaken, VOF&apos;s en BV&apos;s.</li>
              <li>Persoonlijk en onafhankelijk financieel advies.</li>
              <li>Online gesprekken in heel Nederland.</li>
            </ul>
            <MortgageLeadCTA
              variant="article-inline"
              sourcePage={SOURCE_PAGE}
              placement="advice"
              title="Ontdek jouw hypotheekmogelijkheden"
              body="Vraag vrijblijvend hypotheekadvies aan bij onze samenwerkingspartner Haruna."
              label="Ontdek jouw hypotheekmogelijkheden"
              supporting="Gratis aanvragen · Persoonlijk advies · Geen verplichtingen"
            />
            <p>
              Het indienen van een aanvraag is gratis. Eventuele advieskosten worden rechtstreeks
              met Haruna besproken.
            </p>
          </article>

          <aside className="hidden lg:block" aria-label="Hypotheekadvies">
            <div className="sticky top-28">
              <MortgageLeadForm
                source={SOURCE_PAGE}
                id="hypotheek-formulier-sidebar"
                variant="sidebar"
                heading={FORM_HEADING}
                trust={FORM_TRUST}
              />
            </div>
          </aside>
        </div>
      </div>

      <section className="border-t border-ink/10 bg-paper" aria-labelledby="hub-topics">
        <div className="container mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
          <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ember">Alle onderwerpen</p>
            <h2
              id="hub-topics"
              className="mt-4 max-w-[18ch] font-display text-[2.2rem] font-normal leading-[1.05] tracking-[-0.03em] sm:text-5xl"
            >
              Alles over hypotheken voor zzp&apos;ers
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-500">
              Ontdek onze praktische gidsen over hypotheken voor zelfstandig ondernemers. Kies het
              onderwerp dat past bij jouw situatie.
            </p>
          </Reveal>

          <div className="mt-12 space-y-14">
            {sections.map((section) => (
              <Reveal key={section.id} delay={0.05}>
                <h3 className="mb-5 font-display text-2xl font-normal tracking-[-0.02em] text-ink">
                  {section.title}
                </h3>
                <div className="grid gap-4 sm:grid-cols-2">
                  {section.articles.map((article) => (
                    <GuideCard key={article.slug} article={article} />
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-ink/10 bg-paper-50" aria-labelledby="hub-faq">
        <div className="container mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:py-24">
          <h2
            id="hub-faq"
            className="font-display text-[2.2rem] font-normal leading-[1.05] tracking-[-0.03em] sm:text-5xl"
          >
            Veelgestelde vragen over hypotheken voor zzp&apos;ers
          </h2>
          <FaqList className="mt-10" items={HYPOTHEEK_HUB_FAQS} />
        </div>
      </section>

      <section className="bg-paper px-3 pb-3 sm:px-6 sm:pb-6">
        <Reveal
          y={24}
          className="grain-light relative isolate mx-auto max-w-[88rem] overflow-hidden rounded-[1.75rem] bg-ink-950 px-6 py-16 text-white sm:rounded-[2.25rem] sm:px-12 sm:py-20"
        >
          <div className="bg-ledger-dark mask-fade-y pointer-events-none absolute inset-0 -z-10" aria-hidden />
          <div
            className="pointer-events-none absolute -bottom-40 right-0 -z-10 h-[26rem] w-[46rem] rounded-full bg-[radial-gradient(ellipse,rgba(210,96,26,0.26),transparent_62%)]"
            aria-hidden
          />
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-display text-[2.2rem] font-normal leading-[1.04] tracking-[-0.03em] sm:text-5xl">
              Jouw onderneming. Jouw huis. Jouw hypotheek.
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/65">
              Of je nu net bent gestart of al jarenlang ondernemer bent: ontdek welke
              hypotheekmogelijkheden bij jouw situatie passen.
            </p>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/65">
              Vraag vrijblijvend persoonlijk hypotheekadvies aan bij onze samenwerkingspartner
              Haruna.
            </p>
            <div className="mt-8 flex flex-col items-center gap-3">
              <MortgageLeadCTA
                variant="article-inline"
                sourcePage={SOURCE_PAGE}
                placement="footer"
                title="Vraag vrijblijvend hypotheekadvies aan"
                body="Ontdek jouw hypotheekmogelijkheden met persoonlijk advies van onze samenwerkingspartner Haruna."
                label="Vraag vrijblijvend hypotheekadvies aan"
                supporting="Gratis aanvragen · Persoonlijk advies · Geen verplichtingen"
              />
            </div>
            <p className="mx-auto mt-8 max-w-2xl text-sm leading-relaxed text-white/50">
              FactuurBaas werkt voor hypotheekaanvragen samen met Haruna B.V. Je gegevens worden na
              jouw toestemming doorgestuurd voor opvolging van je aanvraag. FactuurBaas kan hiervoor
              een vergoeding ontvangen. FactuurBaas verstrekt zelf geen persoonlijk hypotheekadvies.
            </p>
            <div className="mx-auto mt-10 max-w-2xl border-t border-white/10 pt-6 text-left text-sm text-white/50">
              <p className="font-medium text-white/70">Bronnen en aanvullende informatie</p>
              <ul className="mt-3 space-y-2">
                <li>
                  <a
                    href="https://www.nhg.nl/"
                    className="text-white underline decoration-white/30 underline-offset-[5px] hover:decoration-white"
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    Nationale Hypotheek Garantie
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.rijksoverheid.nl/onderwerpen/huis-kopen"
                    className="text-white underline decoration-white/30 underline-offset-[5px] hover:decoration-white"
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    Rijksoverheid – Huis kopen
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </Reveal>
      </section>

      <MortgageLeadModal heading={FORM_HEADING} trust={FORM_TRUST} />
      <MortgageLeadStickyBar />
    </div>
  );
}

export default function HypotheekHubContent() {
  return (
    <Suspense fallback={<HubPage />}>
      <MortgageLeadSessionProvider source={SOURCE_PAGE}>
        <HubPage />
      </MortgageLeadSessionProvider>
    </Suspense>
  );
}
