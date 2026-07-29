import { useParams, Link } from 'wouter';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SEOHead from '@/components/SEOHead';
import { getBlogPost, getRelatedPosts, BLOG_CATEGORIES, type BlogCategory } from '@/data/blogPosts';
import { Clock, Calendar, ArrowLeft, ArrowRight, Tag, ChevronRight } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

function CategoryBadge({ category }: { category: BlogCategory }) {
  const cat = BLOG_CATEGORIES[category];
  return (
    <span className={`inline-block px-2.5 py-0.5 rounded-sm text-xs font-semibold ${cat.color}`}>
      {cat.label}
    </span>
  );
}

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const post = getBlogPost(slug || '');

  if (!post) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <div className="container py-40 text-center">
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
    author: {
      '@type': 'Organization',
      name: post.author,
      url: 'https://www.chelmark.co.uk',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Chelmark Staffing',
      logo: {
        '@type': 'ImageObject',
        url: 'https://www.chelmark.co.uk/chelmark-logo.png',
      },
    },
    datePublished: post.publishedAt,
    dateModified: post.updatedAt || post.publishedAt,
    url: `https://www.chelmark.co.uk/blog/${post.slug}`,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://www.chelmark.co.uk/blog/${post.slug}`,
    },
    keywords: post.tags.join(', '),
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <SEOHead
        title={post.metaTitle}
        noSuffix
        description={post.metaDescription}
        canonical={`/blog/${post.slug}`}
        ogType="article"
        keywords={post.tags.join(', ')}
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Blog', url: '/blog' },
          { name: post.title, url: `/blog/${post.slug}` },
        ]}
        jsonLd={[articleSchema]}
      />

      {/* Hero */}
      <section className="pt-48 md:pt-52 pb-12 bg-gradient-to-br from-[#0A1F44] to-[#1A1A1A] text-white">
        <div className="container max-w-4xl mx-auto">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-1 text-xs text-gray-400 mb-6">
            <Link href="/"><span className="hover:text-white cursor-pointer">Home</span></Link>
            <ChevronRight size={12} />
            <Link href="/blog"><span className="hover:text-white cursor-pointer">Blog</span></Link>
            <ChevronRight size={12} />
            <span className="text-gray-300 truncate max-w-xs">{post.title}</span>
          </nav>

          <div className="flex flex-wrap gap-2 mb-4">
            <CategoryBadge category={post.category} />
            {post.sector && (
              <span className="inline-block px-2.5 py-0.5 rounded-sm text-xs font-semibold bg-[#C1121F] text-white capitalize">
                {post.sector === 'fm' ? 'Facilities Management' : post.sector.charAt(0).toUpperCase() + post.sector.slice(1)}
              </span>
            )}
          </div>

          <h1 className="text-3xl md:text-4xl font-bold leading-tight mb-6">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-300">
            <span className="flex items-center gap-1.5">
              <Calendar size={14} />
              {new Date(post.publishedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
            </span>
            {post.updatedAt && (
              <span className="text-gray-400 text-xs">
                Updated {new Date(post.updatedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
              </span>
            )}
            <span className="flex items-center gap-1.5">
              <Clock size={14} />
              {post.readTime} min read
            </span>
            <span className="text-gray-400">By {post.author}</span>
          </div>
        </div>
      </section>

      <div className="container max-w-4xl mx-auto py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
          {/* Main Content */}
          <article className="lg:col-span-3">
            {/* Excerpt */}
            <div className="bg-[#F2F3F5] border-l-4 border-[#C1121F] p-5 rounded-sm mb-8">
              <p className="text-gray-700 leading-relaxed font-medium">{post.excerpt}</p>
            </div>

            {/* Body */}
            <div className="prose prose-lg max-w-none
              prose-headings:text-[#0A1F44] prose-headings:font-bold
              prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4 prose-h2:border-b prose-h2:border-gray-200 prose-h2:pb-2
              prose-h3:text-xl prose-h3:mt-6 prose-h3:mb-3
              prose-p:text-gray-700 prose-p:leading-relaxed prose-p:mb-4
              prose-li:text-gray-700 prose-li:mb-1
              prose-strong:text-[#0A1F44]
              prose-a:text-[#C1121F] prose-a:no-underline hover:prose-a:underline
              prose-table:text-sm prose-th:bg-[#0A1F44] prose-th:text-white prose-th:font-semibold prose-th:p-3
              prose-td:p-3 prose-td:border prose-td:border-gray-200
              prose-tr:even:bg-gray-50
              prose-code:bg-gray-100 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-sm prose-code:text-[#C1121F]
            ">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {post.content}
              </ReactMarkdown>
            </div>

            {/* Tags */}
            <div className="mt-10 pt-6 border-t border-gray-200">
              <div className="flex items-center gap-2 flex-wrap">
                <Tag size={14} className="text-gray-400" />
                {post.tags.map(tag => (
                  <span key={tag} className="px-2.5 py-1 bg-gray-100 text-gray-600 text-xs rounded-sm">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="mt-10 bg-[#0A1F44] text-white rounded-sm p-6">
              <h3 className="text-xl font-bold mb-2">Need Staffing Support?</h3>
              <p className="text-gray-300 text-sm mb-4">
                Our specialist teams can help you find qualified, compliant staff — often within 24 hours.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link href="/contact">
                  <span className="inline-block px-5 py-2.5 bg-[#C1121F] text-white font-semibold rounded-sm hover:bg-red-700 transition-colors cursor-pointer text-sm">
                    Contact Us
                  </span>
                </Link>
                {post.sector && (
                  <Link href={`/sectors/${post.sector}`}>
                    <span className="inline-block px-5 py-2.5 border border-white text-white font-semibold rounded-sm hover:bg-white hover:text-[#0A1F44] transition-colors cursor-pointer text-sm capitalize">
                      {post.sector === 'fm' ? 'Facilities Management' : post.sector.charAt(0).toUpperCase() + post.sector.slice(1)} Staffing
                    </span>
                  </Link>
                )}
              </div>
            </div>
          </article>

          {/* Sidebar */}
          <aside className="lg:col-span-1 space-y-6">
            {/* Back to Blog */}
            <Link href="/blog">
              <span className="flex items-center gap-2 text-sm font-semibold text-[#0A1F44] hover:text-[#C1121F] transition-colors cursor-pointer">
                <ArrowLeft size={14} /> All Articles
              </span>
            </Link>

            {/* Article Info */}
            <div className="bg-[#F2F3F5] rounded-sm p-4 space-y-3">
              <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wide">Article Info</h3>
              <div className="text-sm space-y-2">
                <div>
                  <p className="text-gray-400 text-xs">Published</p>
                  <p className="text-gray-700 font-medium">
                    {new Date(post.publishedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
                  </p>
                </div>
                {post.updatedAt && (
                  <div>
                    <p className="text-gray-400 text-xs">Last Updated</p>
                    <p className="text-gray-700 font-medium">
                      {new Date(post.updatedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
                    </p>
                  </div>
                )}
                <div>
                  <p className="text-gray-400 text-xs">Read Time</p>
                  <p className="text-gray-700 font-medium">{post.readTime} minutes</p>
                </div>
                <div>
                  <p className="text-gray-400 text-xs">Author</p>
                  <p className="text-gray-700 font-medium">{post.author}</p>
                  <p className="text-gray-400 text-xs">{post.authorRole}</p>
                </div>
              </div>
            </div>

            {/* Related Posts */}
            {related.length > 0 && (
              <div>
                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-3">Related Articles</h3>
                <div className="space-y-3">
                  {related.map(rel => (
                    <Link key={rel.slug} href={`/blog/${rel.slug}`}>
                      <div className="group cursor-pointer">
                        <p className="text-sm font-semibold text-[#0A1F44] group-hover:text-[#C1121F] transition-colors leading-snug mb-1">
                          {rel.title}
                        </p>
                        <div className="flex items-center gap-2 text-xs text-gray-400">
                          <Clock size={10} />
                          <span>{rel.readTime} min</span>
                          <span>·</span>
                          <span>{new Date(rel.publishedAt).toLocaleDateString('en-GB', { month: 'short', year: 'numeric' })}</span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Quick Links */}
            <div>
              <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-3">Quick Links</h3>
              <div className="space-y-2">
                {[
                  { label: 'All Sectors', href: '/sectors' },
                  { label: 'Current Jobs', href: '/jobs' },
                  { label: 'Contact Us', href: '/contact' },
                  { label: 'Compliance Info', href: '/compliance/care' },
                ].map(link => (
                  <Link key={link.href} href={link.href}>
                    <span className="flex items-center gap-1.5 text-sm text-[#0A1F44] hover:text-[#C1121F] transition-colors cursor-pointer">
                      <ArrowRight size={12} /> {link.label}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>

      <Footer />
    </div>
  );
}
