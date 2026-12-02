import React from 'react';
import Link from 'next/link';
import { FileSignature } from 'lucide-react';
import LegalDocument from '@/components/site/LegalDocument';

export const metadata = {
  title: 'Verwerkersovereenkomst (DPA) | FactuurBaas',
  description:
    'Verwerkersovereenkomst van FactuurBaas: wanneer wij persoonsgegevens namens een zakelijke gebruiker verwerken, en hoe nieuwe administratie in het eigen bestand blijft.',
  alternates: { canonical: 'https://factuurbaas.nl/verwerkersovereenkomst' },
};

const sections = [
  { id: 'partijen', label: '1. Partijen' },
  { id: 'eigen-beheer', label: '2. Administratie in eigen beheer' },
  { id: 'verwerking', label: '3. Aard, doel en duur' },
  { id: 'verplichtingen', label: '4. Verplichtingen van FactuurBaas' },
  { id: 'subverwerkers', label: '5. Subverwerkers' },
  { id: 'overgang', label: '6. Eerder online opgeslagen administratie' },
  { id: 'gebruiker', label: '7. Verantwoordelijkheden van de gebruiker' },
  { id: 'beeindiging', label: '8. Beëindiging en aansprakelijkheid' },
  { id: 'contact', label: '9. Aanvaarding, wijzigingen en contact' },
];

const docLink = 'text-warm-orange hover:underline';

function MailLink() {
  return (
    <a href="mailto:mail@factuurbaas.nl" className={docLink}>
      mail@factuurbaas.nl
    </a>
  );
}

