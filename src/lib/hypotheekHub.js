import { articles } from '@/lib/blogData';

export const HYPOTHEEK_HUB_PATH = '/blogs/hypotheek-als-zzper';
export const HYPOTHEEK_HUB_TITLE = "Hypotheek als zzp'er";
export const HYPOTHEEK_HUB_H1 = "Hypotheek als zzp'er in 2027";
export const HYPOTHEEK_HUB_SEO_TITLE = 'Hypotheek ZZP 2027: Berekenen, Voorwaarden & Advies';
export const HYPOTHEEK_HUB_META_DESCRIPTION =
  "Een hypotheek als zzp'er? Bereken je maximale hypotheek, ontdek welk inkomen meetelt en welke voorwaarden gelden. Vraag vrijblijvend hypotheekadvies aan.";
export const HYPOTHEEK_HUB_EXCERPT =
  "Alles over een hypotheek als zzp'er: berekenen, toetsinkomen, jaarcijfers, voorwaarden en persoonlijk hypotheekadvies voor ondernemers.";

export const HYPOTHEEK_HUB_IMAGE = {
  url: 'https://mtadtabmwahpxmpquovg.supabase.co/storage/v1/object/public/Factuurbaas/Hypotheek%20als%20zzper.jpg',
  alt: "Hypotheek als zzp'er: overzicht van inkomen, cijfers, berekenen en advies.",
};

/** All detailed guides in the hypotheek cluster (excludes the hub itself). */
export const HYPOTHEEK_GUIDE_SLUGS = [
  'hypotheek-als-zzper-hoe-werkt-het',
  'welk-inkomen-telt-voor-hypotheek-als-zzper',
  'winst-uit-onderneming-voor-hypotheek',
  'hypotheek-voor-startende-zzpers',
  'hypotheek-met-eenmanszaak',
];

export const HYPOTHEEK_HUB_SECTIONS = [
  {
    id: 'berekenen',
    title: 'Hypotheek berekenen en aanvragen',
    slugs: ['hypotheek-als-zzper-hoe-werkt-het'],
    cards: {
      'hypotheek-als-zzper-hoe-werkt-het': {
        title: "Hypotheek als zzp'er: hoe werkt het?",
        description: 'Ontdek hoe een hypotheekaanvraag werkt en waar geldverstrekkers op letten.',
      },
    },
  },
  {
    id: 'inkomen',
    title: 'Ondernemersinkomen en winst',
    slugs: [
      'welk-inkomen-telt-voor-hypotheek-als-zzper',
      'winst-uit-onderneming-voor-hypotheek',
    ],
    cards: {
      'welk-inkomen-telt-voor-hypotheek-als-zzper': {
        title: "Welk inkomen telt voor een hypotheek als zzp'er?",
        description: 'Ontdek hoe je ondernemersinkomen en toetsinkomen worden vastgesteld.',
      },
      'winst-uit-onderneming-voor-hypotheek': {
        title: 'Winst uit onderneming voor hypotheek',
        description: 'Lees hoe je winst wordt beoordeeld bij een hypotheekaanvraag.',
      },
    },
  },
  {
    id: 'starters',
    title: 'Startende ondernemers en voorwaarden',
    slugs: [
      'hypotheek-voor-startende-zzpers',
    ],
    cards: {
      'hypotheek-voor-startende-zzpers': {
        title: "Hypotheek voor startende zzp'ers",
        description: 'Ontdek je hypotheekmogelijkheden als je nog geen drie jaar ondernemer bent.',
      },
    },
  },
  {
    id: 'advies',
    title: 'Rechtsvorm en hypotheekadvies',
    slugs: ['hypotheek-met-eenmanszaak'],
    cards: {
      'hypotheek-met-eenmanszaak': {
        title: 'Hypotheek met een eigen bedrijf',
        description: 'Ontdek hoe je inkomen uit een eenmanszaak wordt beoordeeld.',
      },
    },
  },
];

export const HYPOTHEEK_HUB_FAQS = [
  {
    question: 'Kan ik als zzp\'er een huis kopen?',
    answer: 'Ja. Ook zelfstandig ondernemers kunnen onder voorwaarden een hypotheek afsluiten.',
  },
  {
    question: "Hoeveel hypotheek kan ik krijgen als zzp'er?",
    answer:
      'Dat hangt af van je toetsinkomen, hypotheekrente, financiële verplichtingen, woningwaarde en eventueel partnerinkomen.',
  },
  {
    question: 'Moet ik drie jaar ondernemer zijn voor een hypotheek?',
    answer:
      'Nee. Drie jaar ondernemerschap is geen algemene eis. Voor de NHG-Inkomensverklaring Ondernemer geldt minimaal twaalf maanden ondernemerschap.',
  },
  {
    question: 'Wordt mijn hypotheek berekend op basis van omzet of winst?',
    answer:
      'Bij een eenmanszaak vormt de winst uit onderneming een belangrijke basis. Het uiteindelijke toetsinkomen wordt vastgesteld volgens de toepasselijke beoordelingsvoorwaarden.',
  },
  {
    question: "Kan ik als zzp'er een hypotheek met NHG krijgen?",
    answer:
      'Ja, mits je voldoet aan de voorwaarden van Nationale Hypotheek Garantie. Bekijk de actuele voorwaarden op NHG.nl.',
  },
  {
    question: 'Kan ik samen met mijn partner in loondienst een hypotheek krijgen?',
    answer:
      'Ja, onder voorwaarden. Zowel het inkomen uit loondienst als het geaccepteerde ondernemersinkomen kan worden meegenomen.',
  },
  {
    question: 'Is hypotheekadvies aanvragen via FactuurBaas gratis?',
    answer:
      'Ja. Je kunt gratis en vrijblijvend een aanvraag indienen. Eventuele kosten voor verdere advisering worden rechtstreeks met Haruna besproken.',
  },
];

export function isHypotheekGuideSlug(slug) {
  return HYPOTHEEK_GUIDE_SLUGS.includes(slug);
}

export function getHypotheekGuideArticles() {
  return HYPOTHEEK_GUIDE_SLUGS.map((slug) => articles.find((a) => a.slug === slug)).filter(Boolean);
}

export function getHypotheekHubSections() {
  return HYPOTHEEK_HUB_SECTIONS.map((section) => ({
    ...section,
    articles: section.slugs
      .map((slug) => {
        const article = articles.find((a) => a.slug === slug);
        if (!article) return null;
        const card = section.cards?.[slug];
        return {
          ...article,
          cardTitle: card?.title || article.title,
          cardDescription: card?.description || article.excerpt,
        };
      })
      .filter(Boolean),
  }));
}

/** Visual + JSON-LD trail for the hub page. */
export function getHypotheekHubBreadcrumbs() {
  return [
    { name: 'Home', href: '/' },
    { name: 'Hypotheek', href: '/blogs?pillar=hypotheek' },
    { name: HYPOTHEEK_HUB_TITLE },
  ];
}

/** Visual + JSON-LD trail for hypotheek detail articles. */
export function getHypotheekArticleBreadcrumbs(articleTitle) {
  return [
    { name: 'FactuurBaas', href: '/' },
    { name: 'Hypotheek', href: '/blogs?pillar=hypotheek' },
    { name: HYPOTHEEK_HUB_TITLE, href: HYPOTHEEK_HUB_PATH },
    { name: articleTitle },
  ];
}
