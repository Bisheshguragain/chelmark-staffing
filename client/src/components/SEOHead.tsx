import { Helmet } from 'react-helmet-async';

const SITE_NAME = 'Chelmark Staffing';
const BASE_URL = 'https://chelmark.co.uk';
const DEFAULT_OG_IMAGE = `${BASE_URL}/chelmark-logo.png`;

interface BreadcrumbItem {
  name: string;
  url: string;
}

interface FAQItem {
  question: string;
  answer: string;
}

interface SEOHeadProps {
  /** Page title — will be appended with " | Chelmark Staffing" unless noSuffix is true */
  title: string;
  /** Whether to suppress the site name suffix */
  noSuffix?: boolean;
  /** Meta description — 150–160 chars ideal */
  description: string;
  /** Canonical path, e.g. "/sectors/care" — BASE_URL is prepended automatically */
  canonical: string;
  /** Open Graph image URL — defaults to logo */
  ogImage?: string;
  /** Open Graph type — defaults to "website" */
  ogType?: string;
  /** Breadcrumb trail for BreadcrumbList JSON-LD */
  breadcrumbs?: BreadcrumbItem[];
  /** FAQ items for FAQPage JSON-LD (AEO) */
  faqs?: FAQItem[];
  /** Additional raw JSON-LD objects to inject */
  jsonLd?: object[];
  /** Keywords meta tag */
  keywords?: string;
  /** Set to true to add noindex,nofollow robots meta tag (for internal/utility pages) */
  noIndex?: boolean;
}

export default function SEOHead({
  title,
  noSuffix = false,
  description,
  canonical,
  ogImage = DEFAULT_OG_IMAGE,
  ogType = 'website',
  breadcrumbs,
  faqs,
  jsonLd = [],
  keywords,
  noIndex = false,
}: SEOHeadProps) {
  const fullTitle = noSuffix ? title : `${title} | ${SITE_NAME}`;
  const canonicalUrl = `${BASE_URL}${canonical}`;

  const breadcrumbSchema =
    breadcrumbs && breadcrumbs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: breadcrumbs.map((item, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: item.name,
            item: `${BASE_URL}${item.url}`,
          })),
        }
      : null;

  const faqSchema =
    faqs && faqs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        }
      : null;

  const allSchemas = [
    ...(breadcrumbSchema ? [breadcrumbSchema] : []),
    ...(faqSchema ? [faqSchema] : []),
    ...jsonLd,
  ];

  return (
    <Helmet>
      {/* Primary */}
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {noIndex && <meta name="robots" content="noindex,nofollow" />}
      {keywords && <meta name="keywords" content={keywords} />}
      <link rel="canonical" href={canonicalUrl} />

      {/* Open Graph */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:locale" content="en_GB" />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
      <meta name="twitter:site" content="@chelmarkstaff" />

      {/* Geo / Language */}
      <meta name="geo.region" content="GB" />
      <meta name="geo.placename" content="Hounslow, London" />
      <meta name="language" content="en-GB" />

      {/* JSON-LD Structured Data */}
      {allSchemas.map((schema, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  );
}
