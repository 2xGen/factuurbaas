import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const STEPS = [
  ['Openen', 'Open je persoonlijke FactuurBaas-bestand of begin een nieuwe administratie.'],
  ['Werken', 'Maak facturen, beheer klanten en werk je administratie bij.'],
  ['Opslaan', 'Sla je bijgewerkte administratiebestand op en bepaal zelf waar je het bewaart.'],
];

export default function HomePrivacySection() {
  return (
    <section className="border-t border-ink/10 bg-paper text-ink">
      <div className="container mx-auto px-4 pb-6 pt-16 sm:px-6 sm:pb-8 sm:pt-24">
        <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ember">Privacyvriendelijk factureren</p>
            <h2 className="mt-4 max-w-[12ch] font-display text-[2.2rem] font-normal leading-[1.05] tracking-[-0.03em] sm:text-5xl">
              Jouw administratie. Jouw gegevens. <em className="text-ink-700">Jouw controle.</em>
            </h2>
          </div>
          <div className="space-y-4 text-base leading-relaxed text-ink-500 lg:pt-8">
          <p>
            In een tijd waarin we regelmatig horen over datalekken en gestolen persoonsgegevens, kiezen wij bewust
            voor een andere aanpak.
          </p>
          <p>Waarom zouden wij jouw volledige administratie centraal bewaren als dat niet nodig is?</p>
          <p>
            Met FactuurBaas beheer je jouw administratie in een eigen bestand. Je opent het wanneer je wilt werken en
            slaat je wijzigingen zelf op.
          </p>
          <p>
            Nieuwe facturen, klantgegevens en financiële gegevens uit je administratiebestand worden niet op onze
            servers opgeslagen.
          </p>
          <p className="font-display text-2xl font-normal leading-tight text-ink">
            Wij bieden de software. Jij beheert je administratie.
          </p>
          </div>
        </div>
        <Link
          href="/administratiebestand"
          className="group mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-ink px-6 text-[15px] font-medium text-white hover:bg-ink-950"
        >
          Ontdek hoe het werkt
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
        <ol className="mt-8 grid border-t border-ink/15 md:grid-cols-3">
          {STEPS.map(([title, text]) => (
            <li key={title} className="border-b border-ink/15 py-6 md:px-6 md:first:pl-0 md:last:pr-0">
              <h3 className="font-display text-[1.45rem] font-normal">{title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-500">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
