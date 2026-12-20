import Link from 'next/link';
import MortgageLeadCTA from '@/components/leads/MortgageLeadCTA';
import { FaqList } from '@/components/site/editorial';

const linkClass = 'text-warm-orange hover:underline';
const SOURCE = '/blogs/hypotheek-met-eenmanszaak';
const CALCULATOR_HREF = '/tools/hypotheek-berekenen-zzp';

export const hypotheekMetEenmanszaakFaqs = [
  {
    question: 'Kan ik met een eenmanszaak een hypotheek krijgen?',
    answer:
      'Ja, onder voorwaarden. Je ondernemersinkomen moet voldoende onderbouwd zijn voor de hypotheekaanvraag.',
  },
  {
    question: 'Kan ik met mijn eigen BV een hypotheek krijgen?',
    answer:
      'Ja. Bij de inkomensbeoordeling kunnen onder andere je DGA-salaris en de financiële resultaten van je BV worden meegenomen.',
  },
  {
    question: 'Kan ik een hypotheek krijgen met een eigen bedrijf naast loondienst?',
    answer:
      'Dat kan. Afhankelijk van de acceptatievoorwaarden kunnen zowel je inkomen uit loondienst als je ondernemersinkomen worden meegenomen.',
  },
  {
    question: 'Hebben zakelijke schulden invloed op mijn hypotheek?',
    answer:
      'Ja, zakelijke verplichtingen en de financiële positie van je onderneming kunnen invloed hebben op je hypotheekmogelijkheden.',
  },
  {
    question: 'Kan ik met een eigen bedrijf NHG krijgen?',
    answer:
      'Ja, wanneer je voldoet aan de toepasselijke NHG-voorwaarden. Voor ondernemers wordt hiervoor gebruikgemaakt van de Inkomensverklaring Ondernemer.',
  },
];

