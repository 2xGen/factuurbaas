import { ArrowRight, Check } from 'lucide-react';
import TrackedLink from '@/components/analytics/TrackedLink';

const CARDS = [
  {
    id: 'bookkeeper',
    eyebrow: 'Boekhouding',
    title: 'Meer ondernemen. Minder boekhouden.',
    body: 'Vind een boekhouder die past bij jouw onderneming en besteed je administratie met een gerust hart uit.',
    points: ["Voor zzp'ers en het mkb", 'Ook als je wilt overstappen', 'Gratis en vrijblijvend aanvragen'],
    href: '/boekhouder-vinden',
    label: 'Vind jouw boekhouder',
    partner: 'In samenwerking met WRKD',
  },
  {
    id: 'mortgage',
    eyebrow: 'Hypotheken',
    title: 'Ondernemer én huiseigenaar worden.',
    body: 'Ontdek jouw hypotheekmogelijkheden als zelfstandig ondernemer, ook bij wisselende inkomsten.',
    points: ['Voor starters en ervaren ondernemers', 'Onafhankelijk hypotheekadvies', 'Vrijblijvend kennismaken'],
    href: '/hypotheek-zzp',
    label: 'Ontdek jouw mogelijkheden',
    partner: 'In samenwerking met Haruna',
  },
];

export default function HomeCommercialSection() {
  return (
    <section className="border-t border-ink/10 bg-paper text-ink" aria-labelledby="home-commercial-heading">
      <div className="container mx-auto px-4 py-16 sm:px-6 sm:py-20 lg:py-24">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ember">Meer dan alleen factureren</p>
        <h2
          id="home-commercial-heading"
          className="mt-4 max-w-[16ch] font-display text-[2.2rem] font-normal leading-[1.05] tracking-[-0.03em] sm:text-5xl"
        >
          Jij onderneemt. Wij helpen je verder.
        </h2>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-500 sm:text-lg">
          Of je nu tijd wilt besparen op je boekhouding, wilt groeien met je onderneming of een eigen woning wilt
          kopen. Ontdek de mogelijkheden via onze samenwerkingspartners.
        </p>

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {CARDS.map((card) => (
            <article
              key={card.href}
              className="flex h-full flex-col rounded-2xl border border-ink/10 bg-white p-6 shadow-paper sm:p-8"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ember">{card.eyebrow}</p>
              <h3 className="mt-3 font-display text-[1.7rem] font-normal leading-tight tracking-[-0.02em] text-ink">
                {card.title}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-500">{card.body}</p>
              <ul className="mt-5 space-y-2">
                {card.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-ink-700">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-ember" strokeWidth={2} />
                    {point}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-7">
                <TrackedLink
                  href={card.href}
                  event="service_selection_click"
                  properties={{
                    placement: 'homepage_commercial',
                    service: card.id,
                    destination: card.href,
                  }}
                  className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-ink px-6 text-[15px] font-medium text-white transition-colors hover:bg-ink-950"
                >
                  {card.label}
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </TrackedLink>
                <p className="mt-3 text-sm text-ink-500">{card.partner}</p>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-8 max-w-3xl text-sm leading-relaxed text-ink-500">
          FactuurBaas kan een vergoeding ontvangen voor het doorverwijzen van aanvragen.
        </p>
      </div>
    </section>
  );
}
