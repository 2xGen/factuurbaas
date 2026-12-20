import Link from 'next/link';
import ArticleKeyTakeaways from '@/components/articles/ArticleKeyTakeaways';
import MortgageLeadCTA from '@/components/leads/MortgageLeadCTA';
import { FaqList } from '@/components/site/editorial';

const linkClass = 'text-warm-orange hover:underline';

export const hypotheekStartendeZzpersFaqs = [
  {
    question: "Kan ik als startende zzp'er een hypotheek krijgen?",
    answer:
      'Ja, onder bepaalde voorwaarden. Je mogelijkheden hangen af van je ondernemersinkomen, financiële historie en persoonlijke financiële situatie.',
  },
  {
    question: "Moet ik drie jaar zzp'er zijn voor een hypotheek?",
    answer:
      'Nee. Drie jaar ondernemerschap is geen algemene eis. Voor de NHG-Inkomensverklaring Ondernemer geldt minimaal twaalf maanden ondernemerschap.',
  },
  {
    question: 'Kan ik na zes maanden zzp een hypotheek krijgen?',
    answer:
      'Dat hangt af van de geldverstrekker en jouw situatie. Voor de NHG-Inkomensverklaring Ondernemer moet je minimaal twaalf maanden ondernemer zijn.',
  },
  {
    question: 'Kan ik na één jaar zzp een huis kopen?',
    answer:
      'Ja, dat kan onder voorwaarden. Vanaf twaalf maanden ondernemerschap kun je gebruikmaken van de NHG-Inkomensverklaring Ondernemer, mits je aan de overige voorwaarden voldoet.',
  },
  {
    question: 'Hoeveel hypotheek kan ik krijgen als startende ondernemer?',
    answer:
      'Dat hangt onder andere af van je toetsinkomen, hypotheekrente, financiële verplichtingen en eventuele partnerinkomen. Er bestaat geen vast hypotheekbedrag voor startende ondernemers.',
  },
  {
    question: 'Wordt mijn hypotheek berekend op basis van omzet of winst?',
    answer:
      'Je omzet wordt niet rechtstreeks gebruikt als hypotheekinkomen. Bij een eenmanszaak speelt de winst uit onderneming een belangrijke rol bij het vaststellen van het toetsinkomen.',
  },
  {
    question: "Hoeveel jaar cijfers heb je nodig voor een hypotheek als zzp'er?",
    answer:
      'Je hebt niet altijd drie volledige jaarcijfers nodig voor een hypotheek. Bij de NHG-Inkomensverklaring Ondernemer kan vanaf twaalf maanden ondernemerschap de beschikbare financiële historie worden beoordeeld. Zonder NHG kunnen de voorwaarden per geldverstrekker verschillen.',
  },
  {
    question: 'Is hypotheekadvies aanvragen via FactuurBaas gratis?',
    answer:
      'Ja. Het indienen van een aanvraag is gratis en vrijblijvend. Eventuele kosten voor verdere advisering worden rechtstreeks met Haruna besproken.',
  },
];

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