const LEGAL_FORMS = [
  {
    title: 'Hypotheek met een eenmanszaak',
    body: 'Bij een eenmanszaak vormt de fiscale winst uit onderneming een belangrijke basis voor het bepalen van je toetsinkomen. Je omzet is niet automatisch je hypotheekinkomen.',
  },
  {
    title: 'Hypotheek met een VOF',
    body: 'Bij een vennootschap onder firma wordt onder andere gekeken naar jouw aandeel in de winst. De totale winst van de onderneming is niet automatisch jouw persoonlijke inkomen.',
  },
  {
    title: 'Hypotheek met een BV',
    body: 'Bij een directeur-grootaandeelhouder (DGA) kunnen het salaris, de bedrijfsresultaten en de financiële positie van de BV relevant zijn voor de inkomensbeoordeling.',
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

export const hypotheekMetEenmanszaakContent = (
  <>
    <h2>Kun je een hypotheek krijgen met een eigen bedrijf?</h2>
    <p>Ja. Een eigen bedrijf is op zichzelf geen belemmering om een hypotheek voor je woning aan te vragen.</p>
    <p>
      Het belangrijkste verschil met iemand in loondienst is de manier waarop je inkomen wordt
      vastgesteld. De geldverstrekker kijkt naar je ondernemersinkomen, financiële historie en de
      bestendigheid van je inkomsten.
    </p>

    <h2>Hypotheek met een eenmanszaak, VOF of BV</h2>
    <p>Je rechtsvorm bepaalt mede hoe je inkomen wordt beoordeeld.</p>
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

    <h2>Hoe wordt je hypotheekinkomen met een eigen bedrijf berekend?</h2>
    <p>Stel dat je een eenmanszaak hebt met de volgende jaarlijkse resultaten:</p>
    <ResponsiveTable
      headers={['Financiële gegevens', 'Bedrag']}
      numericFrom={1}
      rows={[
        ['Jaaromzet', '€100.000'],
        ['Zakelijke kosten', '€35.000'],
        ['Winst', '€65.000'],
      ]}
    />
    <p>
      De winst van €65.000 vormt een mogelijk uitgangspunt voor de inkomensbeoordeling. Dit bedrag
      is niet automatisch je definitieve toetsinkomen.
    </p>
    <p>Ook eerdere jaarcijfers, actuele resultaten en eventuele correcties spelen een rol.</p>
    <p>
      Lees meer over{' '}
      <Link href="/blogs/winst-uit-onderneming-voor-hypotheek" className={linkClass}>
        winst uit onderneming voor je hypotheek
      </Link>
      .
    </p>
    <MortgageLeadCTA
      variant="article-inline"
      placement="toetsinkomen"
      sourcePage={SOURCE}
      title="Hoeveel hypotheek kun jij krijgen met jouw bedrijf?"
      body="Laat je ondernemersinkomen beoordelen en ontdek welke hypotheekmogelijkheden bij jouw situatie passen."
      label="Vraag een persoonlijke hypotheekberekening aan"
      supporting="Gratis en vrijblijvend aanvragen."
    />

    <h2>Hypotheek met een eigen bedrijf zonder drie jaar cijfers</h2>
    <p>
      Je hoeft niet altijd drie volledige jaren ondernemer te zijn om een hypotheek te kunnen
      krijgen.
    </p>
    <p>
      Voor de NHG-Inkomensverklaring Ondernemer geldt minimaal twaalf maanden ondernemerschap.
      Zonder NHG kunnen de acceptatievoorwaarden per geldverstrekker verschillen.
    </p>
    <p>
      Lees meer over een{' '}
      <Link href="/blogs/hypotheek-voor-startende-zzpers" className={linkClass}>
        hypotheek voor startende ondernemers
      </Link>
      .
    </p>

    <h2>Welke documenten heb je nodig?</h2>
    <p>Afhankelijk van je rechtsvorm en financiële situatie kunnen de volgende documenten nodig zijn:</p>
    <ul>
      <li>Jaarrekeningen of jaarcijfers.</li>
      <li>Belastingaangiften.</li>
      <li>Actuele financiële resultaten.</li>
      <li>KvK-uittreksel.</li>
      <li>Overzicht van zakelijke en persoonlijke financiële verplichtingen.</li>
      <li>Salarisgegevens bij een BV.</li>
    </ul>
    <p>Een overzichtelijke administratie helpt bij het onderbouwen van je ondernemersinkomen.</p>
    <p>
      Hulp nodig met je administratie? Via FactuurBaas kun je ook vrijblijvend een{' '}
      <Link href="/boekhouder-vinden" className={linkClass}>
        boekhouder vinden
      </Link>
      .
    </p>

    <h2>Hypotheek berekenen met een eigen bedrijf</h2>
    <p>
      Hoeveel je kunt lenen hangt onder andere af van je toetsinkomen, hypotheekrente, financiële
      verplichtingen en eventueel partnerinkomen.
    </p>
    <p>Gebruik onze gratis hypotheekcalculator voor een eerste indicatie.</p>
    <p>
      <Link href={CALCULATOR_HREF} className={linkClass}>
        Bereken je maximale hypotheek als ondernemer
      </Link>
    </p>
    <p>De berekening is indicatief en stelt niet je definitieve toetsinkomen vast.</p>

    <h2>Veelgestelde vragen</h2>
    <FaqList className="not-prose mt-6" items={hypotheekMetEenmanszaakFaqs} />

    <h2>Jouw eigen bedrijf. Jouw eigen woning.</h2>
    <p>
      Of je nu een eenmanszaak, VOF of BV hebt: ontdek welke hypotheekmogelijkheden bij jouw
      onderneming passen.
    </p>
    <p>Vraag vrijblijvend hypotheekadvies aan bij onze financiële adviespartner Haruna.</p>
    <MortgageLeadCTA
      variant="article-inline"
      placement="closing"
      sourcePage={SOURCE}
      title="Jouw eigen bedrijf. Jouw eigen woning."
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
        <Link href="/blogs/hypotheek-als-zzper" className={linkClass}>
          Hypotheek als zzp&apos;er: alle onderwerpen
        </Link>
        .
      </li>
      <li>
        <Link href="/blogs/hypotheek-voor-startende-zzpers" className={linkClass}>
          Hypotheek voor startende ondernemers
        </Link>
        .
      </li>
      <li>
        <Link href="/blogs/winst-uit-onderneming-voor-hypotheek" className={linkClass}>
          Winst uit onderneming voor hypotheek
        </Link>
        .
      </li>
      <li>
        <Link href="/blogs/welk-inkomen-telt-voor-hypotheek-als-zzper" className={linkClass}>
          Welk inkomen telt voor een hypotheek als zzp&apos;er?
        </Link>
      </li>
      <li>
        <Link href="/blogs/welk-inkomen-telt-voor-hypotheek-als-zzper" className={linkClass}>
          Hypotheek met wisselend inkomen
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
