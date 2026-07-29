import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SEOHead from '@/components/SEOHead';
import { Award, Users, Zap, Shield, TrendingUp, Clock, CheckCircle, ArrowRight } from 'lucide-react';

/**
 * About Us Page - Chelmark Staffing
 * Design: Corporate Minimalism with Strategic Boldness
 * Employer-focused page showcasing why to choose Chelmark
 */

interface ReasonCard {
  icon: React.ReactNode;
  title: string;
  description: string;
  details: string[];
}

const reasons: ReasonCard[] = [
  {
    icon: <Zap size={32} className="text-[#C1121F]" />,
    title: 'Rapid Deployment',
    description: 'Get qualified candidates on your payroll within 24-48 hours',
    details: [
      'Pre-vetted talent pool across all sectors',
      'Streamlined onboarding process',
      'Emergency staffing available 24/7',
      'No lengthy recruitment cycles'
    ]
  },
  {
    icon: <Shield size={32} className="text-[#C1121F]" />,
    title: 'Compliance First',
    description: 'Full DBS clearance, qualifications verification, and regulatory compliance',
    details: [
      'All candidates fully vetted and screened',
      'Regulatory compliance guaranteed',
      'Insurance and liability covered',
      'Audit-ready documentation'
    ]
  },
  {
    icon: <Users size={32} className="text-[#C1121F]" />,
    title: 'Multi-Sector Expertise',
    description: 'Specialized knowledge across Care, Education, FM, Security, Hospitality, and Technology',
    details: [
      'Industry-specific candidate matching',
      'Sector-trained professionals',
      'Deep understanding of your needs',
      'Tailored staffing solutions'
    ]
  },
  {
    icon: <TrendingUp size={32} className="text-[#C1121F]" />,
    title: 'Cost Optimization',
    description: 'Reduce recruitment costs by up to 60% compared to traditional hiring',
    details: [
      'No recruitment agency fees',
      'Flexible staffing models',
      'Transparent pricing structure',
      'ROI-focused solutions'
    ]
  },
  {
    icon: <Award size={32} className="text-[#C1121F]" />,
    title: 'Quality Assurance',
    description: 'Premium talent selection with 98% client satisfaction rate',
    details: [
      'Rigorous candidate assessment',
      'Performance monitoring',
      'Continuous improvement protocols',
      'Client feedback integration'
    ]
  },
  {
    icon: <Clock size={32} className="text-[#C1121F]" />,
    title: 'Dedicated Support',
    description: 'Personal account management and 24/7 customer support',
    details: [
      'Dedicated account manager',
      'Real-time communication',
      'Issue resolution within 2 hours',
      'Proactive relationship management'
    ]
  }
];

interface Testimonial {
  quote: string;
  author: string;
  title: string;
  company: string;
  sector: string;
}

