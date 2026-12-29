import { siteConfig, buildCanonical } from "./siteConfig";
import type { FaqItem } from "./faqData";

export function buildLocalBusinessSchema(pagePath = "/") {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${siteConfig.domain}/#localbusiness`,
    name: siteConfig.brandName,
    url: buildCanonical(pagePath),
    telephone: siteConfig.phoneDisplay,
    email: siteConfig.email,
    priceRange: "$$",
    description:
      "Aerobic septic installation, emergency alarm repair, mandatory lifetime maintenance contracts, 4-month TCEQ inspections, and real estate septic inspections across Kaufman County, TX.",
    areaServed: [
      {
        "@type": "AdministrativeArea",
        name: siteConfig.serviceCounty,
      },
      ...siteConfig.extendedCommunities.map((city) => ({
        "@type": "City",
        name: `${city}, TX`,
      })),
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Kaufman",
      addressRegion: siteConfig.geo.region,
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: siteConfig.geo.latitude,
      longitude: siteConfig.geo.longitude,
    },
  };
}

export function buildServiceSchema(params: {
  name: string;
  description: string;
  path: string;
  areaServed?: string[];
  serviceType?: string;
}) {
  const areas = params.areaServed ?? [...siteConfig.extendedCommunities];
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: params.name,
    serviceType: params.serviceType ?? params.name,
    description: params.description,
    url: buildCanonical(params.path),
    provider: {
      "@type": "LocalBusiness",
      "@id": `${siteConfig.domain}/#localbusiness`,
      name: siteConfig.brandName,
      telephone: siteConfig.phoneDisplay,
      url: `${siteConfig.domain}/`,
    },
    areaServed: areas.map((place) => ({
      "@type": "Place",
      name: place.includes("TX") ? place : `${place}, TX`,
    })),
  };
}

export function buildFaqSchema(faqs: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