export default function DataProcessingAgreementPage() {
  return (
    <LegalDocument
      backHref="/privacybeleid"
      backLabel="Terug naar Privacybeleid"
      eyebrow="Verwerkersovereenkomst"
      eyebrowIcon={FileSignature}
      title="Verwerkersovereenkomst (DPA)"
      sections={sections}
      meta={<span>FactuurBaas.nl — Laatst bijgewerkt: 2 december 2026</span>}
    >
      <p>
        Deze verwerkersovereenkomst maakt onderdeel uit van de{' '}
        <Link href="/algemene-voorwaarden" className={docLink}>
          Algemene voorwaarden
        </Link>{' '}
        van FactuurBaas en is van toepassing voor zover FactuurBaas persoonsgegevens namens de zakelijke gebruiker
        verwerkt, zoals bedoeld in artikel 28 van de Algemene verordening gegevensbescherming (AVG).
      </p>

      <h2 id="partijen">1. Partijen</h2>
      <h3>Verwerker</h3>
      <p>
        <strong>2xGen LLC</strong>, handelend onder de naam FactuurBaas.nl
        <br />
        1209 Mountain Road Pl NE, STE R
        <br />
        Albuquerque, NM 87110
        <br />
        Verenigde Staten
      </p>
      <p>Registratienummer: 0008045445</p>
      <p>
        <strong>Europees contactpunt:</strong>
        <br />
        Matthijs van Reek
        <br />
        Praag, Tsjechië
        <br />
        E-mail: <MailLink />
      </p>
      <p>Het dagelijkse beheer en de zakelijke besluitvorming vinden plaats vanuit Praag, Tsjechië.</p>
      <h3>Verwerkingsverantwoordelijke</h3>
      <p>
        De zakelijke gebruiker die persoonsgegevens van klanten, leveranciers, contactpersonen of andere zakelijke
        relaties verwerkt met behulp van FactuurBaas.
      </p>
      <p>
        Voor zover FactuurBaas persoonsgegevens voor eigen doeleinden verwerkt, zoals accountbeheer, beveiliging en
        communicatie, treedt FactuurBaas op als zelfstandig verwerkingsverantwoordelijke. Hierop is het{' '}
        <Link href="/privacybeleid" className={docLink}>
          Privacybeleid
        </Link>{' '}
        van toepassing.
      </p>

      <h2 id="eigen-beheer">2. Administratie in eigen beheer</h2>
      <p>FactuurBaas biedt online software waarmee gebruikers facturen kunnen maken en hun administratie kunnen beheren.</p>
      <p>
        Nieuwe administratieve gegevens worden lokaal in de browser verwerkt met behulp van een persoonlijk
        FactuurBaas-bestand. De inhoud van dit bestand wordt niet centraal opgeslagen bij FactuurBaas.
      </p>
      <p>
        De gebruiker bepaalt zelf waar het bestand wordt bewaard en is verantwoordelijk voor het opslaan, beveiligen
        en maken van reservekopieën.
      </p>
      <p>FactuurBaas biedt geen centrale opslag, automatische synchronisatie of online reservekopie van deze administratiebestanden.</p>
      <p>
        Meer informatie is beschikbaar op{' '}
        <Link href="/administratiebestand" className={docLink}>
          Jouw administratiebestand
        </Link>
        .
      </p>
      <p>Deze overeenkomst blijft van toepassing voor zover FactuurBaas daadwerkelijk persoonsgegevens namens de gebruiker verwerkt.</p>

      <h2 id="verwerking">3. Aard, doel en duur van de verwerking</h2>
      <p>De verwerking heeft uitsluitend betrekking op het leveren van de overeengekomen administratieve dienstverlening namens de gebruiker.</p>
      <p>Afhankelijk van de gebruikte functionaliteiten kan dit betrekking hebben op:</p>
      <ul>
        <li>Namen, adressen en contactgegevens.</li>
        <li>Bedrijfsgegevens en bankrekeninggegevens.</li>
        <li>Facturen, offertes en financiële gegevens.</li>
        <li>Urenregistraties, inkomsten en uitgaven.</li>
        <li>Overige administratieve persoonsgegevens die de gebruiker invoert.</li>
      </ul>
      <p>
        De betrokkenen kunnen onder andere klanten, leveranciers, opdrachtgevers, contactpersonen en andere zakelijke
        relaties zijn.
      </p>
      <p>
        De verwerking kan bestaan uit het ontvangen, bewaren, raadplegen, structureren, berekenen, weergeven,
        exporteren en verwijderen van gegevens, voor zover FactuurBaas deze handelingen namens de gebruiker uitvoert.
      </p>
      <p>
        De verwerking duurt zolang dit noodzakelijk is voor de overeengekomen dienstverlening of zolang FactuurBaas
        de betreffende gegevens namens de gebruiker bewaart.
      </p>
      <p>De Dienst is niet specifiek bedoeld voor het verwerken van bijzondere categorieën persoonsgegevens in de zin van artikel 9 AVG.</p>

      <h2 id="verplichtingen">4. Verplichtingen van FactuurBaas</h2>
      <p>Voor zover FactuurBaas optreedt als verwerker:</p>
      <ul>
        <li>
          Verwerkt FactuurBaas persoonsgegevens uitsluitend op basis van gedocumenteerde instructies van de gebruiker,
          waaronder instructies over internationale doorgifte, tenzij toepasselijk Unierecht of lidstatelijk recht
          anders vereist. In dat geval wordt de gebruiker vooraf geïnformeerd, tenzij dit wettelijk verboden is.
        </li>
        <li>Informeert FactuurBaas de gebruiker onmiddellijk wanneer een instructie naar haar oordeel in strijd is met toepasselijke privacywetgeving.</li>
        <li>Zijn bevoegde personen gebonden aan passende geheimhoudingsverplichtingen.</li>
        <li>Treft FactuurBaas passende technische en organisatorische beveiligingsmaatregelen overeenkomstig artikel 32 AVG.</li>
        <li>
          Ondersteunt FactuurBaas de gebruiker voor zover mogelijk bij verzoeken van betrokkenen en bij verplichtingen
          uit de artikelen 32 tot en met 36 AVG, rekening houdend met de aard van de verwerking en de beschikbare
          informatie.
        </li>
        <li>
          Informeert FactuurBaas de gebruiker zonder onredelijke vertraging over inbreuken in verband met
          persoonsgegevens die namens de gebruiker worden verwerkt.
        </li>
        <li>
          Stelt FactuurBaas de informatie beschikbaar die noodzakelijk is om naleving van artikel 28 AVG aan te tonen
          en verleent zij medewerking aan toepasselijke audits en inspecties.
        </li>
      </ul>
      <p>Deze overeenkomst en de instructies die via de Dienst worden gegeven, vormen de gedocumenteerde instructies van de gebruiker.</p>
      <p>
        Meer informatie over beveiliging is beschikbaar op{' '}
        <Link href="/veiligheid" className={docLink}>
          Veiligheid
        </Link>
        .
      </p>

      <h2 id="subverwerkers">5. Technische dienstverleners en subverwerkers</h2>
      <p>De gebruiker verleent algemene schriftelijke toestemming voor het inschakelen van noodzakelijke subverwerkers.</p>
      <p>FactuurBaas maakt gebruik van de volgende technische dienstverleners:</p>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[32rem] border-t border-ink/15 text-left text-[15px]">
          <thead>
            <tr className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-400">
              <th className="py-3 pr-6 font-normal">Dienstverlener</th>
              <th className="py-3 font-normal">Doel</th>
            </tr>
          </thead>
          <tbody>
            {[
              ['Supabase', 'Database, authenticatie en bestandsopslag. Primaire databaseregio: Stockholm, Zweden.'],
              ['Vercel', 'Websitehosting en technische infrastructuur.'],
              ['Google OAuth', 'Authenticatie via Google.'],
              ['Resend', 'Transactionele e-mails. Ingestelde e-mailregio: Ierland.'],
            ].map(([name, purpose]) => (
              <tr key={name} className="border-t border-ink/15">
                <td className="py-3 pr-6 align-top text-ink">{name}</td>
                <td className="py-3 align-top text-ink-500">{purpose}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>Een dienstverlener geldt als subverwerker voor zover deze persoonsgegevens verwerkt die FactuurBaas namens de gebruiker verwerkt.</p>
      <p>
        FactuurBaas legt aan subverwerkers dezelfde toepasselijke gegevensbeschermingsverplichtingen op en blijft
        tegenover de gebruiker verantwoordelijk voor de nakoming daarvan overeenkomstig artikel 28 AVG.
      </p>
      <p>
        Bij voorgenomen toevoeging of vervanging van subverwerkers informeert FactuurBaas de gebruiker vooraf en biedt
        zij gelegenheid om bezwaar te maken.
      </p>
      <p>
        Wanneer persoonsgegevens buiten de Europese Economische Ruimte worden doorgegeven, zorgt FactuurBaas waar
        vereist voor een toepasselijk doorgiftemechanisme en passende waarborgen.
      </p>

      <h2 id="overgang">6. Eerder online opgeslagen administratie</h2>
      <p>
        Administratieve gegevens die vóór de invoering van het persoonlijke administratiebestand centraal bij
        FactuurBaas zijn opgeslagen, blijven tijdelijk beschikbaar voor export en migratie.
      </p>
      <p>Deze overgangsperiode loopt tot en met 28 februari 2027.</p>
      <p>Vanaf 1 maart 2027 begint FactuurBaas met het verwijderen van de eerder online opgeslagen administratie.</p>
      <p>
        De gebruiker kan gedurende de overgangsperiode de beschikbare export- en migratiemogelijkheden gebruiken of
        eerder om verwijdering verzoeken. Vrijwillige verwijdering gebeurt pas nadat het administratiebestand is
        opgeslagen en de gebruiker uitdrukkelijk bevestigt dat het bestand is gecontroleerd. Een download op zich
        verwijdert de gegevens niet.
      </p>
      <p>
        Verwijderde gegevens kunnen gedurende een beperkte periode aanwezig blijven in beveiligde technische back-ups.
        Deze worden verwijderd overeenkomstig de toepasselijke retentieprocedures. Een voltooide verwijdering wordt
        niet ongedaan gemaakt door een back-up terug te zetten.
      </p>
      <p>De verplichtingen uit deze overeenkomst blijven gelden zolang FactuurBaas persoonsgegevens namens de gebruiker verwerkt.</p>

      <h2 id="gebruiker">7. Verantwoordelijkheden van de gebruiker</h2>
      <p>De gebruiker blijft verantwoordelijk voor:</p>
      <ul>
        <li>Het rechtmatig verwerken van persoonsgegevens.</li>
        <li>Het informeren van betrokkenen en behandelen van privacyverzoeken.</li>
        <li>Het beperken van persoonsgegevens tot wat noodzakelijk is.</li>
        <li>Het beveiligen van het eigen account, apparaten en administratiebestanden.</li>
        <li>Het tijdig opslaan van wijzigingen en maken van reservekopieën.</li>
        <li>Het naleven van toepasselijke wettelijke en fiscale bewaartermijnen.</li>
      </ul>
      <p>
        FactuurBaas bewaart geen online reservekopie van nieuwe persoonlijke administratiebestanden en kan een verloren
        lokaal bestand niet vanuit een eigen reservekopie herstellen.
      </p>
      <p>Deze verantwoordelijkheden doen geen afbreuk aan de wettelijke verplichtingen van FactuurBaas.</p>

      <h2 id="beeindiging">8. Beëindiging en aansprakelijkheid</h2>
      <p>
        Na beëindiging van de betreffende verwerking worden persoonsgegevens die FactuurBaas namens de gebruiker
        verwerkt, naar keuze van de gebruiker verwijderd of teruggegeven. Bestaande kopieën worden eveneens
        verwijderd, tenzij toepasselijk Unierecht of lidstatelijk recht verdere bewaring vereist.
      </p>
      <p>Het verwijderen van een FactuurBaas-account verwijdert niet de administratiebestanden die de gebruiker zelf heeft opgeslagen.</p>
      <p>
        Op de aansprakelijkheid van partijen zijn de{' '}
        <Link href="/algemene-voorwaarden" className={docLink}>
          Algemene voorwaarden
        </Link>{' '}
        van toepassing, voor zover wettelijk toegestaan.
      </p>
      <p>Deze overeenkomst beperkt geen rechten of verplichtingen die voortvloeien uit dwingend privacyrecht.</p>
      <p>
        Bij tegenstrijdigheid tussen deze overeenkomst en de Algemene voorwaarden heeft deze overeenkomst voorrang
        voor zover het de verwerking van persoonsgegevens namens de gebruiker betreft.
      </p>

      <h2 id="contact">9. Aanvaarding, wijzigingen en contact</h2>
      <p>Deze verwerkersovereenkomst maakt onderdeel uit van de contractuele afspraken tussen FactuurBaas en de zakelijke gebruiker.</p>
      <p>
        FactuurBaas kan deze overeenkomst aanpassen wanneer wijzigingen in de dienstverlening, technische
        infrastructuur of wetgeving dit noodzakelijk maken.
      </p>
      <p>Bij wezenlijke wijzigingen worden gebruikers op passende wijze geïnformeerd en wordt waar nodig opnieuw instemming gevraagd.</p>
      <p>Voor vragen over deze overeenkomst of het aanvragen van een afzonderlijk ondertekend exemplaar kun je contact opnemen via <MailLink />.</p>
      <p>
        <a href="https://factuurbaas.nl" className={docLink}>
          www.factuurbaas.nl
        </a>
      </p>
    </LegalDocument>
  );
}
