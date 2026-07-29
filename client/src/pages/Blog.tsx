import { useState } from 'react';
import { Link } from 'wouter';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SEOHead from '@/components/SEOHead';
import { BLOG_POSTS, BLOG_CATEGORIES, getFeaturedPosts, type BlogCategory } from '@/data/blogPosts';
import { Clock, ArrowRight, Tag } from 'lucide-react';

function CategoryBadge({ category }: { category: BlogCategory }) {
  const cat = BLOG_CATEGORIES[category];
  return (
    <span className={`inline-block px-2.5 py-0.5 rounded-sm text-xs font-semibold ${cat.color}`}>
      {cat.label}
    </span>
  );
}

function BlogCard({ post, featured = false }: { post: (typeof BLOG_POSTS)[0]; featured?: boolean }) {
  return (
    <Link href={`/blog/${post.slug}`}>
      <article
        className={`bg-white rounded-sm shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden group cursor-pointer h-full flex flex-col ${featured ? 'border-l-4 border-[#C1121F]' : ''}`}
      >
        {/* Category stripe */}
        <div className="h-1 bg-[#0A1F44] group-hover:bg-[#C1121F] transition-colors duration-300" />

        <div className="p-6 flex flex-col flex-1">
          <div className="flex items-center gap-2 mb-3 flex-wrap">
            <CategoryBadge category={post.category} />
            {post.sector && (
              <span className="inline-block px-2.5 py-0.5 rounded-sm text-xs font-semibold bg-[#0A1F44] text-white capitalize">
                {post.sector === 'fm' ? 'Facilities Management' : post.sector.charAt(0).toUpperCase() + post.sector.slice(1)}
              </span>
            )}
            {post.featured && (
              <span className="inline-block px-2.5 py-0.5 rounded-sm text-xs font-semibold bg-[#C1121F] text-white">
                Featured
              </span>
            )}
          </div>

          <h2 className={`font-bold text-[#0A1F44] mb-3 group-hover:text-[#C1121F] transition-colors leading-snug ${featured ? 'text-xl' : 'text-lg'}`}>
            {post.title}
          </h2>

          <p className="text-gray-600 text-sm leading-relaxed mb-4 flex-1">
            {post.excerpt}
          </p>

          <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
            <div className="flex items-center gap-3 text-xs text-gray-400">
              <span className="flex items-center gap-1">
                <Clock size={12} />
                {post.readTime} min read
              </span>
              <span>{new Date(post.publishedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
            </div>
            <span className="flex items-center gap-1 text-xs font-semibold text-[#C1121F] group-hover:gap-2 transition-all">
              Read more <ArrowRight size={12} />
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState<BlogCategory | 'all'>('all');
  const [activeSector, setActiveSector] = useState<string>('all');

  const featured = getFeaturedPosts();
  const sectors = ['all', 'care', 'education', 'fm', 'security', 'hospitality', 'technology'];

  const filtered = BLOG_POSTS.filter(p => {
    const catMatch = activeCategory === 'all' || p.category === activeCategory;
    const sectorMatch = activeSector === 'all' || p.sector === activeSector;
    return catMatch && sectorMatch;
  });

  const faqSchema = [
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'What topics does the Chelmark Staffing blog cover?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'The Chelmark Staffing blog covers recruitment advice, sector insights, compliance guides, employer guides, and candidate tips across our six specialist sectors: Care, Education, Facilities Management, Security, Hospitality, and Technology.',
          },
        },
        {
          '@type': 'Question',
          name: 'How often does Chelmark Staffing publish new blog posts?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'We publish new articles regularly, covering the latest compliance updates, sector news, and recruitment best practices for UK employers and candidates.',
          },
        },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <SEOHead
        title="Recruitment Blog | Staffing Insights, Compliance & Employer Guides"
        description="Expert recruitment advice, compliance guides, and sector insights for UK employers and candidates across Care, Education, FM, Security, Hospitality, and Technology staffing."
        canonical="/blog"
        keywords="UK recruitment agency, staffing agency UK, Chelmark Staffing, UK staffing solutions, UK recruitment blog, staffing advice UK, compliance guides recruitment, care recruitment blog, education staffing blog, security staffing advice"
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Blog', url: '/blog' },
        ]}
        jsonLd={faqSchema}
      />

      {/* Hero */}
      <section className="pt-48 md:pt-52 pb-16 bg-gradient-to-br from-[#0A1F44] to-[#1A1A1A] text-white">
        <div className="container">
          <div className="inline-block px-3 py-1 bg-[#C1121F] text-white text-xs font-semibold rounded-sm mb-4">
            Insights & Advice
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Recruitment Blog
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl">
            Expert guides, compliance updates, and sector insights for UK employers and candidates across our six specialist staffing sectors.
          </p>
        </div>
      </section>

      <div className="container py-12">
        {/* Featured Posts */}
        {activeCategory === 'all' && activeSector === 'all' && featured.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-[#0A1F44] mb-6">Featured Articles</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {featured.map(post => (
                <BlogCard key={post.slug} post={post} featured />
              ))}
            </div>
          </div>
        )}

        {/* Filters */}
        <div className="mb-8 space-y-4">
          {/* Category Filter */}
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Filter by Category</p>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setActiveCategory('all')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-sm transition-colors ${activeCategory === 'all' ? 'bg-[#0A1F44] text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
              >
                All Categories
              </button>
              {(Object.keys(BLOG_CATEGORIES) as BlogCategory[]).map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-sm transition-colors ${activeCategory === cat ? 'bg-[#0A1F44] text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                >
                  {BLOG_CATEGORIES[cat].label}
                </button>
              ))}
            </div>
          </div>

          {/* Sector Filter */}
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Filter by Sector</p>
            <div className="flex flex-wrap gap-2">
              {sectors.map(sector => (
                <button
                  key={sector}
                  onClick={() => setActiveSector(sector)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-sm transition-colors capitalize ${activeSector === sector ? 'bg-[#C1121F] text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                >
                  {sector === 'all' ? 'All Sectors' : sector === 'fm' ? 'FM' : sector.charAt(0).toUpperCase() + sector.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results Count */}
        <p className="text-sm text-gray-500 mb-6">
          Showing {filtered.length} article{filtered.length !== 1 ? 's' : ''}
          {activeCategory !== 'all' ? ` in ${BLOG_CATEGORIES[activeCategory].label}` : ''}
          {activeSector !== 'all' ? ` for ${activeSector === 'fm' ? 'Facilities Management' : activeSector.charAt(0).toUpperCase() + activeSector.slice(1)}` : ''}
        </p>

        {/* All Posts Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map(post => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 text-gray-400">
            <Tag size={40} className="mx-auto mb-4 opacity-30" />
            <p className="text-lg font-semibold">No articles found</p>
            <p className="text-sm mt-1">Try a different category or sector filter</p>
          </div>
        )}

        {/* CTA */}
        <div className="mt-16 bg-[#0A1F44] text-white rounded-sm p-8 text-center">
          <h2 className="text-2xl font-bold mb-3">Need Staffing Support?</h2>
          <p className="text-gray-300 mb-6 max-w-xl mx-auto">
            Our specialist teams are ready to help you find qualified, compliant staff across all six sectors — often within 24 hours.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/contact">
              <span className="inline-block px-6 py-3 bg-[#C1121F] text-white font-semibold rounded-sm hover:bg-red-700 transition-colors cursor-pointer">
                Contact Us
              </span>
            </Link>
            <Link href="/sectors">
              <span className="inline-block px-6 py-3 border border-white text-white font-semibold rounded-sm hover:bg-white hover:text-[#0A1F44] transition-colors cursor-pointer">
                Explore Sectors
              </span>
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
