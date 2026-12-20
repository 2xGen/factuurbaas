import Link from 'next/link';
import MortgageLeadCTA from '@/components/leads/MortgageLeadCTA';
import { FaqList } from '@/components/site/editorial';

const linkClass = 'text-warm-orange hover:underline';
const SOURCE = '/blogs/winst-uit-onderneming-voor-hypotheek';
const CALCULATOR_HREF = '/tools/hypotheek-berekenen-zzp';

export const winstUitOndernemingHypotheekFaqs = [
  {
    question: 'Kijkt een hypotheekverstrekker naar omzet of winst?',
    answer:
      'Bij een eenmanszaak vormt de fiscale winst een belangrijke basis voor de inkomensbeoordeling. Omzet wordt niet rechtstreeks als hypotheekinkomen gebruikt.',
  },
  {
    question: "Telt bruto of netto winst mee voor een hypotheek als zzp'er?",
    answer:
      'Bij een IB-ondernemer wordt onder meer gekeken naar de fiscale winst vóór persoonlijke inkomstenbelasting. Het uiteindelijke toetsinkomen wordt vastgesteld volgens de toepasselijke beoordelingsvoorwaarden.',
  },
  {
    question: 'Is mijn fiscale winst hetzelfde als mijn toetsinkomen?',
    answer:
      'Nee, niet automatisch. Financiële historie, actuele resultaten en eventuele correcties kunnen invloed hebben op het toetsinkomen.',
  },
  {
    question: 'Wordt mijn gemiddelde winst over drie jaar gebruikt?',
    answer:
      'Meerdere jaren kunnen onderdeel zijn van de inkomensbeoordeling. Het rekenkundige gemiddelde is niet automatisch het definitieve toetsinkomen.',
  },
  {
    question: 'Kan ik met €50.000 winst een hypotheek krijgen?',
    answer:
      'Dat kan onder voorwaarden. Hoeveel je kunt lenen hangt af van je geaccepteerde toetsinkomen en overige financiële omstandigheden.',
  },
  {
    question: 'Telt de winst van het lopende boekjaar mee?',
    answer:
      'Actuele financiële resultaten kunnen relevant zijn voor de beoordeling van je ondernemersinkomen.',
  },
  {
    question: 'Is hypotheekadvies aanvragen via FactuurBaas gratis?',
    answer:
      'Ja. Je kunt gratis en vrijblijvend een aanvraag indienen. Eventuele advieskosten worden rechtstreeks met Haruna besproken.',
  },
];

const LEGAL_FORMS = [
  {
    title: 'Eenmanszaak',
    body: 'De fiscale winst uit onderneming vormt een belangrijke basis voor de inkomensbeoordeling.',
  },
  {
    title: 'VOF',
    body: 'Niet alleen de totale winst van de VOF is relevant, maar ook het winstaandeel dat aan jou als ondernemer toekomt.',
  },
  {
    title: 'BV',
    body: 'Bij een directeur-grootaandeelhouder kunnen salaris, bedrijfsresultaten en andere financiële gegevens relevant zijn. De beoordeling werkt anders dan bij een eenmanszaak.',
  },
];

