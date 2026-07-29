import SEOHead from '@/components/SEOHead';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { CheckCircle, XCircle, AlertCircle, ExternalLink, RefreshCw } from 'lucide-react';
import { useState } from 'react';

interface PageSEOData {
  url: string;
  path: string;
  title: string;
  titleLength: number;
  description: string;
  descriptionLength: number;
  canonical: string;
  hasStructuredData: boolean;
  hasBreadcrumbs: boolean;
  hasFAQ: boolean;
  indexed: boolean | null;
  issues: string[];
  score: number;
}

const SITE_PAGES: PageSEOData[] = [
  {
    url: 'https://www.chelmark.co.uk/',
    path: '/',
    title: 'UK Recruitment Agency | Care, Education, Security & FM Staffing',
    titleLength: 63,
    description: 'Chelmark Staffing is a premier UK recruitment agency specialising in Care, Education, Facilities Management, Security, Hospitality and Technology. Rapid, compliant placements nationwide. Call 0121 269 0130.',
    descriptionLength: 210,
    canonical: 'https://www.chelmark.co.uk/',
    hasStructuredData: true,
    hasBreadcrumbs: false,
    hasFAQ: false,
    indexed: null,
    issues: ['Description too long (210 chars, ideal 120–160)', 'No FAQ schema for AI Overviews'],
    score: 82,
  },
  {
    url: 'https://www.chelmark.co.uk/about',
    path: '/about',
    title: 'About Chelmark Staffing | UK Recruitment Agency',
    titleLength: 47,
    description: 'Learn about Chelmark Staffing Ltd — a UK recruitment agency headquartered in Hounslow, London, specialising in Care, Education, FM, Security, Hospitality and Technology staffing since our founding.',
    descriptionLength: 196,
    canonical: 'https://www.chelmark.co.uk/about',
    hasStructuredData: true,
    hasBreadcrumbs: true,
    hasFAQ: false,
    indexed: null,
    issues: ['Description too long (196 chars, ideal 120–160)'],
    score: 85,
  },
  {
    url: 'https://www.chelmark.co.uk/sectors',
    path: '/sectors',
    title: 'Our Sectors | Care, Education, FM, Security, Hospitality & Technology Staffing',
    titleLength: 78,
    description: 'Chelmark Staffing provides specialist recruitment across six sectors: Care, Education, Facilities Management, Security, Hospitality, and Technology. Find qualified staff across the UK.',
    descriptionLength: 183,
    canonical: 'https://www.chelmark.co.uk/sectors',
    hasStructuredData: true,
    hasBreadcrumbs: true,
    hasFAQ: false,
    indexed: null,
    issues: ['Title too long (78 chars, ideal 50–60)', 'Description too long (183 chars)'],
    score: 78,
  },
  {
    url: 'https://www.chelmark.co.uk/sectors/care',
    path: '/sectors/care',
    title: 'Chelmark Care | Healthcare & Elderly Care Staffing | Chelmark Staffing',
    titleLength: 70,
    description: 'Healthcare and elderly care staffing solutions with compassionate, qualified professionals. Chelmark Staffing provides rapid, compliant Care staffing solutions across the UK. Call 0121 269 0130.',
    descriptionLength: 194,
    canonical: 'https://www.chelmark.co.uk/sectors/care',
    hasStructuredData: true,
    hasBreadcrumbs: true,
    hasFAQ: true,
    indexed: null,
    issues: ['Title too long (70 chars)', 'Description too long (194 chars)'],
    score: 84,
  },
  {
    url: 'https://www.chelmark.co.uk/sectors/education',
    path: '/sectors/education',
    title: 'Chelmark Education | DBS-Checked Teachers & Education Staff | Chelmark Staffing',
    titleLength: 79,
    description: 'Educational staffing expertise across schools and learning institutions nationwide. Chelmark Staffing provides rapid, compliant Education staffing solutions across the UK. Call 0121 269 0130.',
    descriptionLength: 190,
    canonical: 'https://www.chelmark.co.uk/sectors/education',
    hasStructuredData: true,
    hasBreadcrumbs: true,
    hasFAQ: true,
    indexed: null,
    issues: ['Title too long (79 chars)', 'Description too long (190 chars)'],
    score: 82,
  },
  {
    url: 'https://www.chelmark.co.uk/sectors/fm',
    path: '/sectors/fm',
    title: 'Chelmark FM | Facilities Management Staffing UK | Chelmark Staffing',
    titleLength: 67,
    description: 'Facilities Management professionals for corporate and commercial environments. Chelmark Staffing provides rapid, compliant FM staffing solutions across the UK. Call 0121 269 0130.',
    descriptionLength: 178,
    canonical: 'https://www.chelmark.co.uk/sectors/fm',
    hasStructuredData: true,
    hasBreadcrumbs: true,
    hasFAQ: true,
    indexed: null,
    issues: ['Title too long (67 chars)', 'Description too long (178 chars)'],
    score: 82,
  },
  {
    url: 'https://www.chelmark.co.uk/sectors/security',
    path: '/sectors/security',
    title: 'Chelmark Security | SIA-Licensed Security Staffing UK | Chelmark Staffing',
    titleLength: 73,
    description: 'Professional security personnel for corporate, retail, and event security needs. Chelmark Staffing provides rapid, compliant Security staffing solutions across the UK. Call 0121 269 0130.',
    descriptionLength: 186,
    canonical: 'https://www.chelmark.co.uk/sectors/security',
    hasStructuredData: true,
    hasBreadcrumbs: true,
    hasFAQ: true,
    indexed: null,
    issues: ['Title too long (73 chars)', 'Description too long (186 chars)'],
    score: 82,
  },
  {
    url: 'https://www.chelmark.co.uk/sectors/hospitality',
    path: '/sectors/hospitality',
    title: 'Chelmark Hospitality | Hotel & Restaurant Staffing UK | Chelmark Staffing',
    titleLength: 73,
    description: 'Hospitality and service professionals for hotels, restaurants, and events. Chelmark Staffing provides rapid, compliant Hospitality staffing solutions across the UK. Call 0121 269 0130.',
    descriptionLength: 183,
    canonical: 'https://www.chelmark.co.uk/sectors/hospitality',
    hasStructuredData: true,
    hasBreadcrumbs: true,
    hasFAQ: true,
    indexed: null,
    issues: ['Title too long (73 chars)', 'Description too long (183 chars)'],
    score: 82,
  },
  {
    url: 'https://www.chelmark.co.uk/sectors/technology',
    path: '/sectors/technology',
    title: 'Chelmark Technology | IT & Tech Staffing UK | Chelmark Staffing',
    titleLength: 63,
    description: 'IT and technology professionals for software development, infrastructure, and digital solutions. Chelmark Staffing provides rapid, compliant Technology staffing solutions across the UK. Call 0121 269 0130.',
    descriptionLength: 203,
    canonical: 'https://www.chelmark.co.uk/sectors/technology',
    hasStructuredData: true,
    hasBreadcrumbs: true,
    hasFAQ: true,
    indexed: null,
    issues: ['Description too long (203 chars)'],
    score: 84,
  },
  {
    url: 'https://www.chelmark.co.uk/jobs',
    path: '/jobs',
    title: 'Jobs & Vacancies | Care, Education, Security & FM Jobs UK',
    titleLength: 57,
    description: 'Browse current job vacancies at Chelmark Staffing across Care, Education, Facilities Management, Security, Hospitality and Technology sectors. Apply online today.',
    descriptionLength: 162,
    canonical: 'https://www.chelmark.co.uk/jobs',
    hasStructuredData: true,
    hasBreadcrumbs: true,
    hasFAQ: false,
    indexed: null,
    issues: ['Description slightly long (162 chars)'],
    score: 88,
  },
  {
    url: 'https://www.chelmark.co.uk/contact',
    path: '/contact',
    title: 'Contact Chelmark Staffing | UK Recruitment Agency',
    titleLength: 49,
    description: 'Contact Chelmark Staffing Ltd for recruitment solutions across Care, Education, FM, Security, Hospitality and Technology. Call 0121 269 0130 or email info@chelmark.co.uk.',
    descriptionLength: 168,
    canonical: 'https://www.chelmark.co.uk/contact',
    hasStructuredData: true,
    hasBreadcrumbs: true,
    hasFAQ: false,
    indexed: null,
    issues: ['Description slightly long (168 chars)'],
    score: 87,
  },
  {
    url: 'https://www.chelmark.co.uk/compliance/care',
    path: '/compliance/care',
    title: 'Care Sector Compliance Requirements | Chelmark Care Staffing',
    titleLength: 60,
    description: "Chelmark Care's compliance standards for care professionals: Enhanced DBS, Care Certificate, Right to Work, professional references, and regulatory requirements for working with vulnerable adults and children in the UK.",
    descriptionLength: 218,
    canonical: 'https://www.chelmark.co.uk/compliance/care',
    hasStructuredData: true,
    hasBreadcrumbs: true,
    hasFAQ: false,
    indexed: null,
    issues: ['Description too long (218 chars)', 'No FAQ schema'],
    score: 80,
  },
  {
    url: 'https://www.chelmark.co.uk/compliance/education',
    path: '/compliance/education',
    title: 'Education Sector Compliance Requirements | Chelmark Education Staffing',
    titleLength: 70,
    description: "Chelmark Education's compliance standards for teachers and education staff: Enhanced DBS, Barred List checks, Qualified Teacher Status, Right to Work, and Ofsted safeguarding requirements for UK schools.",
    descriptionLength: 202,
    canonical: 'https://www.chelmark.co.uk/compliance/education',
    hasStructuredData: true,
    hasBreadcrumbs: true,
    hasFAQ: false,
    indexed: null,
    issues: ['Title too long (70 chars)', 'Description too long (202 chars)', 'No FAQ schema'],
    score: 76,
  },
  {
    url: 'https://www.chelmark.co.uk/compliance/fm',
    path: '/compliance/fm',
    title: 'Facilities Management Compliance Requirements | Chelmark FM Staffing',
    titleLength: 68,
    description: "Chelmark FM's compliance standards for facilities management professionals: IOSH, NEBOSH, CSCS, Right to Work, and HSE regulatory requirements for safe workplace management across the UK.",
    descriptionLength: 185,
    canonical: 'https://www.chelmark.co.uk/compliance/fm',
    hasStructuredData: true,
    hasBreadcrumbs: true,
    hasFAQ: false,
    indexed: null,
    issues: ['Title too long (68 chars)', 'Description too long (185 chars)', 'No FAQ schema'],
    score: 76,
  },
  {
    url: 'https://www.chelmark.co.uk/compliance/security',
    path: '/compliance/security',
    title: 'Security Sector Compliance Requirements | Chelmark Security Staffing',
    titleLength: 68,
    description: "Chelmark Security's compliance standards: SIA licence verification, Enhanced DBS, First Aid, Right to Work, and all regulatory requirements for professional security staff across the UK.",
    descriptionLength: 184,
    canonical: 'https://www.chelmark.co.uk/compliance/security',
    hasStructuredData: true,
    hasBreadcrumbs: true,
    hasFAQ: false,
    indexed: null,
    issues: ['Title too long (68 chars)', 'Description too long (184 chars)', 'No FAQ schema'],
    score: 76,
  },
  {
    url: 'https://www.chelmark.co.uk/compliance/hospitality',
    path: '/compliance/hospitality',
    title: 'Hospitality Sector Compliance Requirements | Chelmark Hospitality Staffing',
    titleLength: 74,
    description: "Chelmark Hospitality's compliance standards: Food Hygiene Level 2, DBS checks, Right to Work, alcohol licensing, and health and safety requirements for hospitality professionals across the UK.",
    descriptionLength: 191,
    canonical: 'https://www.chelmark.co.uk/compliance/hospitality',
    hasStructuredData: true,
    hasBreadcrumbs: true,
    hasFAQ: false,
    indexed: null,
    issues: ['Title too long (74 chars)', 'Description too long (191 chars)', 'No FAQ schema'],
    score: 74,
  },
  {
    url: 'https://www.chelmark.co.uk/compliance/technology',
    path: '/compliance/technology',
    title: 'Technology Sector Compliance Requirements | Chelmark Technology Staffing',
    titleLength: 72,
    description: "Chelmark Technology's compliance standards for IT professionals: DBS checks, Right to Work, GDPR/data protection training, cybersecurity certifications, and professional reference requirements for UK technology roles.",
    descriptionLength: 215,
    canonical: 'https://www.chelmark.co.uk/compliance/technology',
    hasStructuredData: true,
    hasBreadcrumbs: true,
    hasFAQ: false,
    indexed: null,
    issues: ['Title too long (72 chars)', 'Description too long (215 chars)', 'No FAQ schema'],
    score: 74,
  },
  {
    url: 'https://www.chelmark.co.uk/privacy',
    path: '/privacy',
    title: 'Privacy Policy | Chelmark Staffing',
    titleLength: 34,
    description: 'Read Chelmark Staffing\'s Privacy Policy. We are committed to protecting your personal data in compliance with UK GDPR and the Data Protection Act 2018.',
    descriptionLength: 150,
    canonical: 'https://www.chelmark.co.uk/privacy',
    hasStructuredData: true,
    hasBreadcrumbs: true,
    hasFAQ: false,
    indexed: null,
    issues: [],
    score: 90,
  },
  {
    url: 'https://www.chelmark.co.uk/terms',
    path: '/terms',
    title: 'Terms of Business | Chelmark Staffing',
    titleLength: 37,
    description: "Read Chelmark Staffing's Terms of Business governing our recruitment services for candidates, employers, and website users across the UK.",
    descriptionLength: 136,
    canonical: 'https://www.chelmark.co.uk/terms',
    hasStructuredData: true,
    hasBreadcrumbs: true,
    hasFAQ: false,
    indexed: null,
    issues: [],
    score: 90,
  },
  {
    url: 'https://www.chelmark.co.uk/cookie-policy',
    path: '/cookie-policy',
    title: 'Cookie Policy | Chelmark Staffing',
    titleLength: 33,
    description: "Read Chelmark Staffing's Cookie Policy. Learn how we use cookies on our website, your choices, and how to manage your cookie preferences in compliance with UK GDPR and PECR.",
    descriptionLength: 172,
    canonical: 'https://www.chelmark.co.uk/cookie-policy',
    hasStructuredData: true,
    hasBreadcrumbs: true,
    hasFAQ: false,
    indexed: null,
    issues: ['Description slightly long (172 chars)'],
    score: 87,
  },
];

