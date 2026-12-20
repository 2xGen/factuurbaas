import Link from 'next/link';
import { Suspense } from 'react';
import { Home } from 'lucide-react';
import MortgageLeadForm from '@/components/leads/MortgageLeadForm';
import MortgageFormLink from '@/components/leads/MortgageFormLink';
import { ArrowIcon, DisplayHeading, FaqList, PageHeader, TrustList, btn } from '@/components/site/editorial';

const title = 'Hypotheek ZZP 2027 | Hypotheekadvies voor Ondernemers';
const description =
  "Een hypotheek afsluiten als zzp'er of ondernemer? Ontdek jouw mogelijkheden, ook als starter. Vraag gratis en vrijblijvend hypotheekadvies aan via FactuurBaas.";
const canonical = 'https://factuurbaas.nl/hypotheek-zzp';

export const metadata = {
  title,
  description,
  alternates: { canonical },
  openGraph: {
    title,
    description,
    url: canonical,
    siteName: 'FactuurBaas',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
  },
};

const FAQS = [
  { q: "Kan ik als zzp'er een hypotheek krijgen?", a: "Ja. Ook zelfstandig ondernemers kunnen een hypotheek afsluiten. De geldverstrekker beoordeelt onder andere je ondernemersinkomen, financiële verplichtingen en de waarde van de woning." },
  { q: "Moet ik drie jaar zzp'er zijn voor een hypotheek?", a: 'Nee, niet altijd. Sommige geldverstrekkers bieden ook mogelijkheden voor ondernemers die korter dan drie jaar actief zijn. De voorwaarden verschillen per geldverstrekker.' },
  { q: 'Kan ik als startende ondernemer een huis kopen?', a: 'Dat kan onder voorwaarden mogelijk zijn. Je beschikbare bedrijfsgegevens, eerdere inkomenshistorie en persoonlijke financiële situatie kunnen relevant zijn voor de beoordeling.' },
  { q: "Hoeveel hypotheek kan ik krijgen als zzp'er?", a: 'Dit hangt onder andere af van je toetsinkomen, hypotheekrente, bestaande schulden en de waarde van de woning. Gebruik onze hypotheekcalculator voor een eerste indicatie of vraag persoonlijk hypotheekadvies aan.' },
  { q: 'Wordt mijn hypotheek berekend op basis van omzet of winst?', a: 'Je omzet is niet automatisch het inkomen waarmee je hypotheek wordt berekend. Bij een eenmanszaak wordt onder andere gekeken naar de winst uit onderneming en het inkomen dat de geldverstrekker accepteert.' },
  { q: "Wat is toetsinkomen voor een zzp-hypotheek?", a: 'Het toetsinkomen is het inkomen waarmee een geldverstrekker beoordeelt hoeveel je verantwoord kunt lenen. Bij ondernemers wordt dit vastgesteld aan de hand van financiële gegevens en toepasselijke voorwaarden.' },
  { q: 'Heb ik jaarcijfers nodig voor een hypotheek?', a: 'Geldverstrekkers vragen doorgaans financiële gegevens op om je ondernemersinkomen te beoordelen. Welke jaarcijfers en andere documenten nodig zijn, hangt af van jouw situatie.' },
  { q: 'Kan ik een hypotheek krijgen met een eenmanszaak?', a: 'Ja. Bij een eenmanszaak wordt onder andere gekeken naar de winst uit onderneming, de ontwikkeling van je inkomen en bestaande financiële verplichtingen.' },
  { q: 'Kan ik als DGA een hypotheek afsluiten?', a: 'Ja. Bij een DGA kunnen het salaris, de bedrijfsresultaten en de financiële positie van de BV een rol spelen.' },
  { q: 'Kan ik samen met mijn partner in loondienst een hypotheek aanvragen?', a: 'Ja. Bij een gezamenlijke hypotheekaanvraag kunnen beide inkomens worden meegenomen, mits deze voldoen aan de toepasselijke voorwaarden.' },
  { q: "Kan ik als zzp'er een hypotheek met NHG krijgen?", a: 'Ja, onder voorwaarden. Je moet voldoen aan de actuele NHG-voorwaarden en de eisen voor het vaststellen van je ondernemersinkomen.' },
  { q: 'Kan een zakelijke lening invloed hebben op mijn hypotheek?', a: 'Ja. Zakelijke financiële verplichtingen kunnen invloed hebben op de beoordeling van je onderneming en hypotheekmogelijkheden.' },
  { q: "Kan ik mijn hypotheek oversluiten als zzp'er?", a: 'Dat kan onder voorwaarden mogelijk zijn. De geldverstrekker beoordeelt je actuele inkomen, bestaande hypotheek en overige financiële omstandigheden.' },
  { q: 'Heb ik een boekhouder nodig voor mijn hypotheekaanvraag?', a: 'Niet in iedere situatie is een eigen boekhouder verplicht. Wel moet je de benodigde financiële gegevens kunnen aanleveren. Een boekhouder kan helpen bij het voorbereiden van betrouwbare en overzichtelijke cijfers.' },
  { q: 'Is hypotheekadvies aanvragen via FactuurBaas gratis?', a: 'Ja. Het indienen van een aanvraag via FactuurBaas is gratis en vrijblijvend. Eventuele kosten voor verdere advisering worden rechtstreeks met Haruna besproken.' },
  { q: 'Wat gebeurt er met mijn aanvraag?', a: 'Na jouw toestemming worden je contactgegevens doorgestuurd naar Haruna B.V. Haruna kan vervolgens contact met je opnemen om jouw hypotheekmogelijkheden te bespreken.' },
];

