import Link from 'next/link';
import ShareFactuurBaas from '@/components/shared/ShareFactuurBaas';
import {
  ArrowIcon,
  ClosingCta,
  DisplayHeading,
  FaqList,
  PageHeader,
  btn,
} from '@/components/site/editorial';

const linkClass =
  'font-medium text-ink underline decoration-ink/20 underline-offset-[6px] transition-colors hover:decoration-ember';

const WITHOUT = [
  'Professionele facturen maken.',
  'Facturen downloaden als PDF en UBL/XML.',
  'Professionele offertes maken.',
  'Factuursjablonen gebruiken.',
  'Btw berekenen.',
  'Je uurtarief bepalen.',
  'Gratis tools en calculators gebruiken.',
];

const WITH = [
  'Facturen en offertes beheren.',
  'Klantgegevens hergebruiken.',
  'Betalingen bijhouden.',
  'Uren registreren.',
  'Inkomsten en uitgaven bijhouden.',
  'Financiële overzichten bekijken.',
  'Je eigen administratiebestand gebruiken.',
];

const FAQS = [
  {
    question: 'Kan ik echt gratis facturen maken?',
    answer:
      'Ja. Je kunt gratis facturen maken en downloaden als PDF of UBL/XML, zonder account of verplicht abonnement.',
  },
  {
    question: 'Kost een FactuurBaas-account geld?',
    answer: 'Nee. Een account is gratis en geeft je toegang tot aanvullende administratieve functies.',
  },
  {
    question: 'Moet ik betaalgegevens invoeren?',
    answer: 'Nee. Voor het gebruik van de gratis functies zijn geen betaalgegevens nodig.',
  },
  {
    question: 'Is het administratiebestand gratis?',
    answer: 'Ja. Je eigen FactuurBaas-bestand hoort bij de gratis functionaliteiten.',
  },
  {
    question: 'Verdient FactuurBaas geld met mijn gegevens?',
    answer:
      'Wij verkopen jouw facturen, klantgegevens en financiële administratie niet. FactuurBaas kan inkomsten ontvangen via optionele commerciële samenwerkingen.',
  },
  {
    question: 'Moet ik gebruikmaken van een commerciële partner?',
    answer: 'Nee. Je bepaalt zelf of een commerciële aanbieding relevant is voor jouw onderneming.',
  },
  {
    question: 'Kunnen er later betaalde functies komen?',
    answer:
      'Dat is mogelijk. Ons uitgangspunt blijft dat de basis van professioneel factureren gratis toegankelijk is.',
  },
];

function Hairline({ items }) {
  return (
    <ul className="mt-6 border-t border-ink/15">
      {items.map((line) => (
        <li key={line} className="flex gap-3 border-b border-ink/15 py-3 text-[15px] text-ink-500">
          <span className="mt-2 h-px w-3 shrink-0 bg-ember" aria-hidden />
          {line}
        </li>
      ))}
    </ul>
  );
}