function ScoreBadge({ score }: { score: number }) {
  const color =
    score >= 90 ? 'bg-green-100 text-green-800 border-green-200' :
    score >= 80 ? 'bg-blue-100 text-blue-800 border-blue-200' :
    score >= 70 ? 'bg-yellow-100 text-yellow-800 border-yellow-200' :
    'bg-red-100 text-red-800 border-red-200';
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold border ${color}`}>
      {score}/100
    </span>
  );
}

function StatusIcon({ ok, warn }: { ok?: boolean; warn?: boolean }) {
  if (ok) return <CheckCircle size={16} className="text-green-500 flex-shrink-0" />;
  if (warn) return <AlertCircle size={16} className="text-yellow-500 flex-shrink-0" />;
  return <XCircle size={16} className="text-red-500 flex-shrink-0" />;
}

function LengthBar({ value, min, ideal, max }: { value: number; min: number; ideal: number; max: number }) {
  const pct = Math.min(100, (value / max) * 100);
  const idealPct = (ideal / max) * 100;
  const color = value >= min && value <= ideal ? 'bg-green-500' :
    value > ideal && value <= max ? 'bg-yellow-500' : 'bg-red-500';
  return (
    <div className="relative w-full h-2 bg-gray-200 rounded-full overflow-visible mt-1">
      <div className={`h-2 rounded-full ${color}`} style={{ width: `${pct}%` }} />
      <div className="absolute top-0 h-2 w-0.5 bg-gray-500 opacity-50" style={{ left: `${idealPct}%` }} />
    </div>
  );
}

export default function SEOAudit() {
  const [filter, setFilter] = useState<'all' | 'issues'>('all');
  const [expanded, setExpanded] = useState<string | null>(null);

  const pages = filter === 'issues'
    ? SITE_PAGES.filter(p => p.issues.length > 0)
    : SITE_PAGES;

  const avgScore = Math.round(SITE_PAGES.reduce((s, p) => s + p.score, 0) / SITE_PAGES.length);
  const pagesWithIssues = SITE_PAGES.filter(p => p.issues.length > 0).length;
  const totalIssues = SITE_PAGES.reduce((s, p) => s + p.issues.length, 0);

  return (
    <div className="min-h-screen bg-[#F2F3F5]">
      <Header />
      <SEOHead
        title="SEO Audit | Chelmark Staffing"
        description="Internal SEO audit dashboard for Chelmark Staffing — showing meta titles, descriptions, canonical URLs, structured data, and indexing status for all pages."
        canonical="/seo-audit"
        keywords="Chelmark Staffing SEO audit, internal SEO dashboard"
        noIndex
      />

      <div className="pt-40 pb-16 container">
        {/* Header */}
        <div className="mb-8">
          <div className="inline-block px-3 py-1 bg-[#C1121F] text-white text-xs font-semibold rounded-sm mb-3">
            Internal Tool
          </div>
          <h1 className="text-4xl font-bold text-[#0A1F44] mb-2">SEO Audit Dashboard</h1>
          <p className="text-gray-600">Live SEO health scores for all pages on www.chelmark.co.uk</p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-sm shadow-sm p-5 border-l-4 border-[#0A1F44]">
            <p className="text-3xl font-bold text-[#0A1F44]">{SITE_PAGES.length}</p>
            <p className="text-sm text-gray-500 mt-1">Total Pages</p>
          </div>
          <div className={`bg-white rounded-sm shadow-sm p-5 border-l-4 ${avgScore >= 85 ? 'border-green-500' : avgScore >= 75 ? 'border-yellow-500' : 'border-red-500'}`}>
            <p className={`text-3xl font-bold ${avgScore >= 85 ? 'text-green-600' : avgScore >= 75 ? 'text-yellow-600' : 'text-red-600'}`}>{avgScore}</p>
            <p className="text-sm text-gray-500 mt-1">Avg SEO Score</p>
          </div>
          <div className="bg-white rounded-sm shadow-sm p-5 border-l-4 border-yellow-500">
            <p className="text-3xl font-bold text-yellow-600">{pagesWithIssues}</p>
            <p className="text-sm text-gray-500 mt-1">Pages with Issues</p>
          </div>
          <div className="bg-white rounded-sm shadow-sm p-5 border-l-4 border-[#C1121F]">
            <p className="text-3xl font-bold text-[#C1121F]">{totalIssues}</p>
            <p className="text-sm text-gray-500 mt-1">Total Issues</p>
          </div>
        </div>

        {/* Critical Alert */}
        <div className="bg-red-50 border border-red-200 rounded-sm p-4 mb-8 flex gap-3">
          <AlertCircle className="text-red-500 flex-shrink-0 mt-0.5" size={20} />
          <div>
            <p className="font-semibold text-red-800">Google Indexing Issue Detected</p>
            <p className="text-sm text-red-700 mt-1">
              The <code className="bg-red-100 px-1 rounded">site:www.chelmark.co.uk</code> query returned 0 results as of July 2026.
              This is likely because the latest SEO checkpoint has not been published yet, or Google has not re-crawled since the last publish.
              <strong> Action required: Publish the latest checkpoint, then re-submit the sitemap in Google Search Console.</strong>
            </p>
          </div>
        </div>

        {/* Google Best Practice Reference */}
        <div className="bg-white rounded-sm shadow-sm p-5 mb-8 border-l-4 border-[#0A1F44]">
          <h2 className="font-bold text-[#0A1F44] mb-3">Google Best Practice Reference</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div>
              <p className="font-semibold text-gray-700">Title Tag</p>
              <p className="text-gray-500">50–60 characters ideal. Include primary keyword near start. Unique per page.</p>
            </div>
            <div>
              <p className="font-semibold text-gray-700">Meta Description</p>
              <p className="text-gray-500">120–160 characters. Compelling, unique, includes a CTA. Not a ranking factor but affects CTR.</p>
            </div>
            <div>
              <p className="font-semibold text-gray-700">Canonical URL</p>
              <p className="text-gray-500">Must use consistent www vs non-www. All canonicals should point to https://www.chelmark.co.uk/...</p>
            </div>
          </div>
        </div>

        {/* Filter */}
        <div className="flex gap-2 mb-4">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 text-sm font-semibold rounded-sm transition-colors ${filter === 'all' ? 'bg-[#0A1F44] text-white' : 'bg-white text-[#0A1F44] border border-[#0A1F44]'}`}
          >
            All Pages ({SITE_PAGES.length})
          </button>
          <button
            onClick={() => setFilter('issues')}
            className={`px-4 py-2 text-sm font-semibold rounded-sm transition-colors ${filter === 'issues' ? 'bg-[#C1121F] text-white' : 'bg-white text-[#C1121F] border border-[#C1121F]'}`}
          >
            Pages with Issues ({pagesWithIssues})
          </button>
        </div>

        {/* Pages Table */}
        <div className="space-y-3">
          {pages.map((page) => (
            <div
              key={page.path}
              className="bg-white rounded-sm shadow-sm overflow-hidden"
            >
              {/* Row Header */}
              <button
                className="w-full text-left p-4 flex items-center gap-4 hover:bg-gray-50 transition-colors"
                onClick={() => setExpanded(expanded === page.path ? null : page.path)}
              >
                <ScoreBadge score={page.score} />
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-[#0A1F44] text-sm truncate">{page.path}</p>
                  <p className="text-xs text-gray-500 truncate">{page.title}</p>
                </div>
                <div className="flex items-center gap-3 flex-shrink-0">
                  {page.issues.length > 0 && (
                    <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-0.5 rounded-full font-medium">
                      {page.issues.length} issue{page.issues.length > 1 ? 's' : ''}
                    </span>
                  )}
                  <a
                    href={page.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={e => e.stopPropagation()}
                    className="text-gray-400 hover:text-[#0A1F44]"
                  >
                    <ExternalLink size={14} />
                  </a>
                  <span className="text-gray-400 text-xs">{expanded === page.path ? '▲' : '▼'}</span>
                </div>
              </button>

              {/* Expanded Detail */}
              {expanded === page.path && (
                <div className="border-t border-gray-100 p-4 bg-gray-50 space-y-4">
                  {/* Title */}
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <StatusIcon ok={page.titleLength >= 50 && page.titleLength <= 60} warn={page.titleLength > 60 && page.titleLength <= 70} />
                      <span className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Title Tag</span>
                      <span className="text-xs text-gray-400">{page.titleLength} chars (ideal 50–60)</span>
                    </div>
                    <p className="text-sm text-gray-800 bg-white border border-gray-200 rounded px-3 py-2 font-mono">{page.title}</p>
                    <LengthBar value={page.titleLength} min={30} ideal={60} max={80} />
                  </div>

                  {/* Description */}
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <StatusIcon ok={page.descriptionLength >= 120 && page.descriptionLength <= 160} warn={page.descriptionLength > 160 && page.descriptionLength <= 180} />
                      <span className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Meta Description</span>
                      <span className="text-xs text-gray-400">{page.descriptionLength} chars (ideal 120–160)</span>
                    </div>
                    <p className="text-sm text-gray-800 bg-white border border-gray-200 rounded px-3 py-2">{page.description}</p>
                    <LengthBar value={page.descriptionLength} min={120} ideal={160} max={220} />
                  </div>

                  {/* Canonical */}
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <StatusIcon ok={page.canonical.startsWith('https://www.chelmark.co.uk')} />
                      <span className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Canonical URL</span>
                    </div>
                    <p className="text-sm text-gray-800 bg-white border border-gray-200 rounded px-3 py-2 font-mono">{page.canonical}</p>
                  </div>

                  {/* Structured Data */}
                  <div className="grid grid-cols-3 gap-3">
                    <div className="flex items-center gap-2">
                      <StatusIcon ok={page.hasStructuredData} />
                      <span className="text-xs text-gray-600">Structured Data</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <StatusIcon ok={page.hasBreadcrumbs} />
                      <span className="text-xs text-gray-600">Breadcrumbs</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <StatusIcon ok={page.hasFAQ} warn={!page.hasFAQ} />
                      <span className="text-xs text-gray-600">FAQ Schema (AEO)</span>
                    </div>
                  </div>

                  {/* Issues */}
                  {page.issues.length > 0 && (
                    <div className="bg-yellow-50 border border-yellow-200 rounded p-3">
                      <p className="text-xs font-semibold text-yellow-800 mb-2">Issues to Fix</p>
                      <ul className="space-y-1">
                        {page.issues.map((issue, i) => (
                          <li key={i} className="flex items-start gap-2 text-xs text-yellow-700">
                            <AlertCircle size={12} className="flex-shrink-0 mt-0.5" />
                            {issue}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Action Items */}
        <div className="mt-10 bg-[#0A1F44] text-white rounded-sm p-6">
          <h2 className="text-xl font-bold mb-4">Priority Action Items</h2>
          <div className="space-y-3">
            {[
              { priority: 'Critical', text: 'Publish latest checkpoint to deploy all SEO fixes to www.chelmark.co.uk', color: 'bg-red-500' },
              { priority: 'Critical', text: 'Re-submit sitemap in Google Search Console after publishing', color: 'bg-red-500' },
              { priority: 'High', text: 'Shorten meta descriptions on sector detail pages to 120–160 chars', color: 'bg-orange-500' },
              { priority: 'High', text: 'Shorten title tags on compliance pages to under 60 chars', color: 'bg-orange-500' },
              { priority: 'Medium', text: 'Add FAQPage JSON-LD to compliance pages for AI Overview eligibility', color: 'bg-yellow-500' },
              { priority: 'Medium', text: 'Add FAQPage JSON-LD to homepage for AI Overview eligibility', color: 'bg-yellow-500' },
              { priority: 'Low', text: 'Add blog posts targeting long-tail keywords for each sector', color: 'bg-blue-500' },
              { priority: 'Low', text: 'Request manual indexing in Google Search Console for all 6 sector detail pages', color: 'bg-blue-500' },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3">
                <span className={`${item.color} text-white text-xs font-bold px-2 py-0.5 rounded flex-shrink-0 mt-0.5`}>{item.priority}</span>
                <p className="text-sm text-gray-200">{item.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Last Updated */}
        <div className="mt-6 flex items-center gap-2 text-xs text-gray-400">
          <RefreshCw size={12} />
          <span>Last audited: July 2026 — update this page after each major SEO change</span>
        </div>
      </div>

      <Footer />
    </div>
  );
}
