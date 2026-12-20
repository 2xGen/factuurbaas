import Link from 'next/link';
import MortgageLeadCTA from '@/components/leads/MortgageLeadCTA';
import { FaqList } from '@/components/site/editorial';

const linkClass = 'text-warm-orange hover:underline';
const SOURCE = '/blogs/hypotheek-als-zzper-hoe-werkt-het';
const CALCULATOR_HREF = '/tools/hypotheek-berekenen-zzp';

export const hypotheekHoeWerktHetFaqs = [
  {
    question: "Kan ik als zzp'er een hypotheek krijgen?",
    answer:
      'Ja, onder voorwaarden. Je ondernemersinkomen, financiële historie en persoonlijke situatie bepalen mede welke mogelijkheden je hebt.',
  },
  {
    question: 'Hoe bereken ik mijn inkomen als ondernemer voor een hypotheek?',
    answer:
      'Bij een eenmanszaak vormt de fiscale winst een belangrijke basis. Het definitieve toetsinkomen wordt vastgesteld volgens de toepasselijke beoordelingsvoorwaarden.',
  },
  {
    question: 'Is mijn toetsinkomen gelijk aan mijn gemiddelde winst?',
    answer:
      'Niet automatisch. Ook recente resultaten, de ontwikkeling van je onderneming en andere financiële omstandigheden kunnen invloed hebben op je toetsinkomen.',
  },
  {
    question: "Kan ik als zzp'er met wisselend inkomen een hypotheek krijgen?",
    answer:
      'Ja, dat kan onder voorwaarden. De geldverstrekker beoordeelt welk inkomen voldoende bestendig is om mee te nemen.',
  },
  {
    question: 'Kan ik samen met mijn partner in loondienst een hypotheek krijgen?',
    answer:
      'Ja, onder voorwaarden. Zowel het geaccepteerde ondernemersinkomen als het inkomen uit loondienst kan worden meegenomen.',
  },
  {
    question: 'Is hypotheekadvies aanvragen via FactuurBaas gratis?',
    answer:
      'Ja. Het indienen van een aanvraag is gratis en vrijblijvend. Eventuele advieskosten worden rechtstreeks met Haruna besproken.',
  },
];

const STEPS = [
  {
    title: 'Ondernemersinkomen beoordelen',
    body: 'Je financiële resultaten en beschikbare jaarcijfers worden bekeken.',
  },
  {
    title: 'Toetsinkomen vaststellen',
    body: 'Er wordt bepaald welk inkomen voor de hypotheekberekening kan worden gebruikt.',
  },
  {
    title: 'Maximale hypotheek berekenen',
    body: 'Je toetsinkomen, hypotheekrente en financiële verplichtingen bepalen mede hoeveel je kunt lenen.',
  },
  {
    title: 'Hypotheek aanvragen',
    body: 'De geldverstrekker beoordeelt je aanvraag, documenten en de woning die je wilt kopen.',
  },
];

