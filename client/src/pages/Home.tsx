import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SEOHead from '@/components/SEOHead';
import { ArrowRight, CheckCircle, Users, Zap, Shield } from 'lucide-react';
import { useAuth } from '@/_core/hooks/useAuth';

/**
 * Home Page - Chelmark Staffing
 * Design: Corporate Minimalism with Strategic Boldness
 * Hero section with asymmetric layout, sector cards, features, and CTA
 */
export default function Home() {
  // The userAuth hooks provides authentication state
  // To implement login/logout functionality, simply call logout() or redirect to getLoginUrl()
  let { user, loading, error, isAuthenticated, logout } = useAuth();

  const sectors = [
    {
      id: 'care',
      name: 'Chelmark Care',
      description: 'Healthcare and elderly care staffing solutions with compassionate, qualified professionals.',
      image: '/sector-care.jpg',
      color: 'from-blue-50 to-white',
      roles: ['Care Workers', 'Nurses', 'Support Staff'],
    },
    {
      id: 'education',
      name: 'Chelmark Education',
      description: 'Educational staffing expertise across schools and learning institutions nationwide.',
      image: '/sector-education.jpg',
      color: 'from-green-50 to-white',
      roles: ['Teachers', 'Support Staff', 'Administrators'],
    },
    {
      id: 'fm',
      name: 'Chelmark FM',
      description: 'Facilities Management professionals for corporate and commercial environments.',
      image: '/sector-fm.jpg',
      color: 'from-amber-50 to-white',
      roles: ['Facilities Managers', 'Cleaners', 'Maintenance'],
    },
    {
      id: 'security',
      name: 'Chelmark Security',
      description: 'Professional security personnel for corporate, retail, and event security needs.',
      image: '/sector-security.jpg',
      color: 'from-slate-50 to-white',
      roles: ['Security Guards', 'Supervisors', 'Event Security'],
    },
    {
      id: 'hospitality',
      name: 'Chelmark Hospitality',
      description: 'Hospitality and service professionals for hotels, restaurants, and events.',
      image: '/sector-hospitality.jpg',
      color: 'from-orange-50 to-white',
      roles: ['Chefs', 'Waitstaff', 'Hotel Staff'],
    },
    {
      id: 'technology',
      name: 'Chelmark Technology',
      description: 'IT and technology professionals for software development, infrastructure, and digital solutions.',
      image: '/sector-education.jpg',
      color: 'from-purple-50 to-white',
      roles: ['Software Developers', 'IT Support', 'Systems Engineers'],
    },
  ];

  const features = [
    {
      icon: Zap,
      title: 'Rapid Delivery',
      description: 'Fast-track placements with our streamlined recruitment process. Get qualified staff when you need them.',
    },
    {
      icon: Shield,
      title: 'Compliance First',
      description: 'Rigorous vetting and compliance checks ensure institutional trust and regulatory adherence.',
    },
    {
      icon: Users,
      title: 'Multi-Sector Expertise',
      description: 'Specialized knowledge across six key sectors with deep industry understanding.',
    },
  ];

  const homeJsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'Chelmark Staffing Ltd',
      url: 'https://chelmark.co.uk',
      logo: 'https://chelmark.co.uk/chelmark-logo.png',
      description: 'UK recruitment agency specialising in Care, Education, Facilities Management, Security, Hospitality, and Technology staffing across the UK.',
      telephone: '+44-121-269-0130',
      email: 'info@chelmark.co.uk',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Suite 20, Neals Corner, 2 Bath Road',
        addressLocality: 'Hounslow',
        addressRegion: 'London',
        postalCode: 'TW3 3HJ',
        addressCountry: 'GB',
      },
      areaServed: 'GB',
      sameAs: [
        'https://www.linkedin.com/company/chelmark-staffing',
        'https://www.twitter.com/chelmarkstaff',
      ],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Staffing Services',
        itemListElement: [
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Care Staffing' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Education Staffing' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Facilities Management Staffing' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Security Staffing' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Hospitality Staffing' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Technology Staffing' } },
        ],
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'Chelmark Staffing',
      url: 'https://chelmark.co.uk',
      potentialAction: {
        '@type': 'SearchAction',
        target: 'https://chelmark.co.uk/jobs?search={search_term_string}',
        'query-input': 'required name=search_term_string',
      },
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <SEOHead
        title="UK Recruitment Agency | Care, Education, Security & FM Staffing"
        noSuffix
        description="Chelmark Staffing is a premier UK recruitment agency specialising in Care, Education, Facilities Management, Security, Hospitality and Technology. Rapid, compliant placements nationwide. Call 0121 269 0130."
        canonical="/"
        keywords="UK recruitment agency, staffing agency UK, Chelmark Staffing, UK staffing solutions, temporary and permanent staffing UK, care staffing agency UK, education staffing agency, security staffing UK, facilities management staffing, hospitality staffing agency, IT staffing agency UK, multi-sector recruitment agency, rapid placements UK, Hounslow staffing agency"
        jsonLd={homeJsonLd}
      />
      <Header />
      <main>

      {/* Hero Section */}
      <section id="home" className="pt-40 pb-16 md:pt-52 md:pb-24 bg-gradient-to-br from-[#0A1F44] to-[#1A1A1A] text-white relative overflow-hidden">
        {/* Decorative accent */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#C1121F] opacity-5 rounded-full -mr-48 -mt-48"></div>
        
        <div className="container relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Left: Text Content */}
            <div className="space-y-6">
              <div className="space-y-2">
                <div className="inline-block px-4 py-2 bg-[#C1121F] rounded-sm text-sm font-semibold">
                  UK's Premier Recruitment Agency
                </div>
                <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                  Reliable Staffing.<br />
                  <span className="text-[#C1121F]">Rapid Delivery.</span>
                </h1>
              </div>
              
              <p className="text-lg text-gray-300 max-w-lg">
                Chelmark Staffing specializes in six key sectors—Care, Education, Facilities Management, Security, Hospitality, and Technology—delivering qualified professionals across the UK with institutional trust and operational speed.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <a href="/sectors" className="btn-secondary flex items-center justify-center gap-2" aria-label="Explore our specialized recruitment sectors">
                  Explore Sectors <ArrowRight size={18} />
                </a>
                <a href="/contact" className="btn-outline text-white border-white hover:bg-white hover:text-[#0A1F44] flex items-center justify-center" aria-label="Contact Chelmark Staffing for recruitment services">
                  Contact Us
                </a>
              </div>

              <div className="pt-6 border-t border-white/20 flex gap-8">
                <div>
                  <p className="text-3xl font-bold text-[#C1121F]">6</p>
                  <p className="text-sm text-gray-400">Specialized Sectors</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-[#C1121F]">UK</p>
                  <p className="text-sm text-gray-400">Nationwide Coverage</p>
                </div>
              </div>
            </div>

            {/* Right: Hero Image */}
            <div className="relative hidden md:block">
              <div className="relative z-10 rounded-sm overflow-hidden shadow-premium">
                <img
                  src="/hero-main.jpg"
                  alt="Chelmark Staffing Team"
                  className="w-full h-96 object-cover"
                />
              </div>
              {/* Accent bar */}
              <div className="absolute -left-4 top-1/2 w-1 h-48 bg-[#C1121F] rounded-full blur-sm"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 bg-[#F2F3F5]">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-[#0A1F44] mb-4">
              Why Choose Chelmark
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We combine Saturn's stability with Mars's speed—institutional trust paired with rapid execution.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="bg-white p-8 rounded-sm shadow-premium hover:shadow-lg transition-shadow duration-300 relative overflow-hidden group"
                >
                  <div className="absolute top-0 left-0 w-1 h-full bg-[#C1121F] transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300"></div>
                  
                  <div className="mb-4 inline-block p-3 bg-[#0A1F44] rounded-sm">
                    <Icon size={24} className="text-[#C1121F]" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-[#0A1F44] mb-3">
                    {feature.title}
                  </h3>
                  
                  <p className="text-gray-600">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Sectors Section */}
      <section id="sectors" className="py-16 md:py-24 bg-white">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-[#0A1F44] mb-4">
              Our Specialized Sectors
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Deep expertise across five key industries, each with dedicated teams and sector-specific knowledge.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sectors.map((sector) => (
              <div
                key={sector.id}
                className="sector-card group cursor-pointer"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden bg-gray-200">
                  <img
                    src={sector.image}
                    alt={sector.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                </div>

                {/* Content */}
                <div className="p-6 relative">
                  <div className="absolute top-0 left-0 w-1 h-full bg-[#C1121F]"></div>
                  
                  <div className="inline-block px-3 py-1 bg-[#0A1F44] text-white text-xs font-semibold rounded-sm mb-3">
                    {sector.name.split(' ')[1]}
                  </div>

                  <h3 className="text-xl font-bold text-[#0A1F44] mb-2">
                    {sector.name}
                  </h3>

                  <p className="text-gray-600 text-sm mb-4">
                    {sector.description}
                  </p>

                  <div className="space-y-2 mb-4">
                    {sector.roles.map((role, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-sm text-gray-700">
                        <CheckCircle size={16} className="text-[#C1121F] flex-shrink-0" />
                        {role}
                      </div>
                    ))}
                  </div>

                  <a href={`/sectors/${sector.id}`} className="w-full py-2 border border-[#0A1F44] text-[#0A1F44] font-semibold rounded-sm transition-all duration-300 hover:bg-[#0A1F44] hover:text-white flex items-center justify-center gap-2" aria-label={`Learn more about ${sector.name} recruitment services`}>
                    Learn More <ArrowRight size={16} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 md:py-24 bg-[#F2F3F5]">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#0A1F44] mb-4">
              Trusted by Leading Organizations
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Hear from employers across our specialized sectors
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-sm border-l-4 border-[#C1121F] shadow-premium">
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-[#C1121F] text-lg">★</span>
                ))}
              </div>
              <p className="text-gray-700 text-lg mb-8 italic leading-relaxed">
                "Chelmark Care transformed our staffing challenges. Within weeks, we had a reliable team of qualified nurses and care workers. Their vetting process is thorough and their support is exceptional."
              </p>
              <div className="border-t border-gray-300 pt-6">
                <p className="font-bold text-[#0A1F44]">Margaret Thompson</p>
                <p className="text-sm text-gray-600">Operations Director, Riverside Care Home</p>
                <div className="mt-3 inline-block px-3 py-1 bg-[#0A1F44] text-white text-xs font-semibold rounded-sm">
                  Care
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-sm border-l-4 border-[#C1121F] shadow-premium">
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-[#C1121F] text-lg">★</span>
                ))}
              </div>
              <p className="text-gray-700 text-lg mb-8 italic leading-relaxed">
                "As a growing education trust, we needed flexible staffing solutions. Chelmark Education provided qualified teachers and teaching assistants on short notice. Their professionalism is outstanding."
              </p>
              <div className="border-t border-gray-300 pt-6">
                <p className="font-bold text-[#0A1F44]">David Chen</p>
                <p className="text-sm text-gray-600">Head of HR, Westfield Education Trust</p>
                <div className="mt-3 inline-block px-3 py-1 bg-[#0A1F44] text-white text-xs font-semibold rounded-sm">
                  Education
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-sm border-l-4 border-[#C1121F] shadow-premium">
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-[#C1121F] text-lg">★</span>
                ))}
              </div>
              <p className="text-gray-700 text-lg mb-8 italic leading-relaxed">
                "Chelmark FM manages our facilities staffing with precision. From cleaners to facility managers, every placement has been professional and reliable. They truly understand our sector."
              </p>
              <div className="border-t border-gray-300 pt-6">
                <p className="font-bold text-[#0A1F44]">Sarah Mitchell</p>
                <p className="text-sm text-gray-600">Facilities Manager, Central London Corporate Hub</p>
                <div className="mt-3 inline-block px-3 py-1 bg-[#0A1F44] text-white text-xs font-semibold rounded-sm">
                  Facilities Management
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-sm border-l-4 border-[#C1121F] shadow-premium">
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-[#C1121F] text-lg">★</span>
                ))}
              </div>
              <p className="text-gray-700 text-lg mb-8 italic leading-relaxed">
                "Security staffing is critical for us. Chelmark Security provides vetted, professional guards with exceptional reliability. Their 24/7 support has been invaluable to our operations."
              </p>
              <div className="border-t border-gray-300 pt-6">
                <p className="font-bold text-[#0A1F44]">James Patterson</p>
                <p className="text-sm text-gray-600">Security Director, Premier Events London</p>
                <div className="mt-3 inline-block px-3 py-1 bg-[#0A1F44] text-white text-xs font-semibold rounded-sm">
                  Security
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-16 md:py-24 bg-[#C1121F] text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white opacity-5 rounded-full -mr-48 -mt-48"></div>
        
        <div className="container relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Find Your Next Team Member?
          </h2>
          
          <p className="text-lg text-white/80 max-w-2xl mx-auto mb-8">
            Contact Chelmark Staffing today. We're committed to rapid delivery and institutional compliance.
          </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <a href="/contact" className="px-8 py-3 bg-white text-[#C1121F] font-semibold rounded-sm transition-all duration-300 hover:bg-[#0A1F44] hover:text-white focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2">
              Get in Touch
            </a>
            <a
              href="tel:01212690130"
              className="px-8 py-3 border-2 border-white text-white font-semibold rounded-sm transition-all duration-300 hover:bg-white hover:text-[#C1121F] focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2"
            >
              Call: 0121 269 0130
            </a>
          </div>

          <p className="text-white/80 text-lg">
            Email: <a href="mailto:info@chelmark.co.uk" className="text-white font-semibold hover:underline text-xl">info@chelmark.co.uk</a>
          </p>
        </div>
      </section>
      </main>

      <Footer />
    </div>
  );
}
