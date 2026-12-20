import HypotheekHubContent from '@/components/blogs/HypotheekHubContent';
import {
  HYPOTHEEK_HUB_EXCERPT,
  HYPOTHEEK_HUB_FAQS,
  HYPOTHEEK_HUB_H1,
  HYPOTHEEK_HUB_IMAGE,
  HYPOTHEEK_HUB_META_DESCRIPTION,
  HYPOTHEEK_HUB_PATH,
  HYPOTHEEK_HUB_SEO_TITLE,
  getHypotheekHubBreadcrumbs,
  getHypotheekHubSections,
} from '@/lib/hypotheekHub';

const PAGE_URL = `https://factuurbaas.nl${HYPOTHEEK_HUB_PATH}`;

const hubOgImages = [
  {
    url: HYPOTHEEK_HUB_IMAGE.url,
    width: 1200,
    height: 630,
    alt: HYPOTHEEK_HUB_IMAGE.alt,
  },
];

export const metadata = {
  title: `${HYPOTHEEK_HUB_SEO_TITLE} | FactuurBaas`,
  description: HYPOTHEEK_HUB_META_DESCRIPTION,
  keywords:
    "hypotheek als zzp'er, hypotheek zzp, hypotheek voor zzp'ers, hypotheek ondernemer, hypotheek berekenen zzp, toetsinkomen zzp, jaarcijfers hypotheek zzp",
  openGraph: {
    title: HYPOTHEEK_HUB_SEO_TITLE,
    description: HYPOTHEEK_HUB_META_DESCRIPTION,
    url: PAGE_URL,
    type: 'website',
    siteName: 'FactuurBaas',
    images: hubOgImages,
  },
  twitter: {
    card: 'summary_large_image',
    title: HYPOTHEEK_HUB_SEO_TITLE,
    description: HYPOTHEEK_HUB_META_DESCRIPTION,
    images: [HYPOTHEEK_HUB_IMAGE.url],
  },
  alternates: { canonical: PAGE_URL },
};

export default function HypotheekAlsZzperHubPage() {
  const sections = getHypotheekHubSections();
  const allGuides = sections.flatMap((s) => s.articles);
  const crumbs = getHypotheekHubBreadcrumbs();

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.href
        ? `https://factuurbaas.nl${item.href}`
        : PAGE_URL,
    })),
  };

  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: HYPOTHEEK_HUB_H1,
    description: HYPOTHEEK_HUB_EXCERPT,
    url: PAGE_URL,
    image: HYPOTHEEK_HUB_IMAGE.url,
    isPartOf: { '@type': 'WebSite', name: 'FactuurBaas', url: 'https://factuurbaas.nl' },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: allGuides.map((article, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: article.cardTitle || article.title,
        url: `https://factuurbaas.nl/blogs/${article.slug}`,
      })),
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: HYPOTHEEK_HUB_FAQS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <HypotheekHubContent />
    </>
  );
}