export default function WhyFreeContent() {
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
        breadcrumbs={[
          { name: 'Home', href: '/' },
          { name: 'Waarom gratis' },
        ]}
        eyebrow="Onze missie"
        title={
          <>
            Waarom betalen om <em>betaald</em> te krijgen?
          </>
        }
        lead={
          <>
            <p>Een professionele factuur maken zou geen maandelijkse kostenpost hoeven te zijn.</p>
            <p>Daarom kun je met FactuurBaas gratis facturen maken, klanten beheren en je administratie bijhouden.</p>
            <p>Geen verplicht abonnement. Geen lange contracten. Geen onnodige complexiteit.</p>
          </>
        }
      >
        <Link href="/create-invoice" className={btn.primary}>
          Maak gratis een factuur
          <ArrowIcon />
        </Link>
      </PageHeader>

      <div className="container mx-auto px-4 sm:px-6">
        <section className="grid gap-8 border-t border-ink/15 py-16 sm:py-20 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
          <DisplayHeading size="md" className="max-w-[12ch]">
            Ondernemen is al <em>duur</em> genoeg.
          </DisplayHeading>
          <div className="max-w-xl space-y-4 text-[15px] leading-relaxed text-ink-500 sm:text-base">
            <p>
              Als ondernemer heb je al genoeg kosten. Een zakelijke rekening, verzekeringen, je boekhouder, materiaal
              en allerlei software-abonnementen.
            </p>
            <p>Vooral wanneer je net begint, telt iedere euro.</p>
            <p>Waarom zou je dan ook nog iedere maand moeten betalen om een factuur te kunnen maken?</p>
            <p>Wij vinden dat iedere ondernemer toegang moet hebben tot eenvoudige, professionele factuursoftware.</p>
            <p>Of je nu één factuur per jaar maakt of iedere week factureert.</p>
          </div>
        </section>

        <section className="border-t border-ink/15 py-16 sm:py-20">
          <DisplayHeading size="md" className="max-w-[14ch]">
            Gratis, omdat het ook <em>anders</em> kan.
          </DisplayHeading>
          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-ink-500 sm:text-base">
            FactuurBaas is gebouwd vanuit een eenvoudige gedachte: goede software hoeft niet onnodig ingewikkeld of
            duur te zijn.
          </p>
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-ink-500">
            We richten ons op de functies die ondernemers dagelijks nodig hebben.
          </p>
          <ul className="mt-10 grid border-t border-ink/15 md:grid-cols-3">
            {[
              ['Geen verplichte abonnementen', 'Gebruik FactuurBaas wanneer je het nodig hebt. Zonder maandelijkse kosten voor de basisfuncties.'],
              ['Geen onnodige gegevensopslag', 'Met je eigen administratiebestand hoef je jouw nieuwe facturen en klantgegevens niet bij ons achter te laten.'],
              ['Geen ingewikkelde systemen', 'Maak een factuur, beheer je klanten en houd overzicht over je administratie. Gewoon vanuit je browser.'],
            ].map(([title, text]) => (
              <li key={title} className="border-b border-ink/15 py-7 md:px-6 md:first:pl-0 md:last:pr-0">
                <h3 className="font-display text-[1.45rem] font-normal leading-tight">{title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-500">{text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="border-t border-ink/15 py-16 sm:py-20">
          <DisplayHeading size="md">Wat krijg je gratis?</DisplayHeading>
          <p className="mt-5 text-[15px] text-ink-500">Meer dan alleen een factuurmaker.</p>
          <div className="mt-10 grid gap-12 border-t border-ink/15 md:grid-cols-2 md:gap-16">
            <div className="py-8">
              <h3 className="font-display text-[1.7rem] font-normal">Zonder account</h3>
              <Hairline items={WITHOUT} />
              <Link href="/create-invoice" className={`${btn.primary} mt-8`}>
                Maak gratis een factuur
                <ArrowIcon />
              </Link>
            </div>
            <div className="py-8">
              <h3 className="font-display text-[1.7rem] font-normal">Met een gratis account</h3>
              <Hairline items={WITH} />
              <Link href="/login" className={`${btn.secondary} mt-8`}>
                Maak een gratis account
              </Link>
            </div>
          </div>
        </section>

        <section className="border-t border-ink/15 py-16 sm:py-20">
          <DisplayHeading size="md" className="max-w-[16ch]">
            Als FactuurBaas gratis is, hoe verdienen jullie dan <em>geld</em>?
          </DisplayHeading>
          <div className="mt-5 max-w-2xl space-y-4 text-[15px] leading-relaxed text-ink-500 sm:text-base">
            <p>Een website en software onderhouden kost tijd en geld. Daar zijn we graag transparant over.</p>
            <p>FactuurBaas kan inkomsten ontvangen uit samenwerkingen met bedrijven die ondernemers helpen.</p>
            <p>Denk bijvoorbeeld aan:</p>
          </div>
          <ul className="mt-8 max-w-2xl border-t border-ink/15">
            <li className="border-b border-ink/15 py-6">
              <h3 className="font-display text-[1.35rem] font-normal">Boekhoudsoftware</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-500">
                Heb je uitgebreidere boekhoudfuncties of automatische online opslag nodig? Dan helpen we je bij het
                vinden van passende software.
              </p>
              <Link href="/boekhoudprogramma-vergelijken" className={`${linkClass} mt-3 inline-block`}>
                Vergelijk boekhoudprogramma&apos;s
              </Link>
            </li>
            <li className="border-b border-ink/15 py-6">
              <h3 className="font-display text-[1.35rem] font-normal">Boekhouders</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-500">
                Besteed je jouw boekhouding liever uit? Via FactuurBaas kun je vrijblijvend in contact komen met een
                boekhoudpartner.
              </p>
              <Link href="/boekhouder-vinden" className={`${linkClass} mt-3 inline-block`}>
                Vind een boekhouder
              </Link>
            </li>
            <li className="border-b border-ink/15 py-6">
              <h3 className="font-display text-[1.35rem] font-normal">Zakelijke dienstverlening</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-500">
                We bieden informatie en vergelijkingen over relevante zakelijke producten en diensten, zoals
                verzekeringen, zakelijke lease en internet.
              </p>
              <Link href="/blogs" className={`${linkClass} mt-3 inline-block`}>
                Ontdek onze gidsen
              </Link>
            </li>
          </ul>
          <div className="mt-6 max-w-2xl space-y-4 text-[15px] leading-relaxed text-ink-500">
            <p>
              Wanneer je via FactuurBaas klant wordt bij een partner of een aanvraag indient, kunnen wij daarvoor een
              vergoeding ontvangen.
            </p>
            <p>
              Deze samenwerkingen zijn optioneel. Je hoeft geen product of dienst bij een partner af te nemen om
              FactuurBaas gratis te gebruiken.
            </p>
          </div>
        </section>

        <section className="grid gap-8 border-t border-ink/15 py-16 sm:py-20 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
          <DisplayHeading size="md" className="max-w-[12ch]">
            Jij bent onze gebruiker. Niet ons <em>product</em>.
          </DisplayHeading>
          <div className="max-w-xl space-y-4 text-[15px] leading-relaxed text-ink-500 sm:text-base">
            <p>Wij verdienen niet door jouw facturen, klantgegevens of financiële administratie te verkopen.</p>
            <p>Sterker nog: we hebben ervoor gekozen om nieuwe administratieve gegevens niet centraal te bewaren.</p>
            <p>Met je eigen FactuurBaas-bestand bepaal je zelf waar je administratie staat.</p>
            <p className="font-display text-2xl font-normal tracking-[-0.02em] text-ink">
              Wij bieden de software. Jij houdt je gegevens.
            </p>
            <p>
              <Link href="/administratiebestand" className={linkClass}>
                Meer over jouw administratiebestand
              </Link>
            </p>
          </div>
        </section>

        <section className="border-t border-ink/15 py-16 sm:py-20">
          <DisplayHeading size="md" className="max-w-[14ch]">
            Gratis software. Jouw eigen <em>gegevens</em>.
          </DisplayHeading>
          <div className="mt-5 max-w-xl space-y-4 text-[15px] leading-relaxed text-ink-500 sm:text-base">
            <p>We combineren de eenvoud van online software met de vrijheid van een eigen administratiebestand.</p>
            <p>Je hoeft geen ingewikkeld programma te installeren en je betaalt geen opslagabonnement.</p>
            <p>Open je bestand. Werk je administratie bij. Sla het weer op.</p>
            <p>
              Door je administratie in eigen beheer te houden, beperken we de behoefte aan permanente centrale opslag
              van gevoelige gegevens.
            </p>
            <p>Dat past bij onze visie op eenvoudige, toegankelijke en privacyvriendelijke software.</p>
          </div>
          <Link href="/administratiebestand" className={`${btn.primary} mt-8`}>
            Ontdek hoe het werkt
            <ArrowIcon />
          </Link>
        </section>

        <section className="border-t border-ink/15 py-16 sm:py-20">
          <DisplayHeading size="md">Blijft FactuurBaas gratis?</DisplayHeading>
          <div className="mt-5 max-w-xl space-y-4 text-[15px] leading-relaxed text-ink-500 sm:text-base">
            <p>Ons uitgangspunt is dat iedere ondernemer gratis een professionele factuur moet kunnen maken en downloaden.</p>
            <p>
              We blijven FactuurBaas ontwikkelen. In de toekomst kunnen er aanvullende functies of diensten bijkomen
              waarvoor een vergoeding wordt gevraagd.
            </p>
            <p>
              Maar onze missie blijft hetzelfde: professioneel factureren toegankelijk maken, zonder verplicht
              abonnement voor de basis.
            </p>
          </div>
        </section>

        <section className="border-t border-ink/15 py-16 sm:py-20">
          <DisplayHeading size="md" className="max-w-[14ch]">
            Help ons FactuurBaas te laten <em>groeien</em>
          </DisplayHeading>
          <div className="mt-5 max-w-xl space-y-4 text-[15px] leading-relaxed text-ink-500 sm:text-base">
            <p>Je hoeft niets te betalen om ons te helpen.</p>
            <p>
              Ken je een zzp&apos;er, freelancer of andere ondernemer die nog zoekt naar een eenvoudige manier om
              facturen te maken?
            </p>
            <p>Vertel hem of haar over FactuurBaas.</p>
            <p>Hoe meer ondernemers ons weten te vinden, hoe meer waarde we kunnen blijven toevoegen.</p>
          </div>
          <div className="mt-8 max-w-xl">
            <ShareFactuurBaas />
            <p className="mt-4 text-sm text-ink-400">Gratis factureren. Samen ondernemen.</p>
          </div>
        </section>

        <section className="border-t border-ink/15 py-16 sm:py-20">
          <DisplayHeading size="md">Veelgestelde vragen</DisplayHeading>
          <FaqList items={FAQS} className="mt-8" />
        </section>
      </div>

      <ClosingCta
        title={
          <>
            Gratis factureren <em>begint hier</em>.
          </>
        }
        text="Geen abonnement nodig. Geen ingewikkeld boekhoudprogramma. Gewoon een professionele factuur, wanneer jij die nodig hebt."
        primary={{ href: '/create-invoice', label: 'Maak gratis een factuur' }}
        secondary={{ href: '/login', label: 'Maak een gratis account' }}
      />

      <section className="container mx-auto px-4 py-16 sm:px-6 sm:py-20">
        <DisplayHeading size="md" className="max-w-[16ch]">
          Samen ondernemers verder <em>helpen</em>
        </DisplayHeading>
        <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-ink-500 sm:text-base">
          Biedt jouw organisatie een product of dienst waarmee je Nederlandse ondernemers helpt?
        </p>
        <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-ink-500">We staan open voor relevante samenwerkingen.</p>
        <p className="mt-4 text-[15px] text-ink-500">
          Neem contact op via{' '}
          <a href="mailto:mail@factuurbaas.nl" className={linkClass}>
            mail@factuurbaas.nl
          </a>
          .
        </p>
        <a href="mailto:mail@factuurbaas.nl?subject=Samenwerking%20FactuurBaas" className={`${btn.primary} mt-8`}>
          Samenwerken
          <ArrowIcon />
        </a>
      </section>
    </div>
  );
}