export const hypotheekStartendeZzpersContent = (
  <>
    <p>
      Ben je net gestart als zzp&apos;er en wil je een huis kopen? Dan hoef je niet automatisch te
      wachten totdat je drie jaar ondernemer bent.
    </p>
    <p>
      Ook als startende ondernemer kun je onder bepaalde voorwaarden een hypotheek krijgen. Je
      mogelijkheden hangen af van je ondernemersinkomen, beschikbare financiële cijfers en
      persoonlijke situatie.
    </p>

    <h2>Hypotheek als startende ondernemer: dit moet je weten</h2>
    <ArticleKeyTakeaways
      items={[
        'Drie jaar ondernemerschap is geen algemene hypotheekvoorwaarde.',
        'Voor de NHG-Inkomensverklaring Ondernemer geldt minimaal twaalf maanden ondernemerschap.',
        'Een hypotheek zonder drie volledige jaarrekeningen kan mogelijk zijn.',
        'Je winst en toetsinkomen zijn belangrijker dan alleen je omzet.',
        'De acceptatievoorwaarden verschillen per geldverstrekker.',
      ]}
    />
    <MortgageLeadCTA
      variant="article-inline"
      placement="takeaways"
      sourcePage="/blogs/hypotheek-voor-startende-zzpers"
      title="Net gestart als zzp'er en een huis kopen?"
      body="Ontdek jouw hypotheekmogelijkheden met persoonlijk advies van onze samenwerkingspartner Haruna. Ook als je nog geen drie jaar ondernemer bent."
      label="Ontdek jouw hypotheekmogelijkheden"
      supporting="Gratis aanvragen · Vrijblijvend · Persoonlijk advies"
    />

    <h2>Hoelang moet je zzp&apos;er zijn voor een hypotheek?</h2>
    <p>
      Hoelang je ondernemer bent, heeft invloed op de manier waarop een geldverstrekker je inkomen
      beoordeelt. Hoe langer je onderneming bestaat, hoe meer financiële historie er doorgaans
      beschikbaar is.
    </p>
    <ResponsiveTable
      headers={['Ondernemersduur', 'Hypotheekmogelijkheden']}
      rows={[
        ['Korter dan 1 jaar', 'Afhankelijk van specifieke acceptatievoorwaarden'],
        ['1 jaar', 'Onder voorwaarden mogelijk, ook via de NHG-IKV-route'],
        ['2 jaar', 'Beoordeling op basis van beschikbare financiële historie'],
        ['3 jaar of langer', 'Meer historische cijfers beschikbaar voor inkomensbeoordeling'],
      ]}
    />

    <h3>Hypotheek als zzp&apos;er met minder dan 1 jaar ondernemerschap</h3>
    <p>
      Ben je pas enkele maanden ondernemer? Dan kan het lastiger zijn om je inkomen voldoende te
      onderbouwen. Je eerdere inkomen uit loondienst, werkervaring en actuele bedrijfsresultaten
      kunnen relevant zijn.
    </p>
    <p>Voor de NHG-Inkomensverklaring Ondernemer ben je nog niet lang genoeg actief.</p>

    <h3>Hypotheek na 1 jaar zzp</h3>
    <p>
      Na twaalf maanden ondernemerschap kun je onder voorwaarden gebruikmaken van de
      NHG-Inkomensverklaring Ondernemer.
    </p>
    <p>
      Ben je bijvoorbeeld op 1 april 2026 gestart? Dan bereik je op 1 april 2027 twaalf maanden
      ondernemerschap.
    </p>
    <p>
      Dat betekent niet automatisch dat je een hypotheek krijgt, maar drie volledige boekjaren zijn
      voor deze route niet noodzakelijk.
    </p>

    <h3>Hypotheek na 2 jaar zzp</h3>
    <p>
      Na twee jaar ondernemen zijn doorgaans meer financiële gegevens beschikbaar. Geldverstrekkers
      kunnen kijken naar je winst, actuele resultaten en de ontwikkeling van je onderneming.
    </p>
    <p>Je hoeft dus niet altijd te wachten tot je derde ondernemersjaar is afgerond.</p>

    <h2>Kun je een hypotheek krijgen zonder drie jaar cijfers?</h2>
    <p>Ja, dat kan onder bepaalde voorwaarden.</p>
    <p>
      Wanneer je onderneming nog geen drie jaar bestaat, kan een inkomensbeoordeling plaatsvinden op
      basis van de kortere beschikbare financiële historie.
    </p>
    <p>
      Heb je nog geen volledige jaarrekening? Dan kunnen tussentijdse cijfers, eerdere
      inkomensgegevens en andere financiële documenten relevant zijn.
    </p>
    <p>
      Een hypotheek zonder drie jaar cijfers betekent echter niet dat je helemaal geen financiële
      onderbouwing nodig hebt.
    </p>

    <h2>Hoe wordt je hypotheekinkomen als startende zzp&apos;er berekend?</h2>
    <p>
      Een hypotheekverstrekker kijkt niet uitsluitend naar je omzet. Het inkomen dat voor de
      hypotheekberekening wordt geaccepteerd, heet het toetsinkomen. Meer over die winst lees je in{' '}
      <Link href="/blogs/winst-uit-onderneming-voor-hypotheek" className={linkClass}>
        Winst uit onderneming voor hypotheek
      </Link>
      .
    </p>

    <h3>Rekenvoorbeeld: omzet en winst</h3>
    <ResponsiveTable
      headers={['Onderdeel', 'Jaarbedrag']}
      numericLast
      rows={[
        ['Omzet exclusief btw', '€80.000'],
        ['Zakelijke kosten', '€20.000'],
        ['Winst vóór inkomstenbelasting', '€60.000'],
      ]}
    />
    <p>
      In dit voorbeeld bedraagt je winst €60.000. Dat betekent niet automatisch dat de
      geldverstrekker dit volledige bedrag als toetsinkomen accepteert.
    </p>
    <p>
      Ook de ontwikkeling van je onderneming, recente bedrijfsresultaten en financiële verplichtingen
      kunnen invloed hebben op de beoordeling.
    </p>
    <p>
      Wil je alvast een eerste indicatie? Gebruik onze{' '}
      <Link href="/tools/hypotheek-berekenen-zzp" className={linkClass}>
        hypotheekcalculator voor zzp&apos;ers
      </Link>
      .
    </p>
    <MortgageLeadCTA
      variant="article-inline"
      placement="income"
      sourcePage="/blogs/hypotheek-voor-startende-zzpers"
      title="Hoeveel hypotheek kun jij krijgen?"
      body="Laat je ondernemersinkomen beoordelen en ontdek welke hypotheekmogelijkheden bij jouw persoonlijke situatie passen."
      label="Vraag een persoonlijke hypotheekberekening aan"
      supporting="Gratis en vrijblijvend aanvragen via FactuurBaas."
    />

    <h2>Hypotheek met NHG als startende zzp&apos;er</h2>
    <p>
      Ook als startende ondernemer kun je onder voorwaarden een hypotheek met Nationale Hypotheek
      Garantie (NHG) afsluiten.
    </p>
    <p>
      Voor ondernemers bestaat de Inkomensverklaring Ondernemer (IKV). Hierbij beoordeelt een
      daarvoor aangewezen rekenexpert je financiële gegevens om het toetsinkomen vast te stellen.
    </p>
    <p>Voor deze route geldt minimaal twaalf maanden ondernemerschap.</p>
    <p>
      Daarnaast moet je voldoen aan de overige NHG-voorwaarden. De NHG-kostengrens is niet hetzelfde
      als het bedrag dat je persoonlijk maximaal kunt lenen.
    </p>
    <p>
      Bekijk de actuele voorwaarden op{' '}
      <a href="https://www.nhg.nl/" className={linkClass} rel="noopener noreferrer">
        NHG.nl
      </a>
      .
    </p>

    <h2>Welke documenten heb je nodig voor een hypotheek als startende zzp&apos;er?</h2>
    <p>Afhankelijk van je situatie en geldverstrekker kunnen de volgende documenten nodig zijn:</p>
    <ul>
      <li>Beschikbare jaarcijfers en jaarrekeningen.</li>
      <li>Tussentijdse winst- en verliesrekening.</li>
      <li>Beschikbare belastingaangiften.</li>
      <li>Uittreksel van de Kamer van Koophandel.</li>
      <li>Eerdere inkomensgegevens uit loondienst.</li>
      <li>Overzicht van eigen middelen, leningen en financiële verplichtingen.</li>
    </ul>
    <p>Een overzichtelijke administratie helpt bij het onderbouwen van je ondernemersinkomen.</p>
    <p>
      Heb je hulp nodig bij je financiële administratie? Via FactuurBaas kun je ook vrijblijvend een{' '}
      <Link href="/boekhouder-vinden" className={linkClass}>
        boekhouder vinden
      </Link>
      .
    </p>

    <h2>Van loondienst naar zzp en een huis kopen</h2>
    <p>
      Ben je onlangs gestopt met je baan om zelfstandig ondernemer te worden? Dan betekent dit niet
      automatisch dat je geen hypotheek meer kunt krijgen.
    </p>
    <p>
      Je eerdere werkervaring en inkomenshistorie kunnen relevant zijn, vooral wanneer je als
      zelfstandige vergelijkbare werkzaamheden uitvoert.
    </p>
    <p>
      Heb je een partner in loondienst? Dan kan het inkomen van je partner onder voorwaarden worden
      meegenomen in jullie gezamenlijke hypotheekberekening.
    </p>
    <p>Bespreek je mogelijkheden voordat je een bod uitbrengt op een woning.</p>
    <p>
      Lees ook de algemene gids{' '}
      <Link href="/blogs/hypotheek-als-zzper-hoe-werkt-het" className={linkClass}>
        Hypotheek als zzp&apos;er: hoe werkt het?
      </Link>
      .
    </p>

    <h2>Veelgestelde vragen over hypotheken voor startende zzp&apos;ers</h2>
    <FaqList className="not-prose mt-6" items={hypotheekStartendeZzpersFaqs} />

    <h2>Klaar om een huis te kopen als startende zzp&apos;er?</h2>
    <p>
      Je hoeft niet zelf alle hypotheekvoorwaarden van verschillende geldverstrekkers uit te zoeken.
    </p>
    <p>
      Via FactuurBaas vraag je vrijblijvend hypotheekadvies aan bij onze samenwerkingspartner Haruna.
    </p>
    <ul>
      <li>Ook voor startende ondernemers.</li>
      <li>Persoonlijk en onafhankelijk hypotheekadvies.</li>
      <li>Online advies in heel Nederland.</li>
      <li>Geen verplichting om een hypotheek af te sluiten.</li>
    </ul>
    <MortgageLeadCTA
      variant="article-inline"
      placement="closing"
      sourcePage="/blogs/hypotheek-voor-startende-zzpers"
      title="Klaar om een huis te kopen als startende zzp'er?"
      body="Via FactuurBaas vraag je vrijblijvend hypotheekadvies aan bij onze samenwerkingspartner Haruna."
      label="Vraag vrijblijvend hypotheekadvies aan"
    />
    <p>
      FactuurBaas werkt voor hypotheekaanvragen samen met Haruna B.V. Je gegevens worden na jouw
      toestemming doorgestuurd voor opvolging van je aanvraag. FactuurBaas kan hiervoor een
      vergoeding ontvangen. De informatie op deze pagina is algemeen en vormt geen persoonlijk
      hypotheekadvies.
    </p>

    <h2>Meer over hypotheken voor zzp&apos;ers</h2>
    <ul>
      <li>
        <Link href="/hypotheek-zzp" className={linkClass}>
          Hypotheekadvies voor zzp&apos;ers
        </Link>
      </li>
      <li>
        <Link href="/blogs/hypotheek-als-zzper-hoe-werkt-het" className={linkClass}>
          Hypotheek als zzp&apos;er: hoe werkt het?
        </Link>
      </li>
      <li>
        <Link href="/tools/hypotheek-berekenen-zzp" className={linkClass}>
          Hypotheek berekenen als zzp&apos;er
        </Link>
      </li>
      <li>
        <Link href="/tools/hypotheek-berekenen-zzp" className={linkClass}>
          Hoeveel hypotheek kan ik krijgen als zzp&apos;er?
        </Link>
      </li>
      <li>
        <Link href="/blogs/winst-uit-onderneming-voor-hypotheek" className={linkClass}>
          Winst uit onderneming voor hypotheek
        </Link>
      </li>
      <li>
        <Link href="/blogs/hypotheek-met-eenmanszaak" className={linkClass}>
          Hypotheek met een eenmanszaak
        </Link>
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
