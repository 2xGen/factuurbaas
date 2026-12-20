import Link from 'next/link';
import MortgageLeadCTA from '@/components/leads/MortgageLeadCTA';
import { FaqList } from '@/components/site/editorial';

const linkClass = 'text-warm-orange hover:underline';
const SOURCE = '/blogs/welk-inkomen-telt-voor-hypotheek-als-zzper';
const CALCULATOR_HREF = '/tools/hypotheek-berekenen-zzp';

export const welkInkomenTeltHypotheekFaqs = [
  {
    question: 'Is mijn toetsinkomen hetzelfde als mijn fiscale winst?',
    answer:
      'Nee. Je fiscale winst vormt een belangrijke basis, maar het toetsinkomen kan door correcties en de beoordeling van meerdere jaren afwijken.',
  },
  {
    question: 'Wordt mijn gemiddelde inkomen over drie jaar gebruikt?',
    answer:
      'Meerdere boekjaren kunnen worden meegenomen. Ook het laatste boekjaar en actuele financiële resultaten zijn relevant.',
  },
  {
    question: 'Telt het inkomen van mijn partner mee?',
    answer:
      'Ja, wanneer je samen een hypotheek aanvraagt en het inkomen van je partner voldoet aan de toepasselijke voorwaarden.',
  },
  {
    question: 'Kan ik mijn toetsinkomen zelf berekenen?',
    answer:
      'Je kunt een eerste schatting maken. Het definitieve toetsinkomen wordt vastgesteld volgens de toepasselijke inkomens- en acceptatievoorwaarden.',
  },
  {
    question: 'Telt mijn inkomen uit loondienst naast mijn onderneming mee?',
    answer:
      'Dat kan. Beide inkomstenbronnen kunnen worden beoordeeld bij je hypotheekaanvraag.',
  },
  {
    question: 'Is hypotheekadvies aanvragen via FactuurBaas gratis?',
    answer:
      'Ja. Een aanvraag is gratis en vrijblijvend. Eventuele advieskosten worden rechtstreeks met Haruna besproken.',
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

function IncomeTrendChart() {
  const years = ['2024', '2025', '2026'];
  const rising = [40000, 50000, 60000];
  const falling = [60000, 50000, 40000];
  const width = 320;
  const height = 148;
  const padX = 28;
  const padY = 18;
  const min = 35000;
  const max = 65000;

  function point(value, index) {
    const x = padX + (index * (width - padX * 2)) / (years.length - 1);
    const y = padY + ((max - value) / (max - min)) * (height - padY * 2);
    return `${x},${y}`;
  }

  return (
    <figure className="not-prose my-6 rounded-2xl border border-ink/10 bg-white p-4">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-auto w-full"
        role="img"
        aria-label="Vergelijking van stijgend en dalend ondernemersinkomen over 2024 tot en met 2026"
      >
        <polyline
          fill="none"
          stroke="#D2601A"
          strokeWidth="2.5"
          points={rising.map((value, index) => point(value, index)).join(' ')}
        />
        <polyline
          fill="none"
          stroke="#0A2A4D"
          strokeWidth="2.5"
          points={falling.map((value, index) => point(value, index)).join(' ')}
        />
        {years.map((year, index) => {
          const x = padX + (index * (width - padX * 2)) / (years.length - 1);
          return (
            <text key={year} x={x} y={height - 2} textAnchor="middle" className="fill-ink-400" fontSize="11">
              {year}
            </text>
          );
        })}
      </svg>
      <figcaption className="mt-2 flex flex-wrap gap-4 text-xs text-ink-500">
        <span className="inline-flex items-center gap-2">
          <span className="h-0.5 w-4 bg-[#D2601A]" aria-hidden />
          Stijgend inkomen
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-0.5 w-4 bg-[#0A2A4D]" aria-hidden />
          Dalend inkomen
        </span>
      </figcaption>
    </figure>
  );
}

export const welkInkomenTeltHypotheekContent = (
  <>
    <h2>Wat is het toetsinkomen van een zzp&apos;er?</h2>
    <p>Het toetsinkomen is het inkomen waarmee een geldverstrekker je maximale hypotheek berekent.</p>
    <p>
      Bij een zzp&apos;er wordt dit inkomen vastgesteld aan de hand van de financiële resultaten en
      ontwikkeling van de onderneming.
    </p>
    <p>
      Bij een eenmanszaak vormt de fiscale winst een belangrijke basis voor deze beoordeling. Je
      omzet wordt niet rechtstreeks als toetsinkomen gebruikt.
    </p>
    <p>
      Lees meer over{' '}
      <Link href="/blogs/winst-uit-onderneming-voor-hypotheek" className={linkClass}>
        fiscale winst en je hypotheek
      </Link>
      .
    </p>

    <h2>Hoe wordt je toetsinkomen als zzp&apos;er berekend?</h2>
    <p>Bij het vaststellen van je ondernemersinkomen wordt vaak gekeken naar meerdere boekjaren.</p>
    <p>Daarbij kunnen de volgende factoren een rol spelen:</p>
    <ul>
      <li>Winst uit onderneming.</li>
      <li>Resultaten van eerdere boekjaren.</li>
      <li>Financiële resultaten van het lopende jaar.</li>
      <li>Bestendigheid van je inkomsten.</li>
      <li>Financiële positie van je onderneming.</li>
      <li>Eventuele correcties op het ondernemersinkomen.</li>
    </ul>
    <p>Bij een hypotheek met NHG wordt hiervoor gebruikgemaakt van de Inkomensverklaring Ondernemer.</p>

    <h2>Toetsinkomen zzp berekenen: twee voorbeelden</h2>
    <p>De ontwikkeling van je winst is belangrijk voor de inkomensbeoordeling.</p>
    <ResponsiveTable
      headers={['Boekjaar', 'Stijgend inkomen', 'Dalend inkomen']}
      numericFrom={1}
      rows={[
        ['2024', '€40.000', '€60.000'],
        ['2025', '€50.000', '€50.000'],
        ['2026', '€60.000', '€40.000'],
        ['Gemiddelde', '€50.000', '€50.000'],
      ]}
    />
    <IncomeTrendChart />
    <p>Beide ondernemers hebben dezelfde gemiddelde jaarwinst, maar hun financiële ontwikkeling is verschillend.</p>
    <p>
      Bij een dalend inkomen kan het lagere resultaat van het laatste boekjaar bepalend zijn voor de
      inkomensbeoordeling.
    </p>
    <p>Bij een stijgend inkomen wordt niet automatisch de hoogste jaarwinst als toetsinkomen gebruikt.</p>
    <p>Het gemiddelde is daarom niet altijd gelijk aan het definitieve toetsinkomen.</p>
    <MortgageLeadCTA
      variant="article-inline"
      placement="toetsinkomen"
      sourcePage={SOURCE}
      title="Laat jouw ondernemersinkomen beoordelen"
      body="Wil je weten welk inkomen voor jouw hypotheek kan worden meegenomen?"
      label="Vraag een persoonlijke hypotheekberekening aan"
      supporting="Gratis en vrijblijvend aanvragen via FactuurBaas."
    />

    <h2>Welke inkomsten tellen mee voor je hypotheek?</h2>
    <ResponsiveTable
      headers={['Inkomstenbron', 'Beoordeling']}
      rows={[
        ['Winst uit eenmanszaak', 'Basis voor het ondernemersinkomen'],
        ['Winst uit VOF', 'Jouw aandeel in de winst'],
        ['DGA-salaris', 'Afhankelijk van de beoordeling van je BV'],
        ['Salaris uit loondienst', 'Kan worden meegenomen'],
        ['Partnerinkomen', 'Kan meetellen bij een gezamenlijke aanvraag'],
        ['Overige inkomsten', 'Afhankelijk van de acceptatievoorwaarden'],
      ]}
    />
    <p>Niet iedere inkomstenbron wordt automatisch volledig meegenomen.</p>

    <h2>Hypotheek berekenen met zzp en loondienst</h2>
    <p>
      Combineer je jouw onderneming met een baan in loondienst? Dan kunnen beide inkomstenbronnen
      relevant zijn voor je hypotheekaanvraag.
    </p>
    <p>
      Stel dat je jaarlijks €30.000 bruto verdient in loondienst en daarnaast €20.000 winst maakt
      met je onderneming.
    </p>
    <p>
      Je totale inkomsten bedragen in dit vereenvoudigde voorbeeld €50.000. Of dit bedrag volledig
      als toetsinkomen kan worden gebruikt, hangt af van de beoordeling van beide inkomstenbronnen.
    </p>
    <p>Vraag persoonlijk advies aan om te ontdekken welke mogelijkheden je hebt.</p>

    <h2>Toetsinkomen als startende zzp&apos;er</h2>
    <p>Heb je nog geen drie volledige jaarcijfers? Dan is een hypotheek niet automatisch uitgesloten.</p>
    <p>
      Voor de NHG-Inkomensverklaring Ondernemer geldt minimaal twaalf maanden ondernemerschap. Bij
      een kortere historie dan drie jaar wordt de beschikbare financiële periode beoordeeld.
    </p>
    <p>
      Lees meer over een{' '}
      <Link href="/blogs/hypotheek-voor-startende-zzpers" className={linkClass}>
        hypotheek voor startende zzp&apos;ers
      </Link>
      .
    </p>

    <h2>Wat is een Inkomensverklaring Ondernemer?</h2>
    <p>
      Een Inkomensverklaring Ondernemer is een document waarin het ondernemersinkomen voor de
      hypotheek wordt vastgesteld.
    </p>
    <p>
      Bij NHG wordt deze verklaring opgesteld door een geselecteerde rekenexpert op basis van de
      financiële gegevens van je onderneming.
    </p>
    <p>
      Ook bij hypotheken zonder NHG kan een inkomensverklaring worden gebruikt. De voorwaarden
      verschillen per geldverstrekker.
    </p>

    <h2>Welk inkomen vul je in bij een hypotheekcalculator?</h2>
    <p>Gebruik bij voorkeur je vastgestelde toetsinkomen en niet je omzet.</p>
    <p>
      Heb je nog geen vastgesteld toetsinkomen? Dan kun je met een schatting van je
      ondernemersinkomen een eerste indicatie berekenen.
    </p>
    <p>
      <Link href={CALCULATOR_HREF} className={linkClass}>
        Bereken je maximale hypotheek als zzp&apos;er
      </Link>
    </p>
    <p>De uitkomst is indicatief en geen definitieve beoordeling van je ondernemersinkomen.</p>

    <h2>Veelgestelde vragen</h2>
    <FaqList className="not-prose mt-6" items={welkInkomenTeltHypotheekFaqs} />

    <h2>Ontdek hoeveel jouw inkomen waard is voor je hypotheek</h2>
    <p>Wil je weten welk ondernemersinkomen meetelt en hoeveel hypotheek je kunt krijgen?</p>
    <p>Vraag vrijblijvend hypotheekadvies aan bij onze financiële adviespartner Haruna.</p>
    <MortgageLeadCTA
      variant="article-inline"
      placement="closing"
      sourcePage={SOURCE}
      title="Ontdek hoeveel jouw inkomen waard is voor je hypotheek"
      body="Vraag vrijblijvend hypotheekadvies aan bij onze financiële adviespartner Haruna."
      label="Ontdek jouw hypotheekmogelijkheden"
      supporting="Gratis aanvragen · Onafhankelijk advies · Geen verplichtingen"
    />
    <p>
      FactuurBaas werkt voor hypotheekaanvragen samen met Haruna B.V. Je gegevens worden na jouw
      toestemming doorgestuurd voor opvolging van je aanvraag. FactuurBaas kan hiervoor een
      vergoeding ontvangen. FactuurBaas verstrekt zelf geen persoonlijk hypotheekadvies.
    </p>

    <h2>Meer over hypotheken voor ondernemers</h2>
    <ul>
      <li>
        <Link href="/blogs/winst-uit-onderneming-voor-hypotheek" className={linkClass}>
          Winst uit onderneming voor hypotheek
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
        <Link href="/blogs/hypotheek-met-eenmanszaak" className={linkClass}>
          Hypotheek met een eigen bedrijf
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
