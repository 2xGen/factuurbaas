import Link from 'next/link';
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

export const metadata = {
  title: 'Veiligheid en gegevensbescherming | FactuurBaas',
  description:
    'Ontdek hoe FactuurBaas jouw privacy beschermt. Factureer gratis, houd je administratie in eigen beheer en bepaal zelf waar je gegevens worden bewaard.',
  alternates: { canonical: 'https://factuurbaas.nl/veiligheid' },
};

const linkClass =
  'font-medium text-ink underline decoration-ink/20 underline-offset-[6px] transition-colors hover:decoration-ember';

const FAQS = [
  {
    question: 'Worden mijn nieuwe facturen online opgeslagen?',
    answer:
      'Nee. Nieuwe facturen uit je administratiebestand worden niet opgeslagen in de FactuurBaas-database. Je bewaart ze in je eigen bestand. Facturen die eerder in je account stonden, staan daar nog tot je ze meeneemt.',
  },
  {
    question: 'Wordt mijn administratiebestand geüpload?',
    answer: 'Nee. Het bestand wordt rechtstreeks in je browser gelezen en bewerkt.',
  },
  {
    question: 'Is mijn administratiebestand automatisch versleuteld?',
    answer:
      'Nee. FactuurBaas versleutelt het bestand niet. Bewaar het op een veilige locatie en bescherm het tegen onbevoegde toegang.',
  },
  {
    question: 'Kan FactuurBaas mijn administratie herstellen?',
    answer:
      'Wij bewaren geen online reservekopie van je nieuwe administratiebestand. Maak daarom regelmatig zelf een back-up.',
  },
  {
    question: 'Wat gebeurt er met mijn bestand als ik mijn account verwijder?',
    answer:
      'Het verwijderen van je FactuurBaas-account verwijdert niet de bestanden die je zelf op je apparaat hebt opgeslagen. Wel worden je account en administratie die nog online staat verwijderd.',
  },
  {
    question: 'Verkoopt FactuurBaas mijn gegevens?',
    answer:
      'Wij verkopen jouw facturen, klantgegevens en financiële administratie niet. Meer informatie over de verwerking van persoonsgegevens vind je in ons privacybeleid.',
  },
  {
    question: 'Is lokaal bewaren altijd veiliger?',
    answer:
      'Niet automatisch. Zowel lokale als online opslag heeft voordelen en risico’s. Door nieuwe administratieve gegevens niet centraal te bewaren, beperken we specifiek de risico’s die samenhangen met centrale gegevensopslag.',
  },
];

const SECURITY = [
  ['Beveiligde verbinding', 'FactuurBaas maakt gebruik van HTTPS. Hiermee wordt het verkeer tussen je browser en onze website tijdens de overdracht versleuteld.'],
  ['Accountopslag binnen de EU', 'Onze database voor opgeslagen accountgegevens wordt gehost bij Supabase in Stockholm, Zweden.'],
  ['Afgeschermde toegang', 'Met toegangscontroles op databaseniveau beperken we welke gegevens toegankelijk zijn voor individuele gebruikersaccounts.'],
  ['Google-login', 'Je kunt inloggen met je Google-account. FactuurBaas vraagt geen toegang tot je Gmail-berichten of Google-contacten.'],
  ['Geen verkoop van jouw administratie', 'Wij verkopen jouw facturen, klantgegevens en financiële administratie niet.'],
  ['Inzicht in je gegevens', 'Via je accountinstellingen kun je beschikbare accountgegevens exporteren en je account verwijderen.'],
];

