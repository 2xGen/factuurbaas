import { getArticleHref, publishedArticles as articles } from '@/lib/blogData';
import { guides, REDIRECTED_GUIDE_SLUGS } from '@/lib/guideData';
import { getAllTemplateSlugs } from '@/lib/templateLandingPages';
import { getAllVoorbeeldSlugs } from '@/lib/voorbeeldLandingPages';
import { getAllOfferteVoorbeeldSlugs } from '@/lib/offerteVoorbeeldLandingPages';

export const SITEMAP_BASE_URL = 'https://factuurbaas.nl';

export function getSitemapEntries() {
  const staticPages = [
    { url: SITEMAP_BASE_URL, lastModified: new Date('2026-12-20'), changeFrequency: 'daily', priority: 1 },
    { url: `${SITEMAP_BASE_URL}/create-invoice`, lastModified: new Date('2026-07-09'), changeFrequency: 'monthly', priority: 0.9 },
    { url: `${SITEMAP_BASE_URL}/factuur-maken`, lastModified: new Date('2026-08-02'), changeFrequency: 'weekly', priority: 0.95 },
    { url: `${SITEMAP_BASE_URL}/factuur-maken/zzp`, lastModified: new Date('2026-08-02'), changeFrequency: 'monthly', priority: 0.85 },
    { url: `${SITEMAP_BASE_URL}/factuur-maken/zonder-kvk`, lastModified: new Date('2026-08-02'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITEMAP_BASE_URL}/factuur-maken/particulier`, lastModified: new Date('2026-08-02'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITEMAP_BASE_URL}/waarom-gratis`, lastModified: new Date('2026-08-02'), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITEMAP_BASE_URL}/veiligheid`, lastModified: new Date('2026-10-07'), changeFrequency: 'yearly', priority: 0.4 },
    { url: `${SITEMAP_BASE_URL}/administratiebestand`, lastModified: new Date('2026-12-02'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITEMAP_BASE_URL}/verwerkersovereenkomst`, lastModified: new Date('2026-10-18'), changeFrequency: 'yearly', priority: 0.3 },
    { url: `${SITEMAP_BASE_URL}/template`, lastModified: new Date('2026-07-09'), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITEMAP_BASE_URL}/factuur-template`, lastModified: new Date('2026-07-09'), changeFrequency: 'weekly', priority: 0.85 },
    { url: `${SITEMAP_BASE_URL}/offerte-template`, lastModified: new Date('2026-07-09'), changeFrequency: 'weekly', priority: 0.85 },
    { url: `${SITEMAP_BASE_URL}/voorbeeld`, lastModified: new Date('2026-07-09'), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITEMAP_BASE_URL}/factuur-voorbeeld`, lastModified: new Date('2026-07-09'), changeFrequency: 'weekly', priority: 0.85 },
    { url: `${SITEMAP_BASE_URL}/offerte-voorbeeld`, lastModified: new Date('2026-07-09'), changeFrequency: 'weekly', priority: 0.85 },
    { url: `${SITEMAP_BASE_URL}/tools`, lastModified: new Date('2026-07-09'), changeFrequency: 'weekly', priority: 0.8 },
    { url: `${SITEMAP_BASE_URL}/tools/btw-calculator`, lastModified: new Date('2026-07-09'), changeFrequency: 'monthly', priority: 0.85 },
    { url: `${SITEMAP_BASE_URL}/tools/offerte-maker`, lastModified: new Date('2026-09-10'), changeFrequency: 'monthly', priority: 0.85 },
    { url: `${SITEMAP_BASE_URL}/tools/uurtarief-calculator`, lastModified: new Date('2026-07-09'), changeFrequency: 'monthly', priority: 0.85 },
    { url: `${SITEMAP_BASE_URL}/tools/uurtarief-naar-inkomen`, lastModified: new Date('2026-07-10'), changeFrequency: 'monthly', priority: 0.85 },
    { url: `${SITEMAP_BASE_URL}/tools/factuurnummer-generator`, lastModified: new Date('2026-07-10'), changeFrequency: 'monthly', priority: 0.85 },
    { url: `${SITEMAP_BASE_URL}/tools/marge-calculator`, lastModified: new Date('2026-07-10'), changeFrequency: 'monthly', priority: 0.85 },
    { url: `${SITEMAP_BASE_URL}/tools/betaaltermijn-calculator`, lastModified: new Date('2026-07-10'), changeFrequency: 'monthly', priority: 0.85 },
    { url: `${SITEMAP_BASE_URL}/tools/kor-calculator`, lastModified: new Date('2026-09-03'), changeFrequency: 'monthly', priority: 0.85 },
    { url: `${SITEMAP_BASE_URL}/tools/boekhoudprogramma-check`, lastModified: new Date('2026-09-05'), changeFrequency: 'monthly', priority: 0.85 },
    { url: `${SITEMAP_BASE_URL}/tools/boekhouding-uitbesteden-calculator`, lastModified: new Date('2026-10-18'), changeFrequency: 'monthly', priority: 0.85 },
    { url: `${SITEMAP_BASE_URL}/tools/boekhouder-kosten-calculator`, lastModified: new Date('2026-11-26'), changeFrequency: 'monthly', priority: 0.85 },
    { url: `${SITEMAP_BASE_URL}/boekhouden`, lastModified: new Date('2026-10-18'), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITEMAP_BASE_URL}/boekhoudprogramma-vergelijken`, lastModified: new Date('2026-10-13'), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITEMAP_BASE_URL}/zakelijke-lease-vergelijken`, lastModified: new Date('2026-10-13'), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITEMAP_BASE_URL}/zakelijk-internet-telefonie`, lastModified: new Date('2026-10-13'), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITEMAP_BASE_URL}/zakelijk-internet`, lastModified: new Date('2026-10-13'), changeFrequency: 'weekly', priority: 0.85 },
    { url: `${SITEMAP_BASE_URL}/zakelijk-sim-only`, lastModified: new Date('2026-10-13'), changeFrequency: 'weekly', priority: 0.85 },
    { url: `${SITEMAP_BASE_URL}/tools/factuur-maken`, lastModified: new Date('2026-09-15'), changeFrequency: 'weekly', priority: 0.95 },
    { url: `${SITEMAP_BASE_URL}/hypotheek-zzp`, lastModified: new Date('2026-12-20'), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITEMAP_BASE_URL}/tools/hypotheek-berekenen-zzp`, lastModified: new Date('2026-09-15'), changeFrequency: 'monthly', priority: 0.85 },
    { url: `${SITEMAP_BASE_URL}/tools/aov-zzp`, lastModified: new Date('2026-09-18'), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITEMAP_BASE_URL}/tools/aov-berekenen-zzp`, lastModified: new Date('2026-09-18'), changeFrequency: 'monthly', priority: 0.85 },
    { url: `${SITEMAP_BASE_URL}/uitgaven-bijhouden`, lastModified: new Date('2026-09-19'), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITEMAP_BASE_URL}/premium`, lastModified: new Date('2026-02-05'), changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITEMAP_BASE_URL}/gidsen`, lastModified: new Date('2026-09-05'), changeFrequency: 'weekly', priority: 0.8 },
    { url: `${SITEMAP_BASE_URL}/blogs`, lastModified: new Date('2026-09-05'), changeFrequency: 'weekly', priority: 0.8 },
    { url: `${SITEMAP_BASE_URL}/blogs/hypotheek-als-zzper`, lastModified: new Date('2026-12-20'), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITEMAP_BASE_URL}/2xgen`, lastModified: new Date('2026-02-05'), changeFrequency: 'monthly', priority: 0.5 },
    { url: `${SITEMAP_BASE_URL}/privacybeleid`, lastModified: new Date('2026-10-18'), changeFrequency: 'yearly', priority: 0.3 },
    { url: `${SITEMAP_BASE_URL}/algemene-voorwaarden`, lastModified: new Date('2026-10-18'), changeFrequency: 'yearly', priority: 0.3 },
  ];

  const blogPages = articles.map((article) => ({
    url: `${SITEMAP_BASE_URL}${getArticleHref(article)}`,
    lastModified: article.dateModified ? new Date(article.dateModified) : new Date(article.datePublished || '2026-02-05'),
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  const guidePages = guides.filter((guide) => !REDIRECTED_GUIDE_SLUGS.has(guide.slug)).map((guide) => ({
    url: `${SITEMAP_BASE_URL}/gidsen/${guide.slug}`,
    lastModified: guide.dateModified ? new Date(guide.dateModified) : new Date(guide.datePublished || '2026-07-15'),
    changeFrequency: 'monthly',
    priority: 0.75,
  }));

  const templatePages = getAllTemplateSlugs().map((slug) => ({
    url: `${SITEMAP_BASE_URL}/factuur-template/${slug}`,
    lastModified: new Date('2026-07-09'),
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  const voorbeeldPages = getAllVoorbeeldSlugs().map((slug) => ({
    url: `${SITEMAP_BASE_URL}/factuur-voorbeeld/${slug}`,
    lastModified: new Date('2026-07-09'),
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  const offerteVoorbeeldPages = getAllOfferteVoorbeeldSlugs().map((slug) => ({
    url: `${SITEMAP_BASE_URL}/offerte-voorbeeld/${slug}`,
    lastModified: new Date('2026-07-09'),
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  return [...staticPages, ...templatePages, ...voorbeeldPages, ...offerteVoorbeeldPages, ...guidePages, ...blogPages];
}