function ResponsiveTable({ headers, rows, numericLast = false }) {
  return (
    <div className="not-prose my-8 overflow-x-auto rounded-2xl border border-ink/10 bg-white">
      <table className="w-full min-w-[28rem] text-left text-[15px]">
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

export const hypotheekHoeWerktHetContent = (
  <>
    <h2>Hoe werkt een hypotheekaanvraag als zzp&apos;er?</h2>
    <p>
      Ook als zelfstandig ondernemer kun je een hypotheek afsluiten. Het belangrijkste verschil met
      iemand in loondienst is de manier waarop je inkomen wordt vastgesteld.
    </p>
    <p>Een hypotheekaanvraag verloopt doorgaans in vier stappen.</p>
    <ol className="not-prose my-8 grid gap-4 sm:grid-cols-2">
      {STEPS.map((step, index) => (
        <li
          key={step.title}
          className="flex h-full min-h-[11.5rem] flex-col rounded-2xl border border-ink/[0.08] bg-white p-5 shadow-paper"
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ember">
            Stap {index + 1}
          </span>
          <span className="mt-2 font-display text-xl leading-snug text-ink">{step.title}</span>
          <span className="mt-2 text-sm leading-relaxed text-ink-500">{step.body}</span>
        </li>
      ))}
    </ol>

    <h2>Wat is het toetsinkomen voor een hypotheek als zzp&apos;er?</h2>
    <p>
      Het toetsinkomen is het inkomen waarmee een geldverstrekker berekent hoeveel je verantwoord
      kunt lenen.
    </p>
    <p>
      Bij een zzp&apos;er is dit niet automatisch gelijk aan de omzet of de winst van het afgelopen
      jaar.
    </p>
    <p>Bij de inkomensbeoordeling kunnen onder andere meetellen:</p>
    <ul>
      <li>De fiscale winst uit je onderneming.</li>
      <li>Je financiële resultaten over meerdere jaren.</li>
      <li>De ontwikkeling van je ondernemersinkomen.</li>
      <li>De resultaten van het lopende boekjaar.</li>
      <li>De financiële positie van je onderneming.</li>
    </ul>

    <h3>Voorbeeld: toetsinkomen berekenen als ondernemer</h3>
    <p>Stel dat je de afgelopen drie jaar de volgende winst hebt behaald:</p>
    <ResponsiveTable
      headers={['Boekjaar', 'Winst uit onderneming']}
      numericLast
      rows={[
        ['2024', '€40.000'],
        ['2025', '€50.000'],
        ['2026', '€60.000'],
        ['Gemiddelde winst', '€50.000'],
      ]}
    />
    <p>
      Je gemiddelde jaarwinst bedraagt €50.000. Dit kan een uitgangspunt zijn voor de
      inkomensbeoordeling, maar is niet automatisch je definitieve toetsinkomen.
    </p>
    <p>
      De geldverstrekker of rekenexpert beoordeelt welk inkomen volgens de toepasselijke voorwaarden
      kan worden meegenomen.
    </p>
    <p>
      Lees ook:{' '}
      <Link href="/blogs/welk-inkomen-telt-voor-hypotheek-als-zzper" className={linkClass}>
        Welk inkomen telt voor een hypotheek als zzp&apos;er?
      </Link>
    </p>
    <MortgageLeadCTA
      variant="article-inline"
      placement="toetsinkomen"
      sourcePage={SOURCE}
      title="Welk inkomen telt mee voor jouw hypotheek?"
      body="Laat je ondernemersinkomen beoordelen en ontdek hoeveel je mogelijk kunt lenen."
      label="Vraag een persoonlijke hypotheekberekening aan"
      supporting="Gratis en vrijblijvend aanvragen via FactuurBaas."
    />

    <h2>Hoeveel hypotheek kan ik krijgen als zzp&apos;er?</h2>
    <p>
      Naast je toetsinkomen spelen verschillende factoren een rol bij het bepalen van je maximale
      hypotheek:
    </p>
    <ul>
      <li>De hypotheekrente.</li>
      <li>Persoonlijke en zakelijke financiële verplichtingen.</li>
      <li>Een eventuele studieschuld of leaseverplichting.</li>
      <li>Het inkomen van je partner.</li>
      <li>De waarde van de woning.</li>
      <li>De geldende financieringsnormen.</li>
    </ul>
    <p>Twee ondernemers met dezelfde winst kunnen daardoor verschillende hypotheekmogelijkheden hebben.</p>
    <p>Wil je alvast een eerste indicatie van je hypotheekbedrag en maandlasten?</p>
    <p>
      <Link href={CALCULATOR_HREF} className={linkClass}>
        Bereken je maximale hypotheek als zzp&apos;er
      </Link>
    </p>
    <p>
      De calculator geeft een indicatie en is geen persoonlijke inkomensbeoordeling of
      hypotheekofferte.
    </p>

    <h2>Moet je drie jaar zzp&apos;er zijn voor een hypotheek?</h2>
    <p>Nee, drie jaar ondernemerschap is geen algemene hypotheekvoorwaarde.</p>
    <p>
      Voor de NHG-Inkomensverklaring Ondernemer geldt minimaal twaalf maanden ondernemerschap. Bij
      een jongere onderneming kan de beschikbare financiële historie worden gebruikt voor de
      inkomensbeoordeling.
    </p>
    <p>
      Ook met een wisselend inkomen of minder dan drie jaar cijfers kan een hypotheek onder
      voorwaarden mogelijk zijn.
    </p>
    <p>Lees meer over:</p>
    <ul>
      <li>
        <Link href="/blogs/hypotheek-voor-startende-zzpers" className={linkClass}>
          Hypotheek voor startende zzp&apos;ers
        </Link>
        .
      </li>
      <li>
        <Link href="/blogs/hypotheek-voor-startende-zzpers" className={linkClass}>
          Hypotheek zonder drie jaar cijfers
        </Link>
        .
      </li>
      <li>
        <Link href="/blogs/welk-inkomen-telt-voor-hypotheek-als-zzper" className={linkClass}>
          Hypotheek met wisselend inkomen
        </Link>
        .
      </li>
    </ul>

    <h2>Hypotheek met NHG als zzp&apos;er</h2>
    <p>
      Voor ondernemers bestaat bij Nationale Hypotheek Garantie de Inkomensverklaring Ondernemer
      (IKV).
    </p>
    <p>
      Een daarvoor aangewezen rekenexpert beoordeelt je financiële gegevens en stelt het
      toetsinkomen vast volgens het toepasselijke toetskader.
    </p>
    <p>Daarnaast moet je voldoen aan de overige NHG-voorwaarden.</p>
    <p>
      Bekijk de actuele voorwaarden op{' '}
      <a href="https://www.nhg.nl/" className={linkClass} rel="noopener noreferrer">
        NHG.nl
      </a>
      .
    </p>

    <h2>Welke documenten heb je nodig voor een hypotheek als zzp&apos;er?</h2>
    <p>Afhankelijk van je situatie kunnen de volgende documenten nodig zijn:</p>
    <ul>
      <li>Beschikbare jaarrekeningen en jaarcijfers.</li>
      <li>Belastingaangiften.</li>
      <li>Actuele winst- en verliesrekening.</li>
      <li>KvK-uittreksel.</li>
      <li>Overzicht van leningen en financiële verplichtingen.</li>
      <li>Eventuele inkomensverklaring voor ondernemers.</li>
    </ul>
    <p>Een overzichtelijke administratie helpt bij het onderbouwen van je inkomen.</p>
    <p>
      Heb je hulp nodig bij je jaarcijfers? Via FactuurBaas kun je ook vrijblijvend een{' '}
      <Link href="/boekhouder-vinden" className={linkClass}>
        boekhouder vinden
      </Link>
      .
    </p>

    <h2>Veelgestelde vragen</h2>
    <FaqList className="not-prose mt-6" items={hypotheekHoeWerktHetFaqs} />

    <h2>Ontdek hoeveel hypotheek jij als zzp&apos;er kunt krijgen</h2>
    <p>
      Of je nu net bent gestart, een wisselend inkomen hebt of al jarenlang ondernemer bent: ontdek
      welke hypotheekmogelijkheden bij jouw situatie passen.
    </p>
    <p>
      Via FactuurBaas vraag je vrijblijvend hypotheekadvies aan bij onze samenwerkingspartner
      Haruna.
    </p>
    <MortgageLeadCTA
      variant="article-inline"
      placement="closing"
      sourcePage={SOURCE}
      title="Ontdek hoeveel hypotheek jij als zzp'er kunt krijgen"
      body="Via FactuurBaas vraag je vrijblijvend hypotheekadvies aan bij onze samenwerkingspartner Haruna."
      label="Vraag vrijblijvend hypotheekadvies aan"
      supporting="Gratis aanvragen · Persoonlijk advies · Geen verplichtingen"
    />
    <p>
      FactuurBaas werkt voor hypotheekaanvragen samen met Haruna B.V. Je gegevens worden na jouw
      toestemming doorgestuurd voor opvolging van je aanvraag. FactuurBaas kan hiervoor een
      vergoeding ontvangen. FactuurBaas verstrekt zelf geen persoonlijk hypotheekadvies.
    </p>

    <h2>Meer over hypotheken voor zzp&apos;ers</h2>
    <ul>
      <li>
        <Link href="/blogs/hypotheek-als-zzper" className={linkClass}>
          Hypotheek als zzp&apos;er: alle onderwerpen
        </Link>
        .
      </li>
      <li>
        <Link href="/blogs/welk-inkomen-telt-voor-hypotheek-als-zzper" className={linkClass}>
          Welk inkomen telt voor een hypotheek als zzp&apos;er?
        </Link>
      </li>
      <li>
        <Link href="/blogs/winst-uit-onderneming-voor-hypotheek" className={linkClass}>
          Winst uit onderneming voor hypotheek
        </Link>
        .
      </li>
      <li>
        <Link href="/tools/hypotheek-berekenen-zzp" className={linkClass}>
          Hypotheek berekenen als zzp&apos;er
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
          Hypotheek met een eenmanszaak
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