const testimonials: Testimonial[] = [
  {
    quote: 'Chelmark Care transformed our staffing challenges. Within weeks, we had a reliable team of qualified nurses and care workers. Their vetting process is thorough and their support is exceptional.',
    author: 'Margaret Thompson',
    title: 'Operations Director',
    company: 'Riverside Care Home',
    sector: 'Care'
  },
  {
    quote: 'As a growing education trust, we needed flexible staffing solutions. Chelmark Education provided qualified teachers and teaching assistants on short notice. Their professionalism is outstanding.',
    author: 'David Chen',
    title: 'Head of HR',
    company: 'Westfield Education Trust',
    sector: 'Education'
  },
  {
    quote: 'Chelmark FM manages our facilities staffing with precision. From cleaners to facility managers, every placement has been professional and reliable. They truly understand our sector.',
    author: 'Sarah Mitchell',
    title: 'Facilities Manager',
    company: 'Central London Corporate Hub',
    sector: 'Facilities Management'
  },
  {
    quote: 'Security staffing is critical for us. Chelmark Security provides vetted, professional guards with exceptional reliability. Their 24/7 support has been invaluable to our operations.',
    author: 'James Patterson',
    title: 'Security Director',
    company: 'Premier Events London',
    sector: 'Security'
  }
];

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      <SEOHead
        title="About Chelmark Staffing | UK Recruitment Agency"
        description="Learn about Chelmark Staffing Ltd — a UK recruitment agency headquartered in Hounslow, London, specialising in Care, Education, FM, Security, Hospitality and Technology staffing since our founding."
        canonical="/about"
        keywords="UK recruitment agency, staffing agency UK, Chelmark Staffing, about Chelmark Staffing, UK staffing solutions, Chelmark Staffing history, staffing company London, Hounslow recruitment agency, professional staffing solutions UK, trusted UK staffing agency"
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'About Us', url: '/about' },
        ]}
      />
      <Header />

      {/* Hero Section */}
      <section className="pt-40 pb-16 md:pt-48 md:pb-24 bg-gradient-to-br from-[#0A1F44] via-[#1A2F5A] to-[#0A1F44] text-white">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Why Leading Employers Choose Chelmark
            </h1>
            <p className="text-xl text-gray-200 mb-8 leading-relaxed">
              Chelmark Staffing is the trusted partner for premium recruitment across the UK's most demanding sectors. We deliver qualified professionals, compliance assurance, and exceptional service.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="text-center">
                <div className="text-4xl font-bold text-[#C1121F] mb-2">500+</div>
                <p className="text-gray-300">Placements Monthly</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-[#C1121F] mb-2">98%</div>
                <p className="text-gray-300">Client Satisfaction</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-[#C1121F] mb-2">6</div>
                <p className="text-gray-300">Specialized Sectors</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-16 md:py-24 bg-white border-b border-gray-200">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-[#0A1F44] mb-6">
                Built on Trust. Driven by Excellence.
              </h2>
              <p className="text-gray-700 text-lg mb-6 leading-relaxed">
                Chelmark Staffing was founded on a simple principle: exceptional staffing solutions require deep sector expertise, rigorous vetting, and genuine partnership with our clients.
              </p>
              <p className="text-gray-700 text-lg mb-6 leading-relaxed">
                Today, we're the go-to recruitment partner for hundreds of leading organizations across Care, Education, Facilities Management, Security, Hospitality, and Technology sectors. Our success is built on understanding your challenges and delivering solutions that work.
              </p>
              <p className="text-gray-700 text-lg leading-relaxed">
                We don't just fill positions. We build teams. We ensure compliance. We provide peace of mind. That's the Chelmark difference.
              </p>
            </div>
            <div className="bg-[#F2F3F5] rounded-sm p-12">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <CheckCircle size={24} className="text-[#C1121F] flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-[#0A1F44] mb-2">Sector Specialists</h3>
                    <p className="text-gray-700 text-sm">Deep expertise in each sector we serve</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <CheckCircle size={24} className="text-[#C1121F] flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-[#0A1F44] mb-2">Rigorous Vetting</h3>
                    <p className="text-gray-700 text-sm">Every candidate thoroughly screened and verified</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <CheckCircle size={24} className="text-[#C1121F] flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-[#0A1F44] mb-2">24/7 Support</h3>
                    <p className="text-gray-700 text-sm">Always available when you need us</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <CheckCircle size={24} className="text-[#C1121F] flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-[#0A1F44] mb-2">Compliance Guaranteed</h3>
                    <p className="text-gray-700 text-sm">Full regulatory compliance and documentation</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Six Reasons Section */}
      <section className="py-16 md:py-24 bg-[#F2F3F5]">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#0A1F44] mb-6">
              Six Powerful Reasons to Choose Chelmark
            </h2>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto">
              We've built our reputation on delivering results that matter to your business
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {reasons.map((reason, idx) => (
              <div 
                key={idx} 
                className="bg-white p-8 rounded-lg border-2 border-gray-200 shadow-lg hover:shadow-2xl hover:border-[#C1121F] transition-all duration-300 transform hover:-translate-y-1 relative overflow-hidden group"
              >
                {/* Accent bar that appears on hover */}
                <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-[#C1121F] to-[#0A1F44] transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300"></div>
                
                {/* Icon with background */}
                <div className="mb-6 inline-flex p-4 bg-gradient-to-br from-[#0A1F44] to-[#1A2F5A] rounded-lg shadow-md">
                  {reason.icon}
                </div>
                
                <h3 className="text-2xl font-bold text-[#0A1F44] mb-3 group-hover:text-[#C1121F] transition-colors duration-300">
                  {reason.title}
                </h3>
                
                <p className="text-gray-700 mb-6 font-semibold text-base leading-relaxed">
                  {reason.description}
                </p>
                
                {/* Divider */}
                <div className="w-12 h-1 bg-[#C1121F] mb-6 rounded-full"></div>
                
                <ul className="space-y-3">
                  {reason.details.map((detail, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-gray-600">
                      <CheckCircle size={16} className="text-[#C1121F] flex-shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#0A1F44] mb-6">
              Trusted by Leading Organizations
            </h2>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto">
              Hear from employers across our six specialized sectors
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, idx) => (
              <div key={idx} className="bg-[#F2F3F5] p-8 rounded-sm border-l-4 border-[#C1121F]">
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-[#C1121F]">★</span>
                  ))}
                </div>
                <p className="text-gray-700 text-lg mb-8 italic leading-relaxed">
                  "{testimonial.quote}"
                </p>
                <div className="border-t border-gray-300 pt-6">
                  <p className="font-bold text-[#0A1F44]">{testimonial.author}</p>
                  <p className="text-sm text-gray-600">{testimonial.title}</p>
                  <p className="text-sm text-gray-600">{testimonial.company}</p>
                  <div className="mt-3 inline-block px-3 py-1 bg-[#0A1F44] text-white text-xs font-semibold rounded-sm">
                    {testimonial.sector}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Sectors Section */}
      <section className="py-16 md:py-24 bg-[#F2F3F5] border-b border-gray-200">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#0A1F44] mb-6">
              Specialized Expertise Across Five Sectors
            </h2>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto">
              Each sector receives dedicated attention and specialized knowledge
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {[
              { name: 'Chelmark Care', color: 'bg-blue-50', icon: '🏥' },
              { name: 'Chelmark Education', color: 'bg-green-50', icon: '📚' },
              { name: 'Chelmark FM', color: 'bg-purple-50', icon: '🏢' },
              { name: 'Chelmark Security', color: 'bg-red-50', icon: '🛡️' },
              { name: 'Chelmark Hospitality', color: 'bg-amber-50', icon: '🍽️' }
            ].map((sector, idx) => (
              <div key={idx} className={`${sector.color} p-8 rounded-sm text-center border border-gray-200`}>
                <div className="text-5xl mb-4">{sector.icon}</div>
                <h3 className="text-xl font-bold text-[#0A1F44]">{sector.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-[#0A1F44] to-[#1A2F5A] text-white">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Transform Your Staffing?
            </h2>
            <p className="text-xl text-gray-200 mb-8 leading-relaxed">
              Join hundreds of leading organizations that trust Chelmark for premium staffing solutions
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/contact" className="btn-secondary inline-flex items-center justify-center gap-2">
                Get in Touch <ArrowRight size={18} />
              </a>
              <a href="/jobs" className="inline-flex items-center justify-center gap-2 px-8 py-3 border-2 border-white text-white font-bold rounded-sm hover:bg-white hover:text-[#0A1F44] transition-colors">
                Browse Jobs
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
