// Central SEO helpers: site URL + JSON-LD structured data (SEO / AEO / GEO)
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://energetica-me.com").replace(/\/$/, "");
export const SITE_NAME = "Energetica";

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  description:
    "Energetica provides solar energy solutions, maintenance contracts, technical consultancy and renewable energy services across Lebanon.",
  email: "support@energetica-me.com",
  telephone: "+961 6 610061",
  areaServed: { "@type": "Country", name: "Lebanon" },
  knowsAbout: ["Solar energy", "Photovoltaic systems", "Renewable energy", "Maintenance contracts", "Technical consultancy"],
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: SITE_NAME,
  url: SITE_URL,
  publisher: { "@id": `${SITE_URL}/#organization` },
  inLanguage: ["en", "ar"],
};