const RELATED = [
  ["Hypotheek berekenen als zzp'er", '/tools/hypotheek-berekenen-zzp'],
  ["Hypotheek voor startende zzp'ers", '/blogs/hypotheek-voor-startende-zzpers'],
  ["Hypotheek als zzp'er: hoe werkt het?", '/blogs/hypotheek-als-zzper-hoe-werkt-het'],
  ['Winst uit onderneming voor je hypotheek', '/blogs/winst-uit-onderneming-voor-hypotheek'],
  ["Hoeveel hypotheek kan ik krijgen als zzp'er?", '/tools/hypotheek-berekenen-zzp'],
  ["Hoelang moet je zzp'er zijn voor een hypotheek?", '/blogs/hypotheek-voor-startende-zzpers'],
  ['Hypotheek met een eenmanszaak', '/blogs/hypotheek-met-eenmanszaak'],
  ['Boekhouder vinden', '/boekhouder-vinden'],
  ['Gratis factuur maken', '/factuur-maken'],
];

const pageSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      name: title,
      description,
      url: canonical,
      inLanguage: 'nl-NL',
      isPartOf: { '@type': 'WebSite', name: 'FactuurBaas', url: 'https://factuurbaas.nl' },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://factuurbaas.nl/' },
        { '@type': 'ListItem', position: 2, name: 'Hypotheek ZZP', item: canonical },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: FAQS.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    },
  ],
};

function LeadForm() {
  return (
    <div>
      <Suspense fallback={<div className="min-h-[28rem] rounded-2xl border border-ink/[0.08] bg-white shadow-paper" />}>
        <MortgageLeadForm source="/hypotheek-zzp" id="hypotheek-formulier" />
      </Suspense>
      <p className="mt-3 text-[13px] leading-relaxed text-ink-500">
        Je aanvraag wordt doorgestuurd naar Haruna B.V., die contact met je kan opnemen over jouw hypotheekmogelijkheden.
      </p>
    </div>
  );
}

function Section({ children, className = '' }) {
  return (
    <section className={`border-t border-ink/[0.06] py-16 sm:py-20 ${className}`}>
      <div className="container mx-auto max-w-6xl px-4 sm:px-6">{children}</div>
    </section>
  );
}

function Prose({ children }) {
  return <div className="mt-4 max-w-3xl space-y-4 text-[17px] leading-relaxed text-ink-500">{children}</div>;
}

