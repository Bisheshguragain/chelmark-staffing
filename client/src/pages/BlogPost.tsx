import { useParams, Link } from 'wouter';
import { useState, useEffect, useRef } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SEOHead from '@/components/SEOHead';
import { getBlogPost, getRelatedPosts, BLOG_CATEGORIES, type BlogCategory } from '@/data/blogPosts';
import { Clock, Calendar, ArrowLeft, ArrowRight, Tag, ChevronRight, BookOpen, Share2, List } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

// ─── Category Badge ────────────────────────────────────────────────────────────
function CategoryBadge({ category }: { category: BlogCategory }) {
  const cat = BLOG_CATEGORIES[category];
  return (
    <span className={`inline-block px-3 py-1 rounded-sm text-xs font-semibold ${cat.color}`}>
      {cat.label}
    </span>
  );
}

// ─── TOC Item type ─────────────────────────────────────────────────────────────
interface TocItem {
  id: string;
  text: string;
  level: number;
}

// ─── Extract headings from markdown ───────────────────────────────────────────
function extractToc(markdown: string): TocItem[] {
  const lines = markdown.split('\n');
  const items: TocItem[] = [];
  lines.forEach(line => {
    const h2 = line.match(/^## (.+)/);
    const h3 = line.match(/^### (.+)/);
    if (h2) {
      const text = h2[1].trim();
      const id = text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      items.push({ id, text, level: 2 });
    } else if (h3) {
      const text = h3[1].trim();
      const id = text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      items.push({ id, text, level: 3 });
    }
  });
  return items;
}

// ─── Custom heading renderer that adds IDs for TOC linking ────────────────────
function slugify(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

const markdownComponents = {
  h2: ({ children }: { children?: React.ReactNode }) => {
    const text = String(children ?? '');
    const id = slugify(text);
    return (
      <h2 id={id} className="text-2xl md:text-3xl font-bold text-[#0A1F44] mt-12 mb-5 pb-3 border-b-2 border-gray-100 scroll-mt-32">
        {children}
      </h2>
    );
  },
  h3: ({ children }: { children?: React.ReactNode }) => {
    const text = String(children ?? '');
    const id = slugify(text);
    return (
      <h3 id={id} className="text-xl font-bold text-[#0A1F44] mt-8 mb-3 scroll-mt-32">
        {children}
      </h3>
    );
  },
  h4: ({ children }: { children?: React.ReactNode }) => (
    <h4 className="text-lg font-semibold text-[#0A1F44] mt-6 mb-2">{children}</h4>
  ),
  p: ({ children }: { children?: React.ReactNode }) => (
    <p className="text-gray-700 leading-8 mb-5 text-base md:text-[17px]">{children}</p>
  ),
  ul: ({ children }: { children?: React.ReactNode }) => (
    <ul className="space-y-2 mb-6 pl-0">{children}</ul>
  ),
  ol: ({ children }: { children?: React.ReactNode }) => (
    <ol className="space-y-2 mb-6 pl-0 list-decimal list-inside">{children}</ol>
  ),
  li: ({ children }: { children?: React.ReactNode }) => (
    <li className="flex gap-3 text-gray-700 text-base md:text-[17px] leading-7">
      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#C1121F] flex-shrink-0" />
      <span>{children}</span>
    </li>
  ),
  strong: ({ children }: { children?: React.ReactNode }) => (
    <strong className="font-semibold text-[#0A1F44]">{children}</strong>
  ),
  a: ({ href, children }: { href?: string; children?: React.ReactNode }) => (
    <a href={href} className="text-[#C1121F] font-medium underline underline-offset-2 hover:text-red-700 transition-colors" target={href?.startsWith('http') ? '_blank' : undefined} rel={href?.startsWith('http') ? 'noopener noreferrer' : undefined}>
      {children}
    </a>
  ),
  blockquote: ({ children }: { children?: React.ReactNode }) => (
    <blockquote className="border-l-4 border-[#C1121F] bg-[#F2F3F5] pl-5 pr-4 py-4 my-6 rounded-r-sm">
      <div className="text-gray-700 italic text-base md:text-[17px] leading-7">{children}</div>
    </blockquote>
  ),
  table: ({ children }: { children?: React.ReactNode }) => (
    <div className="overflow-x-auto my-8 rounded-sm shadow-sm border border-gray-200">
      <table className="w-full text-sm border-collapse">{children}</table>
    </div>
  ),
  thead: ({ children }: { children?: React.ReactNode }) => (
    <thead className="bg-[#0A1F44] text-white">{children}</thead>
  ),
  th: ({ children }: { children?: React.ReactNode }) => (
    <th className="px-4 py-3 text-left font-semibold text-sm">{children}</th>
  ),
  td: ({ children }: { children?: React.ReactNode }) => (
    <td className="px-4 py-3 border-b border-gray-100 text-gray-700">{children}</td>
  ),
  tr: ({ children }: { children?: React.ReactNode }) => (
    <tr className="even:bg-gray-50 hover:bg-blue-50/30 transition-colors">{children}</tr>
  ),
  code: ({ inline, children }: { inline?: boolean; children?: React.ReactNode }) =>
    inline ? (
      <code className="bg-gray-100 text-[#C1121F] px-1.5 py-0.5 rounded text-sm font-mono">{children}</code>
    ) : (
      <pre className="bg-gray-900 text-gray-100 rounded-sm p-4 overflow-x-auto my-6 text-sm font-mono leading-relaxed">
        <code>{children}</code>
      </pre>
    ),
  hr: () => <hr className="my-10 border-gray-200" />,
};

// ─── Share button ──────────────────────────────────────────────────────────────
function ShareButton({ title, url }: { title: string; url: string }) {
  const [copied, setCopied] = useState(false);
  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({ title, url });
    } else {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };
  return (
    <button
      onClick={handleShare}
      className="flex items-center gap-2 text-sm text-gray-500 hover:text-[#C1121F] transition-colors"
      aria-label="Share this article"
    >
      <Share2 size={14} />
      {copied ? 'Copied!' : 'Share'}
    </button>
  );
}

// ─── Main BlogPost component ───────────────────────────────────────────────────
export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const post = getBlogPost(slug || '');
  const [activeId, setActiveId] = useState('');
  const [tocOpen, setTocOpen] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  const toc = post ? extractToc(post.content) : [];

  // Track active heading for TOC highlight
  useEffect(() => {
    if (!post || toc.length === 0) return;
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: '-80px 0px -70% 0px' }
    );
    toc.forEach(item => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [post, toc]);

  if (!post) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <div className="container py-48 text-center">
          <BookOpen size={48} className="text-gray-300 mx-auto mb-4" />
          <h1 className="text-3xl font-bold text-[#0A1F44] mb-4">Article Not Found</h1>
          <p className="text-gray-600 mb-8">The article you are looking for does not exist or has been moved.</p>
          <Link href="/blog">
            <span className="inline-flex items-center gap-2 px-6 py-3 bg-[#0A1F44] text-white font-semibold rounded-sm hover:bg-[#C1121F] transition-colors cursor-pointer">
              <ArrowLeft size={16} /> Back to Blog
            </span>
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const related = getRelatedPosts(post, 3);

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.metaDescription,
    author: { '@type': 'Organization', name: post.author, url: 'https://www.chelmark.co.uk' },
    publisher: {
      '@type': 'Organization',
      name: 'Chelmark Staffing',
      logo: { '@type': 'ImageObject', url: 'https://www.chelmark.co.uk/chelmark-logo.png' },
    },
    datePublished: post.publishedAt,
    dateModified: post.updatedAt || post.publishedAt,
    url: `https://www.chelmark.co.uk/blog/${post.slug}`,
    mainEntityOfPage: { '@type': 'WebPage', '@id': `https://www.chelmark.co.uk/blog/${post.slug}` },
    keywords: post.tags.join(', '),
  };

  const sectorLabel = post.sector === 'fm'
    ? 'Facilities Management'
    : post.sector
      ? post.sector.charAt(0).toUpperCase() + post.sector.slice(1)
      : null;

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <SEOHead
        title={post.metaTitle}
        noSuffix
        description={post.metaDescription}
        canonical={`/blog/${post.slug}`}
        ogType="article"
        keywords={`UK recruitment agency, staffing agency UK, Chelmark Staffing, ${post.tags.join(', ')}`}
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Blog', url: '/blog' },
          { name: post.title, url: `/blog/${post.slug}` },
        ]}
        jsonLd={[articleSchema]}
      />

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="pt-48 md:pt-52 pb-14 bg-gradient-to-br from-[#0A1F44] via-[#0d2a5c] to-[#1A1A1A] text-white relative overflow-hidden">
        {/* Decorative accent */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#C1121F] opacity-5 rounded-full -mr-48 -mt-48 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-white opacity-3 rounded-full -ml-32 -mb-32 pointer-events-none" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-1.5 text-xs text-gray-400 mb-6" aria-label="Breadcrumb">
            <Link href="/"><span className="hover:text-white cursor-pointer transition-colors">Home</span></Link>
            <ChevronRight size={12} className="text-gray-600" />
            <Link href="/blog"><span className="hover:text-white cursor-pointer transition-colors">Blog</span></Link>
            <ChevronRight size={12} className="text-gray-600" />
            <span className="text-gray-300 truncate max-w-sm">{post.title}</span>
          </nav>

          {/* Badges */}
          <div className="flex flex-wrap gap-2 mb-5">
            <CategoryBadge category={post.category} />
            {sectorLabel && (
              <span className="inline-block px-3 py-1 rounded-sm text-xs font-semibold bg-[#C1121F] text-white">
                {sectorLabel}
              </span>
            )}
            {post.featured && (
              <span className="inline-block px-3 py-1 rounded-sm text-xs font-semibold bg-white/20 text-white border border-white/30">
                Featured
              </span>
            )}
          </div>

          {/* Title */}
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-6 max-w-4xl">
            {post.title}
          </h1>

          {/* Meta row */}
          <div className="flex flex-wrap items-center gap-5 text-sm text-gray-300">
            <span className="flex items-center gap-1.5">
              <Calendar size={14} className="text-gray-400" />
              {new Date(post.publishedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
            </span>
            {post.updatedAt && (
              <span className="text-gray-400 text-xs">
                Updated {new Date(post.updatedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
              </span>
            )}
            <span className="flex items-center gap-1.5">
              <Clock size={14} className="text-gray-400" />
              {post.readTime} min read
            </span>
            <span className="text-gray-400">By {post.author}</span>
          </div>
        </div>
      </section>

      {/* ── Body ─────────────────────────────────────────────────────────── */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="flex gap-12 items-start">

          {/* ── Article (main column) ──────────────────────────────────── */}
          <article className="flex-1 min-w-0" ref={contentRef}>

            {/* Mobile TOC toggle */}
            {toc.length > 0 && (
              <div className="xl:hidden mb-8 border border-gray-200 rounded-sm overflow-hidden">
                <button
                  onClick={() => setTocOpen(!tocOpen)}
                  className="w-full flex items-center justify-between px-4 py-3 bg-[#F2F3F5] text-[#0A1F44] font-semibold text-sm"
                  aria-expanded={tocOpen}
                >
                  <span className="flex items-center gap-2"><List size={14} /> Table of Contents</span>
                  <ChevronRight size={14} className={`transition-transform ${tocOpen ? 'rotate-90' : ''}`} />
                </button>
                {tocOpen && (
                  <nav className="px-4 py-3 bg-white space-y-1">
                    {toc.map(item => (
                      <a
                        key={item.id}
                        href={`#${item.id}`}
                        onClick={() => setTocOpen(false)}
                        className={`block text-sm py-1 transition-colors ${item.level === 3 ? 'pl-4 text-gray-500 hover:text-[#C1121F]' : 'text-[#0A1F44] font-medium hover:text-[#C1121F]'}`}
                      >
                        {item.text}
                      </a>
                    ))}
                  </nav>
                )}
              </div>
            )}

            {/* Excerpt / lead */}
            <div className="bg-gradient-to-r from-[#F2F3F5] to-white border-l-4 border-[#C1121F] pl-6 pr-5 py-5 rounded-r-sm mb-10">
              <p className="text-gray-700 leading-8 font-medium text-base md:text-[17px]">{post.excerpt}</p>
            </div>

            {/* Markdown body */}
            <div className="blog-content">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={markdownComponents as any}
              >
                {post.content}
              </ReactMarkdown>
            </div>

            {/* Tags */}
            <div className="mt-12 pt-6 border-t border-gray-200 flex items-center gap-2 flex-wrap">
              <Tag size={14} className="text-gray-400 flex-shrink-0" />
              {post.tags.map(tag => (
                <span key={tag} className="px-3 py-1 bg-gray-100 text-gray-600 text-xs rounded-sm hover:bg-gray-200 transition-colors">
                  {tag}
                </span>
              ))}
              <div className="ml-auto">
                <ShareButton title={post.title} url={`https://www.chelmark.co.uk/blog/${post.slug}`} />
              </div>
            </div>

            {/* Author card */}
            <div className="mt-10 flex items-start gap-4 p-6 bg-[#F2F3F5] rounded-sm border border-gray-200">
              <div className="w-12 h-12 rounded-full bg-[#0A1F44] flex items-center justify-center flex-shrink-0">
                <span className="text-white font-bold text-lg">C</span>
              </div>
              <div>
                <p className="font-bold text-[#0A1F44] text-sm">{post.author}</p>
                <p className="text-gray-500 text-xs mb-2">{post.authorRole}</p>
                <p className="text-gray-600 text-sm leading-relaxed">
                  The Chelmark Staffing team brings decades of combined experience across Care, Education, Facilities Management, Security, Hospitality, and Technology recruitment in the UK.
                </p>
              </div>
            </div>

            {/* CTA block */}
            <div className="mt-10 bg-gradient-to-br from-[#0A1F44] to-[#0d2a5c] text-white rounded-sm p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#C1121F] opacity-10 rounded-full -mr-16 -mt-16 pointer-events-none" />
              <div className="relative z-10">
                <p className="text-[#C1121F] text-xs font-semibold uppercase tracking-widest mb-2">Staffing Support</p>
                <h3 className="text-2xl font-bold mb-3">Need qualified staff fast?</h3>
                <p className="text-gray-300 text-sm leading-relaxed mb-6 max-w-lg">
                  Our specialist teams can source compliant, vetted professionals across all six sectors — often within 24 hours. Get in touch today.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Link href="/contact">
                    <span className="inline-block px-6 py-3 bg-[#C1121F] text-white font-semibold rounded-sm hover:bg-red-700 transition-colors cursor-pointer text-sm">
                      Contact Us
                    </span>
                  </Link>
                  {post.sector && (
                    <Link href={`/sectors/${post.sector}`}>
                      <span className="inline-block px-6 py-3 border border-white/40 text-white font-semibold rounded-sm hover:bg-white hover:text-[#0A1F44] transition-colors cursor-pointer text-sm">
                        {sectorLabel} Staffing →
                      </span>
                    </Link>
                  )}
                </div>
              </div>
            </div>

            {/* Related posts */}
            {related.length > 0 && (
              <div className="mt-14">
                <h2 className="text-xl font-bold text-[#0A1F44] mb-6 pb-3 border-b border-gray-200">Related Articles</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
                  {related.map(rel => (
                    <Link key={rel.slug} href={`/blog/${rel.slug}`}>
                      <article className="group cursor-pointer bg-white border border-gray-200 rounded-sm p-5 hover:border-[#C1121F] hover:shadow-md transition-all duration-200 h-full flex flex-col">
                        <div className="mb-3">
                          <CategoryBadge category={rel.category} />
                        </div>
                        <h3 className="text-sm font-bold text-[#0A1F44] group-hover:text-[#C1121F] transition-colors leading-snug mb-3 flex-1">
                          {rel.title}
                        </h3>
                        <div className="flex items-center gap-2 text-xs text-gray-400 mt-auto">
                          <Clock size={10} />
                          <span>{rel.readTime} min read</span>
                          <span>·</span>
                          <span>{new Date(rel.publishedAt).toLocaleDateString('en-GB', { month: 'short', year: 'numeric' })}</span>
                        </div>
                      </article>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Navigation */}
            <div className="mt-10 pt-6 border-t border-gray-200 flex items-center justify-between">
              <Link href="/blog">
                <span className="flex items-center gap-2 text-sm font-semibold text-[#0A1F44] hover:text-[#C1121F] transition-colors cursor-pointer">
                  <ArrowLeft size={14} /> All Articles
                </span>
              </Link>
              <Link href="/contact">
                <span className="flex items-center gap-2 text-sm font-semibold text-[#C1121F] hover:text-red-700 transition-colors cursor-pointer">
                  Get Staffing Help <ArrowRight size={14} />
                </span>
              </Link>
            </div>
          </article>

          {/* ── Sticky Sidebar (xl screens only) ──────────────────────── */}
          <aside className="hidden xl:block w-72 flex-shrink-0">
            <div className="sticky top-32 space-y-6">

              {/* TOC */}
              {toc.length > 0 && (
                <div className="bg-white border border-gray-200 rounded-sm overflow-hidden">
                  <div className="bg-[#0A1F44] px-4 py-3 flex items-center gap-2">
                    <List size={14} className="text-white" />
                    <h3 className="text-xs font-bold text-white uppercase tracking-wider">Contents</h3>
                  </div>
                  <nav className="px-4 py-3 space-y-1 max-h-80 overflow-y-auto">
                    {toc.map(item => (
                      <a
                        key={item.id}
                        href={`#${item.id}`}
                        className={`block text-xs py-1.5 border-l-2 pl-3 transition-all duration-150 ${
                          activeId === item.id
                            ? 'border-[#C1121F] text-[#C1121F] font-semibold'
                            : 'border-transparent text-gray-500 hover:text-[#0A1F44] hover:border-gray-300'
                        } ${item.level === 3 ? 'pl-6' : ''}`}
                      >
                        {item.text}
                      </a>
                    ))}
                  </nav>
                </div>
              )}

              {/* Article info */}
              <div className="bg-[#F2F3F5] rounded-sm p-4 space-y-3 text-sm">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Article Info</h3>
                <div className="space-y-2.5">
                  <div>
                    <p className="text-gray-400 text-xs mb-0.5">Published</p>
                    <p className="text-gray-700 font-medium text-xs">
                      {new Date(post.publishedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
                    </p>
                  </div>
                  {post.updatedAt && (
                    <div>
                      <p className="text-gray-400 text-xs mb-0.5">Last Updated</p>
                      <p className="text-gray-700 font-medium text-xs">
                        {new Date(post.updatedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
                      </p>
                    </div>
                  )}
                  <div>
                    <p className="text-gray-400 text-xs mb-0.5">Read Time</p>
                    <p className="text-gray-700 font-medium text-xs">{post.readTime} minutes</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-xs mb-0.5">Author</p>
                    <p className="text-gray-700 font-medium text-xs">{post.author}</p>
                    <p className="text-gray-400 text-xs">{post.authorRole}</p>
                  </div>
                </div>
              </div>

              {/* Quick links */}
              <div className="bg-white border border-gray-200 rounded-sm p-4">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Quick Links</h3>
                <div className="space-y-2">
                  {[
                    { label: 'All Sectors', href: '/sectors' },
                    { label: 'Current Jobs', href: '/jobs' },
                    { label: 'Contact Us', href: '/contact' },
                    { label: 'Blog Home', href: '/blog' },
                    ...(post.sector ? [{ label: `${sectorLabel} Compliance`, href: `/compliance/${post.sector}` }] : []),
                  ].map(link => (
                    <Link key={link.href} href={link.href}>
                      <span className="flex items-center gap-1.5 text-xs text-gray-600 hover:text-[#C1121F] transition-colors cursor-pointer py-0.5">
                        <ArrowRight size={10} className="flex-shrink-0" /> {link.label}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Mini CTA */}
              <div className="bg-[#C1121F] text-white rounded-sm p-4 text-center">
                <p className="text-xs font-bold uppercase tracking-wider mb-1">Need Staff?</p>
                <p className="text-white/80 text-xs mb-3 leading-relaxed">Qualified, compliant professionals — often within 24 hours.</p>
                <Link href="/contact">
                  <span className="inline-block w-full py-2 bg-white text-[#C1121F] text-xs font-bold rounded-sm hover:bg-gray-100 transition-colors cursor-pointer text-center">
                    Get in Touch
                  </span>
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>

      <Footer />
    </div>
  );
}
