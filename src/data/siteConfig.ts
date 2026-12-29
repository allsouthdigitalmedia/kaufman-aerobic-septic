// Centralized site configuration for Kaufman County Aerobic Septic.
// Every phone link, form, canonical URL, sitemap, and JSON-LD schema reads from this file.

export const siteConfig = {
  domain: "https://kaufmanaerobicseptic.com",
  brandName: "Kaufman County Aerobic Septic",
  phoneDisplay: "(469) 369-1961",
  phoneHref: "tel:+14693691961",
  web3formsKey: "3eacecab-876a-43d0-ba8e-da4881973ac3",
  email: "leads@kaufmanaerobicseptic.com",
  serviceCounty: "Kaufman County, TX",
  primaryCities: ["Forney", "Terrell", "Crandall", "Kaufman"],
  extendedCommunities: [
    "Forney",
    "Terrell",
    "Crandall",
    "Kaufman",
    "Heartland",
    "Combine",
    "Mabank",
    "Kemp",
    "Scurry",
    "Elmo",
  ],
  hoursText: "Mon–Sat 7:00 AM – 7:00 PM · Urgent Alarm Line Available Daily",
  geo: {
    region: "TX",
    county: "Kaufman County",
    latitude: 32.5887,
    longitude: -96.3089,
  },
} as const;

export function buildCanonical(pathname: string): string {
  const cleanDomain = siteConfig.domain.replace(/\/+$/, "");
  if (!pathname || pathname === "/") {
    return `${cleanDomain}/`;
  }
  const normalized = pathname.startsWith("/") ? pathname : `/${pathname}`;
  const withTrailingSlash = normalized.endsWith("/") ? normalized : `${normalized}/`;
  return `${cleanDomain}${withTrailingSlash}`;
}