export default function SecurityPage() {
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
        containerClassName="pt-4 sm:pt-6 lg:pt-8"
        breadcrumbs={[
          { name: 'Home', href: '/' },
          { name: 'Veiligheid' },
        ]}
        eyebrow="Veiligheid & privacy"
        title={
          <>
            Veiligheid begint bij minder gegevens <em>bewaren</em>.
          </>
        }
        lead={
          <>
            <p>Om jou te helpen factureren, hoeven wij niet jouw volledige administratie te bewaren.</p>
            <p>
              Daarom kiezen we bij FactuurBaas bewust voor een andere aanpak: wij bieden de software, jij houdt je
              gegevens in eigen beheer.
            </p>
            <p>Meer privacy. Meer controle. Nog steeds gratis.</p>
          </>
        }
      >
        <Link href="/administratiebestand" className={btn.primary}>
          Ontdek jouw administratiebestand
          <ArrowIcon />
        </Link>
      </PageHeader>

      <div className="container mx-auto px-4 sm:px-6">
        <section className="grid gap-8 border-t border-ink/15 py-16 sm:py-20 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
          <DisplayHeading size="md" className="max-w-[14ch]">
            Wat we niet hoeven te bewaren, <em>bewaren we niet</em>.
          </DisplayHeading>
          <div className="max-w-xl space-y-4 text-[15px] leading-relaxed text-ink-500 sm:text-base">
            <p>
              Datalekken en diefstal van persoonsgegevens zijn regelmatig in het nieuws. Zeker financiële gegevens,
              klantgegevens en facturen kunnen gevoelige informatie bevatten.
            </p>
            <p>
              Bij FactuurBaas vinden we dat online factureren niet automatisch hoeft te betekenen dat je jouw
              administratie bij een softwareaanbieder achterlaat.
            </p>
            <p>
              Daarom worden nieuwe facturen, offertes, klantgegevens en overige administratieve gegevens niet centraal
              opgeslagen in onze database.
            </p>
            <p>Je bewaart deze gegevens in je eigen FactuurBaas-bestand.</p>
            <p>Zo beperken we de hoeveelheid gevoelige informatie die centraal wordt bewaard.</p>
          </div>
        </section>

        <section className="border-t border-ink/15 py-16 sm:py-20">
          <DisplayHeading size="md" className="max-w-[16ch]">
            Twee manieren om FactuurBaas te <em>gebruiken</em>
          </DisplayHeading>
          <div className="mt-10 grid gap-12 border-t border-ink/15 md:grid-cols-2 md:gap-16">
            <div className="border-b border-ink/15 py-8 md:border-b-0">
              <h3 className="font-display text-[1.7rem] font-normal leading-tight">Zonder account</h3>
              <p className="mt-3 max-w-md text-[15px] leading-relaxed text-ink-500">
                Maak direct een professionele factuur of offerte en download deze op je eigen apparaat.
              </p>
              <ul className="mt-6 border-t border-ink/15">
                {[
                  'Geen registratie nodig.',
                  'Factuurgegevens worden lokaal verwerkt in je browser.',
                  'Download je factuur als PDF of UBL/XML.',
                  'Bewaar je documenten zelf.',
                ].map((line) => (
                  <li key={line} className="flex gap-3 border-b border-ink/15 py-3 text-[15px] text-ink-500">
                    <span className="mt-2 h-px w-3 shrink-0 bg-ember" aria-hidden />
                    {line}
                  </li>
                ))}
              </ul>
              <Link href="/create-invoice" className={`${btn.primary} mt-8`}>
                Maak gratis een factuur
                <ArrowIcon />
              </Link>
            </div>
            <div className="py-8">
              <h3 className="font-display text-[1.7rem] font-normal leading-tight">In je administratiebestand</h3>
              <p className="mt-3 max-w-md text-[15px] leading-relaxed text-ink-500">
                Gebruik de uitgebreide administratieve functies van FactuurBaas met je eigen administratiebestand.
              </p>
              <ul className="mt-6 border-t border-ink/15">
                {[
                  'Facturen en offertes beheren.',
                  'Klantgegevens hergebruiken.',
                  'Betalingen en uren bijhouden.',
                  'Inkomsten en uitgaven registreren.',
                  'Je administratie in eigen beheer houden.',
                ].map((line) => (
                  <li key={line} className="flex gap-3 border-b border-ink/15 py-3 text-[15px] text-ink-500">
                    <span className="mt-2 h-px w-3 shrink-0 bg-ember" aria-hidden />
                    {line}
                  </li>
                ))}
              </ul>
              <p className="mt-6 max-w-md text-[15px] leading-relaxed text-ink-500">
                Je opent je bestand wanneer je aan het werk gaat en slaat het zelf op wanneer je klaar bent.
              </p>
              <Link href="/administratiebestand" className={`${btn.secondary} mt-8`}>
                Ontdek hoe het werkt
              </Link>
            </div>
          </div>
        </section>

        <section className="border-t border-ink/15 py-16 sm:py-20">
          <DisplayHeading size="md" className="max-w-[14ch]">
            Welke gegevens bewaren we <em>wel</em>?
          </DisplayHeading>
          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-ink-500 sm:text-base">
            Je account geeft je toegang tot de aanvullende functies van FactuurBaas. Het is niet de opslagplaats voor
            je nieuwe administratie.
          </p>
          <ul className="mt-8 max-w-2xl border-t border-ink/15">
            {[
              ['Accountgegevens', 'Gegevens die nodig zijn om in te loggen, je account te beheren en de software te gebruiken.'],
              ['Voorkeuren en Baas-status', 'Accountinstellingen, voortgang en eventuele vrijgespeelde voordelen.'],
              ['Overige dienstverlening', 'Gegevens die nodig zijn voor bijvoorbeeld ondersteuning, beveiliging, communicatie of een aanvraag die je zelf indient.'],
            ].map(([title, text]) => (
              <li key={title} className="border-b border-ink/15 py-5">
                <h3 className="font-display text-[1.35rem] font-normal leading-tight">{title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-ink-500">{text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-ink-500">
            Meer informatie over welke persoonsgegevens worden verwerkt en waarom vind je in ons{' '}
            <Link href="/privacybeleid" className={linkClass}>
              privacybeleid
            </Link>
            .
          </p>
        </section>

        <section className="border-t border-ink/15 py-16 sm:py-20">
          <DisplayHeading size="md">Hoe beveiligen we FactuurBaas?</DisplayHeading>
          <ul className="mt-8 grid border-t border-ink/15 sm:grid-cols-2">
            {SECURITY.map(([title, text]) => (
              <li key={title} className="border-b border-ink/15 py-6 sm:px-6 sm:odd:pl-0 sm:even:pr-0">
                <h3 className="font-display text-[1.35rem] font-normal leading-tight">{title}</h3>
                <p className="mt-2 max-w-md text-[15px] leading-relaxed text-ink-500">{text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="grid gap-8 border-t border-ink/15 py-16 sm:py-20 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
          <DisplayHeading size="md" className="max-w-[14ch]">
            Een kleine handeling met een belangrijk <em>voordeel</em>
          </DisplayHeading>
          <div className="max-w-xl space-y-4 text-[15px] leading-relaxed text-ink-500 sm:text-base">
            <p>
              Je administratiebestand zelf openen en opslaan vraagt iets meer van jou dan automatische online opslag.
            </p>
            <p>Daar staat tegenover dat jouw nieuwe administratie niet centraal bij FactuurBaas wordt bewaard.</p>
            <p>
              Net zoals bij een Word- of Excel-bestand bepaal jij waar je het bestand opslaat en wie er toegang toe
              heeft.
            </p>
            <p className="font-display text-2xl font-normal tracking-[-0.02em] text-ink">
              Onze software. Jouw administratie.
            </p>
            <p>
              <Link href="/administratiebestand" className={linkClass}>
                Meer over het FactuurBaas-bestand
              </Link>
            </p>
          </div>
        </section>

        <section className="border-t border-ink/15 py-16 sm:py-20">
          <DisplayHeading size="md">Bewaar je administratie goed</DisplayHeading>
          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-ink-500 sm:text-base">
            Geen enkele vorm van gegevensopslag is volledig zonder risico. Ook bestanden op je eigen apparaat kunnen
            verloren gaan, beschadigd raken of in verkeerde handen terechtkomen.
          </p>
          <p className="mt-4 text-[15px] text-ink-500">Met een paar eenvoudige maatregelen kun je deze risico’s beperken.</p>
          <ul className="mt-8 max-w-2xl border-t border-ink/15">
            {[
              'Maak regelmatig een back-up van je administratiebestand.',
              'Bewaar een extra kopie op een andere veilige locatie.',
              'Beveilig je computer met een wachtwoord of andere toegangsbeveiliging.',
              'Houd je besturingssysteem en browser bijgewerkt.',
              'Bewaar belangrijke facturen ook afzonderlijk als PDF of UBL/XML.',
              'Deel je administratiebestand alleen met personen die toegang nodig hebben.',
            ].map((line) => (
              <li key={line} className="flex gap-3 border-b border-ink/15 py-3.5 text-[15px] leading-relaxed text-ink-500">
                <span className="mt-2 h-px w-3 shrink-0 bg-ember" aria-hidden />
                {line}
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-ink-500 sm:text-base">
            FactuurBaas bewaart geen online reservekopie van je nieuwe administratiebestand. Een verloren bestand
            kunnen wij daarom niet voor je terugzetten.
          </p>
        </section>

        <section className="border-t border-ink/15 py-16 sm:py-20">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ember">Tijdelijk</p>
          <DisplayHeading size="md" className="mt-4 max-w-[16ch]">
            Eerder online opgeslagen <em>administratie</em>
          </DisplayHeading>
          <div className="mt-5 max-w-xl space-y-4 text-[15px] leading-relaxed text-ink-500 sm:text-base">
            <p>
              Gebruik je FactuurBaas al langer? Dan kan het zijn dat je nog facturen, klantgegevens of andere
              administratieve gegevens online hebt opgeslagen.
            </p>
            <p>Deze gegevens blijven tijdelijk beschikbaar, zodat je ze kunt meenemen naar je eigen administratiebestand. Ze zijn nog niet verwijderd.</p>
            <p className="font-display text-xl text-ink">Beschikbaar tot en met 28 februari 2027.</p>
            <p>Vanaf 1 maart 2027 beginnen we met het verwijderen van de eerder online opgeslagen administratie.</p>
            <p>
              Eventuele bestaande databaseback-ups hebben betrekking op eerder centraal opgeslagen gegevens en niet op
              je nieuwe administratiebestand.
            </p>
            <p>Je FactuurBaas-account blijft gewoon beschikbaar.</p>
          </div>
          <Link href="/login?next=/dashboard" className={`${btn.primary} mt-8`}>
            Mijn administratie meenemen
            <ArrowIcon />
          </Link>
        </section>
      </div>

      <DarkPanel>
        <div className="max-w-3xl">
          <h2 className="max-w-[16ch] font-display text-[2.1rem] font-normal leading-[1.06] tracking-[-0.03em] sm:text-5xl">
            Liever automatische <em className="text-ember-100">online</em> opslag?
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/65 sm:text-lg">Iedere ondernemer werkt anders.</p>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/65 sm:text-lg">
            Wil je liever dat je administratie automatisch online wordt opgeslagen, dan kun je kiezen voor een online
            boekhoudprogramma zoals Jortt.
          </p>
          <TrackedLink
            href={JORTT_URL}
            external
            event="affiliate_outbound_click"
            properties={{ partner: 'jortt', placement: 'veiligheid' }}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className={`${btn.light} mt-8`}
          >
            Ontdek Jortt
            <ArrowIcon />
          </TrackedLink>
          <p className="mt-4 text-sm text-white/50">FactuurBaas kan een vergoeding ontvangen via deze samenwerking.</p>
        </div>
      </DarkPanel>

      <section className="container mx-auto px-4 py-16 sm:px-6 sm:py-20">
        <DisplayHeading size="md">Veelgestelde vragen over veiligheid</DisplayHeading>
        <FaqList items={FAQS} className="mt-8" />
      </section>

      <section className="border-t border-ink/15">
        <div className="container mx-auto grid gap-8 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-2">
          <div>
            <DisplayHeading size="md">Meer informatie</DisplayHeading>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-ink-500">
              Wil je meer weten over privacy, gegevensverwerking of jouw rechten?
            </p>
            <ul className="mt-6 max-w-md border-t border-ink/15">
              {[
                ['/privacybeleid', 'Privacybeleid'],
                ['/verwerkersovereenkomst', 'Verwerkersovereenkomst'],
                ['/algemene-voorwaarden', 'Algemene voorwaarden'],
                ['/administratiebestand', 'Jouw administratiebestand'],
              ].map(([href, label]) => (
                <li key={href} className="border-b border-ink/15 py-3">
                  <Link href={href} className={linkClass}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="max-w-md text-[15px] leading-relaxed text-ink-500">
              Heb je een vraag over veiligheid of wil je een mogelijk beveiligingsprobleem melden?
            </p>
            <p className="mt-4">
              <a href="mailto:mail@factuurbaas.nl" className={linkClass}>
                mail@factuurbaas.nl
              </a>
            </p>
          </div>
        </div>
      </section>

      <ClosingCta
        title={
          <>
            Jouw administratie. <em>Jouw gegevens.</em>
          </>
        }
        text="Maak gratis gebruik van FactuurBaas en houd je administratie in eigen beheer."
        primary={{ href: '/create-invoice', label: 'Maak gratis een factuur' }}
        secondary={{ href: '/', label: 'Ontdek FactuurBaas' }}
      />
    </div>
  );
}
