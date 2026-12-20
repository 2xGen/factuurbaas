import Link from 'next/link';
import { FolderOpen, Monitor, Save } from 'lucide-react';
import { JORTT_URL } from '@/lib/affiliateLinks';
import TrackedLink from '@/components/analytics/TrackedLink';
import {
  ArrowIcon,
  ClosingCta,
  DarkPanel,
  DisplayHeading,
  FaqList,
  PageHeader,
  btn,
} from '@/components/site/editorial';
import BrowserCard from './BrowserCard';
import SplitScroll from './SplitScroll';

/** Set to false after 28 February 2027 to remove the migration block. */
const SHOW_HISTORICAL_MIGRATION = true;

export const metadata = {
  title: 'Jouw administratie in eigen beheer | FactuurBaas',
  description:
    'Gratis online factureren zonder je administratie uit handen te geven. Beheer facturen, klanten en offertes in je eigen FactuurBaas-bestand.',
  alternates: { canonical: 'https://factuurbaas.nl/administratiebestand' },
  openGraph: {
    title: 'Jouw administratie in eigen beheer | FactuurBaas',
    description:
      'Alle voordelen van online factureren, zonder je administratie uit handen te geven.',
    url: 'https://factuurbaas.nl/administratiebestand',
    type: 'website',
    locale: 'nl_NL',
  },
};

const linkClass =
  'font-medium text-ink underline decoration-ink/20 underline-offset-[6px] transition-colors hover:decoration-ember';

const STEPS = [
  {
    icon: FolderOpen,
    title: 'Openen',
    text: 'Log in en open je eigen FactuurBaas-bestand. Nog geen bestand? Begin een nieuwe administratie.',
    label: 'Jouw bestand',
  },
  {
    icon: Monitor,
    title: 'Werken',
    text: 'Maak facturen, voeg klanten toe en werk je administratie bij zoals je gewend bent.',
    label: 'Onze software',
  },
  {
    icon: Save,
    title: 'Opslaan',
    text: 'Sla je bijgewerkte bestand zelf op. De volgende keer open je het opnieuw en ga je verder.',
    label: 'Jouw gegevens',
  },
];

const CONTENTS = [
  'Facturen',
  'Offertes',
  'Klantgegevens',
  'Bedrijfsgegevens',
  'Urenregistratie',
  'Inkomsten en uitgaven',
  'Openstaande betalingen',
  'Financieel overzicht',
];

const GAINS = [
  ['Meer privacy', 'Je nieuwe facturen en klantgegevens worden niet centraal opgeslagen door FactuurBaas.'],
  ['Meer controle', 'Jij bepaalt waar je administratie staat en wie er toegang toe heeft.'],
  ['Meer vrijheid', 'Neem je administratie mee naar een andere computer door simpelweg je bestand te kopiëren.'],
];