function ResponsiveTable({ headers, rows, numericFrom = null }) {
  return (
    <div className="not-prose my-8 overflow-x-auto rounded-2xl border border-ink/10 bg-white">
      <table className="w-full min-w-[28rem] text-left text-[15px]">
        <thead className="border-b border-ink/10 text-ink">
          <tr>
            {headers.map((header, index) => (
              <th
                key={`${header}-${index}`}
                className={`px-4 py-3 font-medium ${numericFrom !== null && index >= numericFrom ? 'text-right' : ''}`}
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
                  key={`${cell}-${index}`}
                  className={`px-4 py-3 ${numericFrom !== null && index >= numericFrom ? 'text-right tabular-nums' : ''}`}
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

export const winstUitOndernemingHypotheekContent = (
  <>
    <h2>Hypotheek als zzp&apos;er: kijkt de bank naar omzet of winst?</h2>
    <p>
      Bij een eenmanszaak vormt de fiscale winst uit onderneming een belangrijke basis voor de
      inkomensbeoordeling. Je omzet alleen zegt onvoldoende over hoeveel je kunt lenen.
    </p>

    <h3>Voorbeeld: omzet tegenover winst</h3>
    <ResponsiveTable
      headers={['', 'Ondernemer A', 'Ondernemer B']}
      numericFrom={1}
      rows={[
        ['Omzet', '€150.000', '€80.000'],
        ['Zakelijke kosten', '€100.000', '€20.000'],
        ['Winst', '€50.000', '€60.000'],
      ]}
    />
    <p>Ondernemer B heeft ondanks een lagere omzet een hogere winst.</p>
    <p>
      Dat betekent niet automatisch dat ondernemer B meer hypotheek kan krijgen. Ook andere
      financiële omstandigheden en acceptatievoorwaarden spelen een rol.
    </p>

    <h2>Welke fiscale winst telt mee voor je hypotheek?</h2>
    <p>Bij een hypotheekaanvraag is het belangrijk om onderscheid te maken tussen vier bedragen.</p>
    <ResponsiveTable
      headers={['Begrip', 'Betekenis']}
      rows={[
        ['Omzet', 'Opbrengsten van je onderneming'],
        ['Winst', 'Opbrengsten minus zakelijke kosten'],
        ['Fiscale winst', 'Winst vastgesteld volgens fiscale regels'],
        ['Toetsinkomen', 'Inkomen dat wordt geaccepteerd voor je hypotheekberekening'],
      ]}
    />
    <p>
      Bij een IB-ondernemer vormt de fiscale winst een belangrijke basis voor het vaststellen van
      het toetsinkomen.
    </p>
    <p>
      Het uiteindelijke toetsinkomen kan afwijken van de winst in je belastingaangifte,
      bijvoorbeeld door correcties en de beoordeling van je financiële historie.
    </p>
    <p>
      Lees ook:{' '}
      <Link href="/blogs/welk-inkomen-telt-voor-hypotheek-als-zzper" className={linkClass}>
        Welk inkomen telt voor een hypotheek als zzp&apos;er?
      </Link>
    </p>

    <h2>Hoe wordt je toetsinkomen als zzp&apos;er berekend?</h2>
    <p>Bij de beoordeling van je ondernemersinkomen wordt vaak naar meerdere boekjaren gekeken.</p>

    <h3>Rekenvoorbeeld: gemiddelde winst over drie jaar</h3>
    <ResponsiveTable
      headers={['Boekjaar', 'Winst uit onderneming']}
      numericFrom={1}
      rows={[
        ['2024', '€40.000'],
        ['2025', '€50.000'],
        ['2026', '€60.000'],
        ['Gemiddelde winst', '€50.000'],
      ]}
    />
    <p>De gemiddelde jaarwinst bedraagt €50.000.</p>
    <p>
      Dit is een mogelijk uitgangspunt voor de inkomensbeoordeling, maar niet automatisch het
      definitieve toetsinkomen.
    </p>
    <p>
      Ook de ontwikkeling van je onderneming, actuele resultaten en eventuele correcties kunnen
      invloed hebben op de uitkomst.
    </p>
    <MortgageLeadCTA
      variant="article-inline"
      placement="toetsinkomen"
      sourcePage={SOURCE}
      title="Welk toetsinkomen geldt voor jouw onderneming?"
      body="Laat je ondernemersinkomen beoordelen en ontdek welke hypotheekmogelijkheden bij jouw situatie passen."
      label="Vraag een persoonlijke hypotheekberekening aan"
      supporting="Gratis en vrijblijvend aanvragen via FactuurBaas."
    />

    <h2>Wat als je winst stijgt of daalt?</h2>
    <p>Een wisselend inkomen sluit een hypotheek niet automatisch uit.</p>
    <ResponsiveTable
      headers={['Ontwikkeling', 'Inkomensbeoordeling']}
      rows={[
        ['Stijgende winst', 'Recente groei kan relevant zijn'],
        ['Stabiele winst', 'Financiële historie geeft inzicht in de bestendigheid'],
        ['Dalende winst', 'Een lager actueel inkomen kan invloed hebben op het toetsinkomen'],
      ]}
    />
    <p>Ook de winst van het lopende boekjaar kan worden meegenomen in de beoordeling.</p>
    <p>
      Lees meer over een{' '}
      <Link href="/blogs/welk-inkomen-telt-voor-hypotheek-als-zzper" className={linkClass}>
        hypotheek met wisselend inkomen als zzp&apos;er
      </Link>
      .
    </p>

    <h2>Hoeveel hypotheek kun je krijgen met €50.000 winst?</h2>
    <p>Met alleen je jaarwinst kun je niet bepalen hoeveel hypotheek je kunt krijgen.</p>
    <p>
      Als €50.000 wordt geaccepteerd als toetsinkomen, spelen vervolgens onder andere de volgende
      factoren een rol:
    </p>
    <ul>
      <li>Hypotheekrente.</li>
      <li>Financiële verplichtingen en schulden.</li>
      <li>Eventueel partnerinkomen.</li>
      <li>Woningwaarde.</li>
      <li>Geldende financieringsnormen.</li>
    </ul>
    <p>Met onze gratis hypotheekcalculator krijg je een eerste indicatie op basis van je inkomen.</p>
    <p>
      <Link href={CALCULATOR_HREF} className={linkClass}>
        Bereken je maximale hypotheek als zzp&apos;er
      </Link>
    </p>
    <p>De berekening is indicatief en stelt niet je definitieve toetsinkomen vast.</p>

    <h2>Winst uit een eenmanszaak, VOF of BV</h2>
    <p>Je rechtsvorm heeft invloed op de manier waarop je ondernemersinkomen wordt beoordeeld.</p>
    <div className="not-prose my-8 grid gap-4 md:grid-cols-3">
      {LEGAL_FORMS.map((item) => (
        <div
          key={item.title}
          className="flex h-full min-h-[11.5rem] flex-col rounded-2xl border border-ink/[0.08] bg-white p-5 shadow-paper"
        >
          <h3 className="font-display text-xl leading-snug text-ink">{item.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-ink-500">{item.body}</p>
        </div>
      ))}
    </div>
    <MortgageLeadCTA
      variant="article-inline"
      placement="rechtsvorm"
      sourcePage={SOURCE}
      title="Ontdek jouw hypotheekmogelijkheden als ondernemer"
      body="Laat je ondernemersinkomen beoordelen en ontdek welke hypotheekmogelijkheden bij jouw situatie passen."
      label="Ontdek jouw hypotheekmogelijkheden als ondernemer"
      supporting="Gratis en vrijblijvend aanvragen via FactuurBaas."
    />

    <h2>Hypotheek zonder drie jaar winstcijfers</h2>
    <p>
      Je hoeft niet altijd drie volledige boekjaren ondernemer te zijn om een hypotheek te kunnen
      krijgen.
    </p>
    <p>
      Voor de NHG-Inkomensverklaring Ondernemer geldt minimaal twaalf maanden ondernemerschap. Bij
      een kortere historie dan drie jaar wordt de beschikbare financiële periode beoordeeld.
    </p>
    <p>
      Lees meer over een{' '}
      <Link href="/blogs/hypotheek-voor-startende-zzpers" className={linkClass}>
        hypotheek voor startende zzp&apos;ers
      </Link>{' '}
      en een{' '}
      <Link href="/blogs/hypotheek-voor-startende-zzpers" className={linkClass}>
        hypotheek zonder drie jaar cijfers
      </Link>
      .
    </p>

    <h2>Veelgestelde vragen over winst en hypotheek</h2>
    <FaqList className="not-prose mt-6" items={winstUitOndernemingHypotheekFaqs} />

    <h2>Van ondernemerswinst naar jouw eigen woning</h2>
    <p>
      Wil je weten hoeveel hypotheek je kunt krijgen met de winst uit jouw onderneming?
    </p>
    <p>
      Via FactuurBaas vraag je vrijblijvend hypotheekadvies aan bij onze samenwerkingspartner
      Haruna.
    </p>
    <ul>
      <li>Inzicht in jouw persoonlijke hypotheekmogelijkheden.</li>
      <li>Ook voor starters en wisselende inkomsten.</li>
      <li>Onafhankelijk hypotheekadvies.</li>
      <li>Online gesprekken in heel Nederland.</li>
    </ul>
    <MortgageLeadCTA
      variant="article-inline"
      placement="closing"
      sourcePage={SOURCE}
      title="Van ondernemerswinst naar jouw eigen woning"
      body="Via FactuurBaas vraag je vrijblijvend hypotheekadvies aan bij onze samenwerkingspartner Haruna."
      label="Vraag vrijblijvend hypotheekadvies aan"
      supporting="Gratis aanvragen · Geen verplichtingen"
    />
    <p>
      FactuurBaas werkt voor hypotheekaanvragen samen met Haruna B.V. Je gegevens worden na jouw
      toestemming doorgestuurd voor opvolging van je aanvraag. FactuurBaas kan hiervoor een
      vergoeding ontvangen. FactuurBaas verstrekt zelf geen persoonlijk hypotheekadvies.
    </p>

    <h2>Meer over hypotheken voor ondernemers</h2>
    <ul>
      <li>
        <Link href="/blogs/welk-inkomen-telt-voor-hypotheek-als-zzper" className={linkClass}>
          Welk inkomen telt voor een hypotheek als zzp&apos;er?
        </Link>
      </li>
      <li>
        <Link href="/tools/hypotheek-berekenen-zzp" className={linkClass}>
          Hypotheek berekenen als zzp&apos;er
        </Link>
        .
      </li>
      <li>
        <Link href="/tools/hypotheek-berekenen-zzp" className={linkClass}>
          Hoeveel hypotheek kan ik krijgen als zzp&apos;er?
        </Link>
      </li>
      <li>
        <Link href="/blogs/welk-inkomen-telt-voor-hypotheek-als-zzper" className={linkClass}>
          Hypotheek met wisselend inkomen als zzp&apos;er
        </Link>
        .
      </li>
      <li>
        <Link href="/blogs/hypotheek-met-eenmanszaak" className={linkClass}>
          Hypotheek met een eenmanszaak
        </Link>
        .
      </li>
      <li>
        <Link href="/blogs/hypotheek-voor-startende-zzpers" className={linkClass}>
          Hypotheek voor startende zzp&apos;ers
        </Link>
        .
      </li>
      <li>
        <Link href="/blogs/hypotheek-als-zzper" className={linkClass}>
          Hypotheek als zzp&apos;er: alle onderwerpen
        </Link>
        .
      </li>
    </ul>

    <h2>Bronnen</h2>
    <ul>
      <li>
        <a href="https://www.nhg.nl/" className={linkClass} rel="noopener noreferrer">
          Nationale Hypotheek Garantie
        </a>
      </li>
      <li>
        <a href="https://www.rijksoverheid.nl/onderwerpen/huis-kopen" className={linkClass} rel="noopener noreferrer">
          Rijksoverheid – Huis kopen
        </a>
      </li>
    </ul>
  </>
);
