import React from "react";
import HeroSection from "@/components/landing/page/sections/HeroSection";
import HomeCommercialSection from "@/components/landing/page/sections/HomeCommercialSection";
import HomeInvoiceSection from "@/components/landing/page/sections/HomeInvoiceSection";
import DashboardMockupSection from "@/components/landing/page/sections/DashboardMockupSection";
import HomePrivacySection from "@/components/landing/page/sections/HomePrivacySection";
import HomeToolsSection from "@/components/landing/page/sections/HomeToolsSection";
import CallToActionSection from "@/components/landing/page/sections/CallToActionSection";
import SeoIndexSection from "@/components/landing/page/sections/SeoIndexSection";
import EFactuurHomeSection from "@/components/landing/page/sections/EFactuurHomeSection";
import { siteOpenGraphImages, SITE_OG_IMAGE } from '@/lib/siteOg';

export const metadata = {
  title: 'Gratis Factuur Maken Zonder Account | FactuurBaas',
  description:
    'Maak gratis een professionele factuur zonder account of abonnement. Download als PDF of UBL/XML en beheer je administratie in eigen beheer met FactuurBaas.',
  keywords:
    'gratis factuur maken, factuur maken gratis, factuur maken zonder account, online factuur maken, gratis factuurprogramma, factuurprogramma voor zzp, factuurprogramma zonder abonnement, online factureren',
  openGraph: {
    title: 'Gratis Factuur Maken Zonder Account | FactuurBaas',
    description:
      'Maak gratis een professionele factuur zonder account of abonnement. Download als PDF of UBL/XML en beheer je administratie in eigen beheer.',
    url: 'https://factuurbaas.nl',
    type: 'website',
    images: siteOpenGraphImages,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Gratis Factuur Maken Zonder Account | FactuurBaas',
    description:
      'Maak gratis een professionele factuur zonder account of abonnement. Download als PDF of UBL/XML.',
    images: [SITE_OG_IMAGE],
  },
  alternates: { canonical: 'https://factuurbaas.nl' },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <HomeCommercialSection />
      <HomeInvoiceSection />
      <DashboardMockupSection />
      <HomeToolsSection />
      <HomePrivacySection />
      <SeoIndexSection />
      <EFactuurHomeSection />
      <CallToActionSection />
    </>
  );
}