const FAQS = [
  {
    question: 'Wat is een FactuurBaas-bestand?',
    answer:
      'Het is een bestand waarin je jouw facturen, klanten, offertes en overige administratieve gegevens bewaart. Je kunt het openen, bewerken en opslaan met FactuurBaas.',
  },
  {
    question: 'Waarom moet ik mijn bestand zelf openen?',
    answer:
      'Omdat FactuurBaas je nieuwe administratie niet centraal bewaart. Door je bestand te openen, kun je verder werken met je eigen gegevens.',
  },
  {
    question: 'Hoe sla ik mijn administratie op?',
    answer:
      "Klik op Opslaan wanneer je klaar bent. In Chrome en Edge kun je, met jouw toestemming, het bestaande bestand rechtstreeks bijwerken. In andere browsers download je een bijgewerkte versie.",
  },
  {
    question: 'Wordt mijn bestand naar FactuurBaas geüpload?',
    answer: 'Nee. De inhoud wordt rechtstreeks in je browser gelezen en bewerkt.',
  },
  {
    question: 'Wat gebeurt er als ik vergeet op te slaan?',
    answer:
      'Niet-opgeslagen wijzigingen kunnen verloren gaan wanneer je FactuurBaas afsluit. Het bestand dat je eerder hebt opgeslagen, blijft op je computer staan. Controleer daarom altijd of je wijzigingen zijn opgeslagen.',
  },
  {
    question: 'Kan ik mijn administratie op meerdere computers gebruiken?',
    answer:
      'Ja. Neem je bestand mee naar een andere computer en open het daar in FactuurBaas. Er is geen automatische synchronisatie, dus werk steeds met de meest recente versie.',
  },
  {
    question: 'Is mijn bestand automatisch versleuteld?',
    answer:
      'Nee. FactuurBaas versleutelt het bestand niet. Bewaar het op een veilige plek en bescherm het tegen onbevoegde toegang, zoals je andere belangrijke bestanden beschermt.',
  },
  {
    question: 'Kan FactuurBaas mijn verloren bestand herstellen?',
    answer:
      'Nee. Wij bewaren geen online reservekopie van je nieuwe administratie. Maak daarom regelmatig een back-up.',
  },
  {
    question: 'Slaat FactuurBaas helemaal geen gegevens meer op?',
    answer:
      'Gegevens die nodig zijn voor je account en aanvullende accountfuncties worden nog wel verwerkt. Je nieuwe administratieve gegevens uit je FactuurBaas-bestand worden niet centraal opgeslagen. Administratie die eerder in je account stond, staat daar nog tot je die meeneemt.',
  },
  {
    question: 'Kan ik nog steeds een losse factuur maken?',
    answer:
      'Natuurlijk. Je kunt gewoon gratis een factuur maken en downloaden als PDF of UBL/XML. Zonder account en zonder administratiebestand.',
  },
  {
    question: 'Kost een administratiebestand geld?',
    answer: 'Nee. Het gebruik van je eigen administratiebestand hoort bij de gratis functies van FactuurBaas.',
  },
];

