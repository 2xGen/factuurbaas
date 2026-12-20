import { notFound, redirect } from 'next/navigation';
import { articles, REDIRECTED_ARTICLE_SLUGS } from '@/lib/blogData';
import { withBookkeeperCtas } from '@/lib/boekhouderArticleCtas';
import { withMortgageCtas } from '@/lib/mortgageArticleCtas';
import BlogPostClient from './BlogPostClient';
import { siteOpenGraphImages, SITE_OG_IMAGE } from '@/lib/siteOg';
import {
  getHypotheekArticleBreadcrumbs,
  isHypotheekGuideSlug,
} from '@/lib/hypotheekHub';
import {
  getZakelijkeLeaseArticleBreadcrumbs,
  isZakelijkeLeaseGuideSlug,
} from '@/lib/zakelijkeLease';
import {
  getZitArticleBreadcrumbs,
  isZitGuideSlug,
} from '@/lib/zakelijkInternetTelefonie';

// Dynamic to avoid auth/context issues during Vercel static build
export const dynamic = 'force-dynamic';

export async function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }) {
  const resolvedParams = typeof params.then === 'function' ? await params : params;
  const article = articles.find((a) => a.slug === resolvedParams.slug);
  if (!article) return { title: 'Blog | FactuurBaas' };
  const published = article.datePublished ? `${article.datePublished}T12:00:00+01:00` : '';
  const modified = article.dateModified ? `${article.dateModified}T12:00:00+01:00` : published;
  const articleUrl = `https://factuurbaas.nl${article.path || `/blogs/${article.slug}`}`;
  const seoTitle = article.metaTitle || article.title;
  const description = article.metaDescription || article.excerpt;
  const ogImages = article.image?.url
    ? [
        {
          url: article.image.url,
          width: 1200,
          height: 630,
          alt: article.image.alt || seoTitle,
        },
      ]
    : siteOpenGraphImages;
  return {
    title: `${seoTitle} | FactuurBaas`,
    description,
    keywords: article.keywords,
    authors: [{ name: 'FactuurBaas', url: 'https://factuurbaas.nl' }],
    robots: article.draft ? { index: false, follow: true } : { index: true, follow: true },
    openGraph: {
      title: seoTitle,
      description,
      url: articleUrl,
      type: 'article',
      siteName: 'FactuurBaas',
      images: ogImages,
      publishedTime: published,
      modifiedTime: modified,
    },
    twitter: {
      card: 'summary_large_image',
      title: seoTitle,
      description,
      images: [article.image?.url || SITE_OG_IMAGE],
    },
    alternates: { canonical: articleUrl },
  };
}

export default async function BlogPostPage({ params }) {
  const resolvedParams = typeof params.then === 'function' ? await params : params;
  const article = articles.find((a) => a.slug === resolvedParams.slug);
  if (!article) notFound();
  if (article.path) redirect(article.path);
  const relatedLimit =
    isHypotheekGuideSlug(article.slug) ||
    isZakelijkeLeaseGuideSlug(article.slug) ||
    isZitGuideSlug(article.slug)
      ? 6
      : 4;
  const relatedArticles = (article.relatedSlugs?.length
    ? article.relatedSlugs
        .map((slug) => articles.find((a) => a.slug === slug))
        .filter((related) => related && !REDIRECTED_ARTICLE_SLUGS.has(related.slug))
    : articles.filter((a) => a.slug !== article.slug && !REDIRECTED_ARTICLE_SLUGS.has(a.slug)).slice(0, relatedLimit)
  ).slice(0, relatedLimit);

  const breadcrumbItems = isHypotheekGuideSlug(article.slug)
    ? getHypotheekArticleBreadcrumbs(article.title)
    : isZakelijkeLeaseGuideSlug(article.slug)
      ? getZakelijkeLeaseArticleBreadcrumbs(article.title)
    : isZitGuideSlug(article.slug)
      ? getZitArticleBreadcrumbs(article.title)
    : article.breadcrumbLabel
      ? [
          { name: 'Home', href: '/' },
          { name: 'Blogs', href: '/blogs' },
          { name: article.breadcrumbLabel },
        ]
      : null;

  return (
    <BlogPostClient
      article={{ ...article, content: withMortgageCtas(withBookkeeperCtas(article.content, article.slug), article.slug) }}
      relatedArticles={relatedArticles}
      breadcrumbItems={breadcrumbItems}
    />
  );
}