export default function HypotheekZzpPage() {
  return (
    <div className="min-h-screen bg-paper-50 text-ink">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }} />

      <PageHeader
        breadcrumbs={[
          { name: 'Home', href: '/' },
          { name: 'Hypotheek ZZP' },
        ]}
        eyebrow="Hypotheken"
        eyebrowIcon={Home}
        title="Hypotheek voor zzp'ers en ondernemers"
        size="lg"
        align="start"
        containerClassName="max-w-6xl"
        lead={
          <>
            <p>
              Wil je als zzp&apos;er een huis kopen, verhuizen of je bestaande hypotheek aanpassen? Als
              zelfstandig ondernemer werkt een hypotheekaanvraag anders dan wanneer je in loondienst bent.
            </p>
            <p className="mt-4">
              Via FactuurBaas vraag je eenvoudig en vrijblijvend hypotheekadvies aan bij onze
              samenwerkingspartner Haruna.
            </p>
          </>
        }
        aside={<LeadForm />}
      >
        <TrustList
          items={[
            'Gratis en vrijblijvend aanvragen',
            "Ook voor startende zzp'ers",
            "Voor eenmanszaken, VOF's en BV's",
            'Persoonlijk en onafhankelijk hypotheekadvies',
            'Online advies in heel Nederland',
          ]}
        />
      </PageHeader>

      <Section>
        <span className="block h-px w-10 bg-ember" aria-hidden />
        <DisplayHeading size="md" className="mb-4 mt-6 max-w-[22ch]">
          Hoe vraag je hypotheekadvies aan via FactuurBaas?
        </DisplayHeading>
        <p className="max-w-2xl text-lg leading-relaxed text-ink-500">
          Een hypotheek regelen als ondernemer hoeft niet ingewikkeld te zijn. Via FactuurBaas zet je
          eenvoudig de eerste stap.
        </p>
        <ol className="mt-10 grid gap-4 lg:grid-cols-3">
          {[
            ['1', 'Dien je aanvraag in', 'Laat je contactgegevens achter via het aanvraagformulier. Het indienen van een aanvraag is gratis en vrijblijvend.'],
            ['2', 'Bespreek jouw hypotheekmogelijkheden', 'Onze samenwerkingspartner Haruna neemt contact met je op om jouw situatie, ondernemersinkomen en hypotheekmogelijkheden te bespreken.'],
            ['3', 'Beslis zelf hoe je verdergaat', 'Bespreek de mogelijkheden, dienstverlening en advieskosten. Je bepaalt zelf of je gebruik wilt maken van het hypotheekadvies.'],
          ].map(([number, heading, text]) => (
            <li key={number} className="rounded-2xl border border-ink/[0.08] bg-white p-6 shadow-paper">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ember">Stap {number}</p>
              <h3 className="mt-3 font-display text-2xl font-normal leading-snug tracking-[-0.02em] text-ink">{heading}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-500">{text}</p>
            </li>
          ))}
        </ol>
        <MortgageFormLink placement="steps">Vraag vrijblijvend hypotheekadvies aan</MortgageFormLink>
      </Section>

      <Section>
        <DisplayHeading size="md" className="max-w-[18ch]">
          Een hypotheek voor iedere ondernemer
        </DisplayHeading>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-500">
          Of je nu net bent begonnen of al jarenlang ondernemer bent, jouw hypotheekmogelijkheden hangen
          af van je persoonlijke en zakelijke financiële situatie.
        </p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            ["Startende zzp'er", 'Korter dan drie jaar ondernemer', 'Ook als startende ondernemer kun je onder bepaalde voorwaarden in aanmerking komen voor een hypotheek.'],
            ["Ervaren zzp'er", 'Drie jaar of langer ondernemer', 'Je financiële historie kan helpen om jouw ondernemersinkomen en hypotheekmogelijkheden te onderbouwen.'],
            ['Hypotheek met een eenmanszaak', 'Zelfstandig ondernemer', 'Bij een eenmanszaak wordt onder andere gekeken naar de winst uit je onderneming en de ontwikkeling van je inkomen.'],
            ['Hypotheek met een BV', 'Directeur-grootaandeelhouder', 'Bij een BV kunnen je salaris, bedrijfsresultaten en financiële positie van de onderneming relevant zijn.'],
            ['Samen een huis kopen', 'Met of zonder partner in loondienst', 'Bij een gezamenlijke hypotheekaanvraag kunnen beide inkomens worden meegenomen, afhankelijk van de voorwaarden.'],
            ['Hypotheek aanpassen of oversluiten', 'Voor bestaande huiseigenaren', 'Wil je verhuizen, verbouwen of je bestaande hypotheek aanpassen? Laat je mogelijkheden beoordelen.'],
          ].map(([heading, label, text]) => (
            <article key={heading} className="flex h-full flex-col rounded-2xl border border-ink/[0.08] bg-white p-6 shadow-paper">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ember">{label}</p>
              <h3 className="mt-3 font-display text-2xl font-normal leading-snug tracking-[-0.02em] text-ink">{heading}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-500">{text}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section>
        <DisplayHeading size="md">Kun je als zzp&apos;er een hypotheek krijgen?</DisplayHeading>
        <Prose>
          <p>Ja, ook als zzp&apos;er of zelfstandig ondernemer kun je een hypotheek afsluiten.</p>
          <p>
            Waar een werknemer zijn inkomen doorgaans onderbouwt met loonstroken en een werkgeversverklaring,
            wordt bij ondernemers gekeken naar de financiële resultaten van de onderneming.
          </p>
          <p>
            Een geldverstrekker wil inzicht krijgen in de hoogte, stabiliteit en verwachte ontwikkeling van je inkomen.
          </p>
          <p>Bij de beoordeling kunnen onder andere de volgende zaken een rol spelen:</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>Hoelang je ondernemer bent.</li>
            <li>De winst uit je onderneming.</li>
            <li>De ontwikkeling van je omzet en bedrijfsresultaten.</li>
            <li>Je persoonlijke en zakelijke financiële verplichtingen.</li>
            <li>De continuïteit van je onderneming.</li>
            <li>Het eventuele inkomen van je partner.</li>
            <li>De waarde van de woning en beschikbare eigen middelen.</li>
          </ul>
          <p>
            De voorwaarden verschillen per geldverstrekker. Een persoonlijk hypotheekadvies kan helpen om
            inzicht te krijgen in jouw mogelijkheden.
          </p>
        </Prose>
      </Section>

      <Section>
        <DisplayHeading size="md">Hypotheek berekenen als zzp&apos;er</DisplayHeading>
        <Prose>
          <p>Hoeveel hypotheek kun je krijgen als zelfstandig ondernemer?</p>
          <p>
            Je maximale hypotheek wordt niet uitsluitend bepaald door je omzet of de bedragen die je
            maandelijks factureert. Het inkomen dat een geldverstrekker accepteert voor de hypotheekberekening
            speelt een belangrijke rol.
          </p>
          <p>Dit wordt ook wel het toetsinkomen genoemd.</p>
          <p>
            Met de hypotheekcalculator van FactuurBaas krijg je een eerste indicatie van jouw
            hypotheekmogelijkheden en maandlasten.
          </p>
        </Prose>
        <Link href="/tools/hypotheek-berekenen-zzp" className={`${btn.primary} mt-8`}>
          Bereken je hypotheek als zzp&apos;er
          <ArrowIcon />
        </Link>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-ink-500">
          De berekening is indicatief en houdt niet automatisch rekening met alle financieringsnormen en
          voorwaarden voor ondernemers.
        </p>
        <p className="mt-6 max-w-3xl text-[17px] leading-relaxed text-ink-500">
          Wil je weten hoeveel je daadwerkelijk kunt lenen?
        </p>
        <MortgageFormLink placement="calculator">Vraag vrijblijvend een persoonlijke hypotheekberekening aan</MortgageFormLink>
      </Section>

      <Section>
        <DisplayHeading size="md">Hypotheek voor startende zzp&apos;ers</DisplayHeading>
        <Prose>
          <p>
            Ben je net voor jezelf begonnen en wil je een woning kopen? Dan vraag je je misschien af of je
            eerst drie jaar ondernemer moet zijn voordat je een hypotheek kunt afsluiten.
          </p>
          <p>Dat is niet altijd nodig.</p>
          <p>
            Sommige geldverstrekkers bieden mogelijkheden voor ondernemers die korter dan drie jaar actief
            zijn. Daarbij kunnen aanvullende voorwaarden gelden.
          </p>
        </Prose>
        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {[
            ['Korter dan één jaar ondernemer', 'Wanneer je nog maar kort zelfstandig ondernemer bent, is het vaak lastiger om een bestendig ondernemersinkomen aan te tonen. Je eerdere werkervaring, financiële situatie en beschikbare bedrijfsgegevens kunnen relevant zijn voor de beoordeling.'],
            ['Eén tot drie jaar ondernemer', 'Ook zonder drie volledige boekjaren kan een hypotheek onder voorwaarden mogelijk zijn. Geldverstrekkers kunnen kijken naar beschikbare jaarcijfers, tussentijdse resultaten en je eerdere inkomenshistorie.'],
            ['Drie jaar of langer ondernemer', 'Wanneer je meerdere jaren ondernemer bent, zijn doorgaans meer financiële gegevens beschikbaar om je inkomen te beoordelen. Dit betekent niet automatisch dat je voor iedere hypotheek in aanmerking komt. Ook je actuele bedrijfsresultaten en financiële verplichtingen blijven belangrijk.'],
          ].map(([heading, text]) => (
            <article key={heading} className="rounded-2xl border border-ink/[0.08] bg-white p-6 shadow-paper">
              <h3 className="font-display text-2xl font-normal leading-snug tracking-[-0.02em] text-ink">{heading}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-500">{text}</p>
            </article>
          ))}
        </div>
        <p className="mt-6 text-[17px] leading-relaxed text-ink-500">
          Lees ook onze uitgebreide gids over een{' '}
          <Link href="/blogs/hypotheek-voor-startende-zzpers" className="text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ember">
            hypotheek voor startende zzp&apos;ers
          </Link>
          .
        </p>
        <MortgageFormLink placement="starter">Ontdek jouw mogelijkheden als startende ondernemer</MortgageFormLink>
      </Section>

      <Section>
        <DisplayHeading size="md">Hoe wordt je ondernemersinkomen berekend voor een hypotheek?</DisplayHeading>
        <Prose>
          <p>Als zzp&apos;er heb je vaak een wisselend inkomen. De ene maand factureer je meer dan de andere maand.</p>
          <p>
            Voor een hypotheek wordt daarom gekeken naar het inkomen dat volgens de geldverstrekker voldoende
            bestendig is.
          </p>
          <h3 className="font-display text-2xl font-normal text-ink">Omzet is niet hetzelfde als inkomen</h3>
          <p>
            Je omzet bestaat uit de inkomsten die je onderneming genereert, exclusief btw. Daar gaan zakelijke
            kosten vanaf voordat je tot de winst uit onderneming komt.
          </p>
          <p>Onderstaand voorbeeld laat het verschil zien.</p>
        </Prose>
        <div className="mt-6 max-w-xl overflow-x-auto rounded-2xl border border-ink/[0.08] bg-white">
          <table className="w-full text-left text-[15px]">
            <thead className="border-b border-ink/10 text-ink">
              <tr>
                <th className="px-4 py-3 font-medium">Onderdeel</th>
                <th className="px-4 py-3 text-right font-medium">Bedrag per jaar</th>
              </tr>
            </thead>
            <tbody className="text-ink-500">
              <tr className="border-b border-ink/10"><td className="px-4 py-3">Omzet exclusief btw</td><td className="px-4 py-3 text-right tabular-nums">€90.000</td></tr>
              <tr className="border-b border-ink/10"><td className="px-4 py-3">Zakelijke kosten</td><td className="px-4 py-3 text-right tabular-nums">€25.000</td></tr>
              <tr><td className="px-4 py-3">Winst uit onderneming vóór inkomstenbelasting</td><td className="px-4 py-3 text-right tabular-nums">€65.000</td></tr>
            </tbody>
          </table>
        </div>
        <Prose>
          <p>In dit vereenvoudigde voorbeeld bedraagt de winst uit onderneming €65.000.</p>
          <p>Dat betekent niet automatisch dat een geldverstrekker €65.000 als toetsinkomen accepteert.</p>
          <h3 className="font-display text-2xl font-normal text-ink">Voorbeeld: wisselende jaarwinsten</h3>
        </Prose>
        <div className="mt-6 max-w-xl overflow-x-auto rounded-2xl border border-ink/[0.08] bg-white">
          <table className="w-full text-left text-[15px]">
            <thead className="border-b border-ink/10 text-ink">
              <tr>
                <th className="px-4 py-3 font-medium">Boekjaar</th>
                <th className="px-4 py-3 text-right font-medium">Winst uit onderneming</th>
              </tr>
            </thead>
            <tbody className="text-ink-500">
              <tr className="border-b border-ink/10"><td className="px-4 py-3">2024</td><td className="px-4 py-3 text-right tabular-nums">€45.000</td></tr>
              <tr className="border-b border-ink/10"><td className="px-4 py-3">2025</td><td className="px-4 py-3 text-right tabular-nums">€55.000</td></tr>
              <tr className="border-b border-ink/10"><td className="px-4 py-3">2026</td><td className="px-4 py-3 text-right tabular-nums">€65.000</td></tr>
              <tr><td className="px-4 py-3">Gemiddelde winst</td><td className="px-4 py-3 text-right tabular-nums">€55.000</td></tr>
            </tbody>
          </table>
        </div>
        <Prose>
          <p>De gemiddelde winst over deze drie jaren bedraagt €55.000.</p>
          <p>
            Een geldverstrekker kan daarnaast kijken naar het meest recente boekjaar, tussentijdse cijfers,
            bijzondere omstandigheden en de verwachte ontwikkeling van je onderneming.
          </p>
          <p>De exacte berekening verschilt per geldverstrekker en toepasselijke voorwaarden.</p>
          <p>
            Lees meer over{' '}
            <Link href="/blogs/winst-uit-onderneming-voor-hypotheek" className="text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ember">
              winst uit onderneming en het berekenen van je toetsinkomen
            </Link>
            .
          </p>
        </Prose>
        <MortgageFormLink placement="income">Laat jouw ondernemersinkomen beoordelen</MortgageFormLink>
      </Section>

      <Section>
        <DisplayHeading size="md">Hypotheek met een eenmanszaak, VOF of BV</DisplayHeading>
        <Prose>
          <p>Je rechtsvorm kan invloed hebben op de manier waarop je inkomen wordt beoordeeld.</p>
        </Prose>
        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {[
            ['Hypotheek met een eenmanszaak', 'Bij een eenmanszaak wordt doorgaans gekeken naar de winst uit onderneming en de financiële resultaten over de beschikbare boekjaren. Een overzichtelijke administratie kan helpen om jouw financiële situatie inzichtelijk te maken.'],
            ['Hypotheek als vennoot in een VOF', 'Bij een vennootschap onder firma kan onder andere worden gekeken naar jouw aandeel in de winst, de financiële resultaten van de onderneming en bestaande verplichtingen.'],
            ['Hypotheek als DGA met een BV', 'Als directeur-grootaandeelhouder kunnen naast je salaris ook de financiële positie en resultaten van je BV relevant zijn. De manier waarop inkomen uit een BV wordt beoordeeld, hangt af van de geldverstrekker en jouw situatie.'],
          ].map(([heading, text]) => (
            <article key={heading} className="rounded-2xl border border-ink/[0.08] bg-white p-6 shadow-paper">
              <h3 className="font-display text-2xl font-normal leading-snug tracking-[-0.02em] text-ink">{heading}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-500">{text}</p>
            </article>
          ))}
        </div>
        <MortgageFormLink placement="structure">Bespreek jouw hypotheekmogelijkheden</MortgageFormLink>
      </Section>

      <Section>
        <DisplayHeading size="md">Welke documenten heb je nodig voor een hypotheek als zzp&apos;er?</DisplayHeading>
        <Prose>
          <p>Een goede voorbereiding kan helpen om je hypotheekaanvraag overzichtelijker te maken.</p>
          <p>Afhankelijk van je onderneming en de geldverstrekker kunnen de volgende documenten nodig zijn.</p>
        </Prose>
        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {[
            ['Zakelijke documenten', ['Jaarcijfers van de beschikbare boekjaren.', 'Aangiften inkomstenbelasting of vennootschapsbelasting.', 'Tussentijdse financiële cijfers.', 'Uittreksel van de Kamer van Koophandel.', 'Informatie over zakelijke leningen en andere verplichtingen.', 'Eventueel een inkomensverklaring voor ondernemers.']],
            ['Persoonlijke documenten', ['Geldig identiteitsbewijs.', 'Informatie over spaargeld en eigen middelen.', 'Overzicht van persoonlijke leningen en schulden.', 'Informatie over een eventuele bestaande hypotheek.', 'Inkomensgegevens van je partner, indien van toepassing.']],
            ['Documenten over de woning', ['Koopovereenkomst, indien beschikbaar.', 'Taxatierapport, indien vereist.', 'Informatie over eventuele verbouwingsplannen.']],
          ].map(([heading, items]) => (
            <article key={heading} className="rounded-2xl border border-ink/[0.08] bg-white p-6 shadow-paper">
              <h3 className="font-display text-2xl font-normal leading-snug tracking-[-0.02em] text-ink">{heading}</h3>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-[15px] leading-relaxed text-ink-500">
                {items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </article>
          ))}
        </div>
        <Prose>
          <p>Je hoeft deze documenten nog niet aan te leveren wanneer je via FactuurBaas een eerste aanvraag indient.</p>
          <p>Haruna bespreekt rechtstreeks met jou welke documenten voor jouw situatie nodig zijn.</p>
        </Prose>
      </Section>

      <Section>
        <DisplayHeading size="md">Waarom een goede administratie belangrijk is voor je hypotheek</DisplayHeading>
        <Prose>
          <p>
            Als ondernemer is je administratie niet alleen belangrijk voor de Belastingdienst. Je financiële
            cijfers kunnen ook een belangrijke rol spelen bij het aanvragen van een hypotheek.
          </p>
          <p>Een overzichtelijke administratie helpt je inzicht te krijgen in:</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>Je omzet en zakelijke kosten.</li>
            <li>De winst uit je onderneming.</li>
            <li>Openstaande facturen.</li>
            <li>Zakelijke financiële verplichtingen.</li>
            <li>De ontwikkeling van je onderneming.</li>
          </ul>
          <p>Met FactuurBaas kun je gratis facturen maken en je facturatie overzichtelijk houden.</p>
          <p>
            Heb je hulp nodig bij je jaarcijfers, belastingaangiften of volledige boekhouding? Via FactuurBaas
            kun je ook vrijblijvend een boekhouder vinden.
          </p>
        </Prose>
        <Link href="/boekhouder-vinden" className={`${btn.primary} mt-8`}>
          Vind een boekhouder voor jouw onderneming
          <ArrowIcon />
        </Link>
      </Section>

      <Section>
        <DisplayHeading size="md">Hypotheek met NHG als zzp&apos;er</DisplayHeading>
        <Prose>
          <p>
            Ook als zelfstandig ondernemer kun je onder voorwaarden een hypotheek met Nationale Hypotheek
            Garantie (NHG) afsluiten.
          </p>
          <p>
            Bij een NHG-hypotheek gelden specifieke voorwaarden voor onder andere de woning, financiering en
            beoordeling van het inkomen.
          </p>
          <p>Voor ondernemers kan een inkomensverklaring nodig zijn om het toetsinkomen vast te stellen.</p>
          <p>Of je in aanmerking komt voor NHG hangt af van je persoonlijke situatie en de actuele voorwaarden.</p>
          <p>
            Meer informatie over de voorwaarden vind je op{' '}
            <a href="https://www.nhg.nl/" className="text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ember" rel="noopener noreferrer">
              NHG.nl
            </a>
            .
          </p>
        </Prose>
        <MortgageFormLink placement="nhg">Bespreek jouw NHG-mogelijkheden</MortgageFormLink>
      </Section>

      <Section>
        <DisplayHeading size="md">Samen een hypotheek aanvragen als zzp&apos;er</DisplayHeading>
        <Prose>
          <p>Ben je ondernemer en wil je samen met je partner een huis kopen?</p>
          <p>
            Bij een gezamenlijke hypotheekaanvraag kunnen beide inkomens worden meegenomen, voor zover deze
            voldoen aan de voorwaarden van de geldverstrekker.
          </p>
          <p>Dit kan bijvoorbeeld wanneer:</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>Jullie allebei zelfstandig ondernemer zijn.</li>
            <li>Jij zzp&apos;er bent en je partner in loondienst is.</li>
            <li>Jij een BV hebt en je partner een eigen onderneming heeft.</li>
            <li>Een van jullie een combinatie van loondienst en ondernemerschap heeft.</li>
          </ul>
          <p>
            Naast jullie inkomen spelen ook bestaande schulden, eigen middelen en de waarde van de woning een rol.
          </p>
        </Prose>
        <MortgageFormLink placement="joint">Vraag een gezamenlijke hypotheekberekening aan</MortgageFormLink>
      </Section>

      <Section>
        <DisplayHeading size="md">Wat kost hypotheekadvies voor een zzp&apos;er?</DisplayHeading>
        <Prose>
          <p>
            De kosten van hypotheekadvies hangen af van de dienstverlening, de complexiteit van je financiële
            situatie en de werkzaamheden die nodig zijn.
          </p>
          <p>
            Bij ondernemers kan de beoordeling van het inkomen meer voorbereiding vragen dan bij een standaard
            hypotheekaanvraag in loondienst.
          </p>
          <p>Via FactuurBaas kun je gratis en vrijblijvend een aanvraag indienen.</p>
          <p>
            Haruna bespreekt vervolgens met jou welke dienstverlening mogelijk is en welke advieskosten daarbij horen.
          </p>
          <p>Je bepaalt zelf of je gebruik wilt maken van de aangeboden dienstverlening.</p>
        </Prose>
      </Section>

      <Section>
        <DisplayHeading size="md">Persoonlijk hypotheekadvies via Haruna</DisplayHeading>
        <Prose>
          <p>FactuurBaas werkt voor hypotheekaanvragen samen met Haruna B.V.</p>
          <p>
            Haruna biedt persoonlijk en onafhankelijk financieel advies over hypotheken, pensioen,
            financieringen en verzekeringen.
          </p>
        </Prose>
        <article className="mt-8 max-w-2xl rounded-2xl border border-ink/[0.08] bg-white p-6 shadow-paper">
          <h3 className="font-display text-2xl font-normal tracking-[-0.02em] text-ink">Harm Jan Schouwstra</h3>
          <p className="mt-1 text-sm text-ink-500">Financieel adviseur bij Haruna</p>
          <p className="mt-4 text-[15px] leading-relaxed text-ink-500">
            Met meer dan 30 jaar ervaring in financiële dienstverlening helpt Harm Jan particulieren en
            ondernemers bij hun financiële vraagstukken.
          </p>
          <p className="mt-3 text-[15px] leading-relaxed text-ink-500">
            Het hypotheekadvies vindt online plaats via videobellen, voor klanten in heel Nederland.
          </p>
          <ul className="mt-4 list-disc space-y-1 pl-5 text-[15px] leading-relaxed text-ink-500">
            <li>Persoonlijk financieel advies.</li>
            <li>Aandacht voor jouw situatie als ondernemer.</li>
            <li>Inzicht in hypotheekmogelijkheden.</li>
            <li>Online gesprekken.</li>
            <li>Duidelijkheid over dienstverlening en advieskosten.</li>
          </ul>
        </article>
        <MortgageFormLink placement="partner">Vraag vrijblijvend hypotheekadvies aan</MortgageFormLink>
        <p className="mt-4 text-[15px] text-ink-500">
          Meer weten over onze samenwerkingspartner? Bekijk{' '}
          <a href="https://www.haruna.nl/" className="text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ember" rel="noopener noreferrer">
            Haruna.nl
          </a>
          .
        </p>
      </Section>

      <Section>
        <DisplayHeading size="md">Veelgestelde vragen over hypotheken voor zzp&apos;ers</DisplayHeading>
        <div className="mt-8">
          <FaqList items={FAQS.map(({ q, a }) => ({ question: q, answer: a }))} />
        </div>
      </Section>

      <Section>
        <DisplayHeading size="md">Ontdek jouw hypotheekmogelijkheden als ondernemer</DisplayHeading>
        <Prose>
          <p>
            Of je nu net bent begonnen als zzp&apos;er, al jarenlang ondernemer bent of samen met je partner
            een woning wilt kopen: via FactuurBaas zet je eenvoudig de eerste stap.
          </p>
          <p>Gratis aanvragen. Persoonlijk advies. Geen verplichtingen.</p>
        </Prose>
        <MortgageFormLink placement="final">Vraag vrijblijvend hypotheekadvies aan</MortgageFormLink>
        <p className="mt-6 max-w-3xl text-sm leading-relaxed text-ink-500">
          FactuurBaas werkt voor deze aanvragen samen met Haruna B.V. Je contactgegevens worden na jouw
          toestemming doorgestuurd voor opvolging van je aanvraag. FactuurBaas kan hiervoor een vergoeding
          ontvangen. FactuurBaas verstrekt zelf geen persoonlijk hypotheekadvies en bemiddelt niet bij het
          afsluiten van een hypotheek. De informatie op deze pagina is algemeen en vormt geen persoonlijk
          financieel advies.{' '}
          <Link href="/privacybeleid" className="underline decoration-ink/25 underline-offset-4 hover:decoration-ember">
            Privacybeleid
          </Link>
        </p>
      </Section>

      <Section>
        <DisplayHeading size="md">Gerelateerde pagina&apos;s</DisplayHeading>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {RELATED.map(([label, href]) => (
            <li key={href}>
              <Link href={href} className="text-[15px] text-ink underline decoration-ink/20 underline-offset-4 hover:decoration-ember">
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </div>
  );
}