export default function AdministratiebestandPage() {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };

  return (
    <div className="min-h-screen bg-paper text-ink">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <PageHeader
        pin
        containerClassName="pt-4 sm:pt-6 lg:pt-8"
        align="start"
        breadcrumbs={[
          { name: 'Home', href: '/' },
          { name: 'Administratiebestand' },
        ]}
        eyebrow="Een andere kijk op online factureren"
        title={
          <>
            Onze software. <em>Jouw administratie.</em>
          </>
        }
        lead={
          <>
            <p>Alle voordelen van online factureren, zonder je administratie uit handen te geven.</p>
            <p>Maak facturen, beheer klanten en houd je administratie bij. Alles in één bestand dat je zelf bewaart.</p>
          </>
        }
        aside={<BrowserCard />}
      >
        <div className="flex flex-col items-start gap-4">
          <Link href="/login?next=/dashboard" className={btn.primary}>
            Gratis aan de slag
            <ArrowIcon />
          </Link>
          <p className="text-sm text-ink-500">Geen abonnement. Geen centrale opslag van nieuwe facturen.</p>
        </div>
      </PageHeader>

      <div className="container mx-auto px-4 sm:px-6">
        <section className="border-t border-ink/15 py-16 sm:py-24">
          <SplitScroll
            side="end"
            heading={
              <DisplayHeading size="md" className="max-w-[14ch]">
                Waarom zouden wij jouw administratie <em>bewaren</em>?
              </DisplayHeading>
            }
          >
            <div className="max-w-xl space-y-4 text-[15px] leading-relaxed text-ink-500 sm:text-base">
              <p>Om een factuur te maken, hebben wij geen kopie van je volledige administratie nodig.</p>
              <p>
                Toch worden bij veel online programma&apos;s facturen, klantgegevens en financiële gegevens centraal
                opgeslagen.
              </p>
              <p>
                In een tijd waarin we regelmatig horen over datalekken en gestolen persoonsgegevens, vinden wij dat het
                anders kan.
              </p>
              <p>Daarom biedt FactuurBaas je de software, zonder je nieuwe administratie op onze servers te bewaren.</p>
              <p className="font-display text-[1.65rem] font-normal leading-snug tracking-[-0.02em] text-ink sm:text-3xl">
                Wat we niet centraal bewaren, kan ook niet uit die centrale opslag worden gestolen.
              </p>
              <p>Een eenvoudige gedachte. Een bewuste keuze.</p>
            </div>
          </SplitScroll>
        </section>

        <section className="border-t border-ink/15 py-16 sm:py-24">
          <SplitScroll
            heading={
              <>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ember">Openen. Werken. Opslaan.</p>
                <DisplayHeading size="md" className="mt-4 max-w-[12ch]">
                  Zo eenvoudig <em>werkt het</em>
                </DisplayHeading>
                <p className="mt-5 max-w-sm text-base leading-relaxed text-ink-500">
                  Zo vertrouwd als een Word- of Excel-bestand.
                </p>
              </>
            }
          >
            <ol className="border-t border-ink/15">
              {STEPS.map(({ icon: Icon, title, text, label }, i) => (
                <li key={title} className="border-b border-ink/15 py-8 sm:py-10">
                  <div className="flex items-center gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full border border-ink/10 bg-white">
                      <Icon className="h-5 w-5 text-ink" strokeWidth={1.5} aria-hidden />
                    </span>
                    <span className="font-display text-2xl italic leading-none text-ember" aria-hidden>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-[1.85rem] font-normal leading-tight tracking-[-0.02em]">
                    {title}
                  </h3>
                  <p className="mt-3 max-w-md text-[15px] leading-relaxed text-ink-500">{text}</p>
                  <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-400">{label}</p>
                </li>
              ))}
            </ol>
            <p className="mt-8 max-w-md text-[15px] leading-relaxed text-ink-500 sm:text-base">
              Je bestand wordt rechtstreeks in je browser gelezen en bewerkt, zonder het naar onze servers te uploaden.
            </p>
            <Link href="/login?next=/dashboard" className={`${btn.primary} mt-8`}>
              Open mijn administratie
              <ArrowIcon />
            </Link>
          </SplitScroll>
        </section>

        <section className="border-t border-ink/15 py-16 sm:py-24">
          <SplitScroll
            side="end"
            heading={
              <>
                <DisplayHeading size="md" className="max-w-[12ch]">
                  Je hele administratie in <em>één bestand</em>
                </DisplayHeading>
                <p className="mt-5 max-w-sm text-base leading-relaxed text-ink-500">
                  Alles wat je nodig hebt om je dagelijkse administratie bij te houden.
                </p>
              </>
            }
          >
            <ul className="border-t border-ink/15">
              {CONTENTS.map((item) => (
                <li
                  key={item}
                  className="flex items-baseline gap-3 border-b border-ink/15 py-4 text-[15px] text-ink sm:py-5"
                >
                  <span className="h-px w-3 shrink-0 bg-ember" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8 max-w-md space-y-3 text-[15px] leading-relaxed text-ink-500 sm:text-base">
              <p>
                Je bepaalt zelf waar je het bestand bewaart. Op je laptop, een externe schijf of een andere
                opslaglocatie naar keuze.
              </p>
              <p>Geen aparte software installeren. Geen betaald abonnement.</p>
              <p className="font-display text-2xl font-normal tracking-[-0.02em] text-ink">Gewoon FactuurBaas.</p>
            </div>
          </SplitScroll>
        </section>

        <section className="border-t border-ink/15 py-16 sm:py-24">
          <SplitScroll
            heading={
              <DisplayHeading size="md" className="max-w-[14ch]">
                Een kleine extra handeling. Een belangrijk <em>verschil</em>.
              </DisplayHeading>
            }
          >
            <div className="max-w-xl space-y-4 text-[15px] leading-relaxed text-ink-500 sm:text-base">
              <p>
                Je opent en bewaart je administratiebestand zelf. Dat is een extra handeling ten opzichte van
                automatische online opslag.
              </p>
              <p>Maar je krijgt er iets voor terug.</p>
            </div>
            <ul className="mt-8 max-w-xl border-t border-ink/15">
              {GAINS.map(([title, text]) => (
                <li key={title} className="border-b border-ink/15 py-5">
                  <h3 className="font-display text-[1.35rem] font-normal leading-tight tracking-[-0.02em]">{title}</h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-ink-500">{text}</p>
                </li>
              ))}
            </ul>
            <div className="mt-8 max-w-xl space-y-4 text-[15px] leading-relaxed text-ink-500 sm:text-base">
              <p className="font-display text-2xl font-normal tracking-[-0.02em] text-ink">
                Jouw gegevens blijven in jouw beheer.
              </p>
              <p>
                Daar hoort ook bij dat je zelf regelmatig een back-up maakt. Geen enkele vorm van opslag is zonder
                risico. Als je jouw bestand kwijtraakt, kunnen wij het niet voor je herstellen.
              </p>
              <p>
                <Link href="/veiligheid" className={linkClass}>
                  Meer over privacy en veiligheid
                </Link>
              </p>
            </div>
          </SplitScroll>
        </section>

        {SHOW_HISTORICAL_MIGRATION ? (
          <section className="border-t border-ink/15 py-16 sm:py-24">
            <SplitScroll
              side="end"
              heading={
                <>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ember">Tijdelijk</p>
                  <DisplayHeading size="md" className="mt-4 max-w-[12ch]">
                    Gebruik je FactuurBaas <em>al</em>?
                  </DisplayHeading>
                </>
              }
            >
              <div className="max-w-xl space-y-4 text-[15px] leading-relaxed text-ink-500 sm:text-base">
                <p>Neem je bestaande administratie eenvoudig mee naar je eigen FactuurBaas-bestand.</p>
                <p>
                  Je eerder online opgeslagen administratie blijft beschikbaar tot en met{' '}
                  <strong className="font-medium text-ink">28 februari 2027</strong>.
                </p>
                <p>
                  Vanaf 1 maart 2027 beginnen we met het verwijderen van deze eerder opgeslagen administratieve
                  gegevens. Ze zijn nu nog niet verwijderd. Je account blijft gewoon bestaan en FactuurBaas blijft
                  gratis.
                </p>
                <Link href="/login?next=/dashboard" className={`${btn.primary} mt-4`}>
                  Mijn administratie meenemen
                  <ArrowIcon />
                </Link>
              </div>
            </SplitScroll>
          </section>
        ) : null}
      </div>

      <DarkPanel>
        <div className="grid items-start gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">
          <h2 className="max-w-[14ch] font-display text-[2.1rem] font-normal leading-[1.06] tracking-[-0.03em] sm:text-5xl">
            Liever dat alles automatisch <em className="text-ember-100">online</em> wordt opgeslagen?
          </h2>
          <div>
            <p className="text-base leading-relaxed text-white/65 sm:text-lg">Dat begrijpen we ook.</p>
            <p className="mt-4 text-base leading-relaxed text-white/65 sm:text-lg">
              Wil je liever dat je administratie automatisch online wordt bewaard, zonder zelf bestanden te openen en
              op te slaan? Dan past een online boekhoudprogramma zoals Jortt misschien beter bij jouw onderneming.
            </p>
            <TrackedLink
              href={JORTT_URL}
              external
              event="affiliate_outbound_click"
              properties={{ partner: 'jortt', placement: 'administratiebestand' }}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className={`${btn.light} mt-8`}
            >
              Ontdek Jortt
              <ArrowIcon />
            </TrackedLink>
            <p className="mt-4 text-sm text-white/50">
              FactuurBaas kan een vergoeding ontvangen via deze samenwerking.
            </p>
          </div>
        </div>
      </DarkPanel>

      <section className="container mx-auto px-4 py-16 sm:px-6 sm:py-24">
        <SplitScroll
          side="end"
          heading={
            <DisplayHeading size="md" className="max-w-[12ch]">
              Veelgestelde <em>vragen</em>
            </DisplayHeading>
          }
        >
          <FaqList items={FAQS} />
        </SplitScroll>
      </section>

      <ClosingCta
        title={
          <>
            Factureren zonder je administratie <em>uit handen</em> te geven.
          </>
        }
        text="Onze software. Jouw gegevens. Jouw keuze."
        primary={{ href: '/dashboard', label: 'Open je administratie' }}
        note={
          <>
            <Link href="/create-invoice" className="underline decoration-white/30 underline-offset-4 hover:text-white">
              Maak gratis een factuur
            </Link>
          </>
        }
      />
    </div>
  );
}
