import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SEOHead from '@/components/SEOHead';
import { CheckCircle, Users, Briefcase, TrendingUp } from 'lucide-react';

/**
 * Sectors Page - Chelmark Staffing
 * Design: Corporate Minimalism with Strategic Boldness
 * Detailed sector information and services
 */
export default function Sectors() {
  const sectors = [
    {
      id: 'care',
      name: 'Chelmark Care',
      tagline: 'Healthcare & Elderly Care Staffing',
      description: 'Chelmark Care specializes in recruiting compassionate healthcare professionals for care homes, hospitals, and community health services across the UK.',
      image: '/sector-care.jpg',
      roles: [
        'Care Workers',
        'Nurses (RN, LPN)',
        'Healthcare Assistants',
        'Support Workers',
        'Care Coordinators',
        'Residential Managers',
      ],
      benefits: [
        'Rigorous vetting and background checks',
        'Compassionate, experienced professionals',
        'Flexible staffing solutions',
        'Compliance with CQC standards',
      ],
    },
    {
      id: 'education',
      name: 'Chelmark Education',
      tagline: 'Educational Staffing Solutions',
      description: 'Chelmark Education provides qualified educators and support staff to schools, colleges, and educational institutions nationwide, supporting learning excellence.',
      image: '/sector-education.jpg',
      roles: [
        'Teachers (Primary & Secondary)',
        'Supply Teachers',
        'Teaching Assistants',
        'Learning Support Assistants',
        'Administrators',
        'Exam Invigilators',
      ],
      benefits: [
        'Qualified and DBS-checked professionals',
        'Subject matter expertise',
        'Quick response times',
        'Compliance with safeguarding standards',
      ],
    },
    {
      id: 'fm',
      name: 'Chelmark FM',
      tagline: 'Facilities Management Professionals',
      description: 'Chelmark FM delivers skilled facilities management professionals for corporate offices, commercial properties, and public sector facilities.',
      image: '/sector-fm.jpg',
      roles: [
        'Facilities Managers',
        'Cleaners & Housekeeping',
        'Maintenance Technicians',
        'Security Officers',
        'Catering Staff',
        'Receptionists',
      ],
      benefits: [
        'Experienced FM professionals',
        'Health & safety compliance',
        'Flexible scheduling',
        'Cost-effective solutions',
      ],
    },
    {
      id: 'security',
      name: 'Chelmark Security',
      tagline: 'Professional Security Personnel',
      description: 'Chelmark Security provides trained and vetted security professionals for corporate buildings, retail environments, and event security across the UK.',
      image: '/sector-security.jpg',
      roles: [
        'Security Guards',
        'Security Supervisors',
        'Event Security Staff',
        'Door Supervisors',
        'Control Room Operators',
        'Mobile Patrol Officers',
      ],
      benefits: [
        'SIA-licensed professionals',
        'Advanced training certifications',
        'Professional demeanor',
        'Rapid response capability',
      ],
    },
    {
      id: 'hospitality',
      name: 'Chelmark Hospitality',
      tagline: 'Hospitality & Service Excellence',
      description: 'Chelmark Hospitality supplies experienced hospitality professionals for hotels, restaurants, bars, and event venues, ensuring exceptional service standards.',
      image: '/sector-hospitality.jpg',
      roles: [
        'Chefs & Kitchen Staff',
        'Waitstaff & Servers',
        'Bartenders',
        'Hotel Housekeeping',
        'Front Desk Staff',
        'Event Coordinators',
      ],
      benefits: [
        'Experienced service professionals',
        'Customer service excellence',
        'Flexible event staffing',
        'Industry expertise',
      ],
    },
    {
      id: 'technology',
      name: 'Chelmark Technology',
      tagline: 'IT & Technology Solutions',
      description: 'Chelmark Technology connects businesses with skilled IT and technology professionals for software development, infrastructure management, and digital transformation initiatives.',
      image: '/sector-education.jpg',
      roles: [
        'Software Developers',
        'Full Stack Engineers',
        'Systems Administrators',
        'IT Support Specialists',
        'Database Administrators',
        'Cloud Engineers',
      ],
      benefits: [
        'Certified technology professionals',
        'Latest tech stack expertise',
        'Agile methodology knowledge',
        'Rapid onboarding support',
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <SEOHead
        title="Our Sectors | Care, Education, FM, Security, Hospitality & Technology Staffing"
        description="Chelmark Staffing provides specialist recruitment across six sectors: Care, Education, Facilities Management, Security, Hospitality, and Technology. Find qualified staff across the UK."
        canonical="/sectors"
        keywords="UK recruitment agency, staffing agency UK, Chelmark Staffing, UK staffing solutions, care staffing UK, education recruitment UK, facilities management staffing, security staffing agency UK, hospitality recruitment, technology recruitment UK, specialist staffing agency UK"
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Our Sectors', url: '/sectors' },
        ]}
      />
      <Header />

      {/* Hero Section */}
      <section className="pt-40 pb-16 md:pt-48 md:pb-24 bg-gradient-to-br from-[#0A1F44] to-[#1A1A1A] text-white">
        <div className="container text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Our Sectors</h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Deep expertise across six key industries. Each sector has dedicated teams with specialized knowledge and industry understanding.
          </p>
        </div>
      </section>

      {/* Sectors Detail */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container">
          {sectors.map((sector, index) => (
            <div key={sector.id} className={`mb-24 ${index !== sectors.length - 1 ? 'pb-24 border-b border-gray-200' : ''}`}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                {/* Image - Alternate left/right */}
                <div className={`relative rounded-sm overflow-hidden shadow-premium ${index % 2 === 1 ? 'md:order-2' : ''}`}>
                  <img
                    src={sector.image}
                    alt={sector.name}
                    className="w-full h-96 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                </div>

                {/* Content */}
                <div className={index % 2 === 1 ? 'md:order-1' : ''}>
                  <div className="inline-block px-4 py-2 bg-[#0A1F44] text-white text-sm font-semibold rounded-sm mb-4">
                    {sector.name.split(' ')[1]}
                  </div>

                  <h2 className="text-4xl md:text-5xl font-bold text-[#0A1F44] mb-2">
                    {sector.name}
                  </h2>

                  <p className="text-lg text-[#C1121F] font-semibold mb-4">
                    {sector.tagline}
                  </p>

                  <p className="text-gray-700 text-lg mb-6 leading-relaxed">
                    {sector.description}
                  </p>

                  {/* Roles */}
                  <div className="mb-8">
                    <h3 className="text-xl font-bold text-[#0A1F44] mb-4 flex items-center gap-2">
                      <Briefcase size={24} className="text-[#C1121F]" />
                      Key Roles
                    </h3>
                    <div className="grid grid-cols-2 gap-3">
                      {sector.roles.map((role, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <CheckCircle size={18} className="text-[#C1121F] flex-shrink-0" />
                          <span className="text-gray-700">{role}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Benefits */}
                  <div>
                    <h3 className="text-xl font-bold text-[#0A1F44] mb-4 flex items-center gap-2">
                      <TrendingUp size={24} className="text-[#C1121F]" />
                      Why Choose Us
                    </h3>
                    <ul className="space-y-3">
                      {sector.benefits.map((benefit, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <CheckCircle size={20} className="text-[#C1121F] flex-shrink-0 mt-1" />
                          <span className="text-gray-700">{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA */}
                  <div className="flex gap-3 mt-8">
                    <a href="/contact" className="btn-primary inline-block flex-1">
                      Get Started
                    </a>
                    <a href={`/compliance/${sector.id}`} className="btn-secondary inline-block flex-1">
                      Compliance
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Multi-Sector */}
      <section className="py-16 md:py-24 bg-[#F2F3F5]">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-[#0A1F44] mb-4">
              The Chelmark Advantage
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              By specializing in multiple sectors, we understand the unique needs of each industry while maintaining institutional standards across all placements.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-sm shadow-premium">
              <div className="inline-block p-3 bg-[#0A1F44] rounded-sm mb-4">
                <Users size={24} className="text-[#C1121F]" />
              </div>
              <h3 className="text-xl font-bold text-[#0A1F44] mb-3">Deep Industry Knowledge</h3>
              <p className="text-gray-600">
                Each sector team has specialized expertise, understanding industry-specific challenges, compliance requirements, and best practices.
              </p>
            </div>

            <div className="bg-white p-8 rounded-sm shadow-premium">
              <div className="inline-block p-3 bg-[#0A1F44] rounded-sm mb-4">
                <TrendingUp size={24} className="text-[#C1121F]" />
              </div>
              <h3 className="text-xl font-bold text-[#0A1F44] mb-3">Rapid Placements</h3>
              <p className="text-gray-600">
                Our streamlined processes and extensive networks enable fast-track placements without compromising on quality or compliance standards.
              </p>
            </div>

            <div className="bg-white p-8 rounded-sm shadow-premium">
              <div className="inline-block p-3 bg-[#0A1F44] rounded-sm mb-4">
                <CheckCircle size={24} className="text-[#C1121F]" />
              </div>
              <h3 className="text-xl font-bold text-[#0A1F44] mb-3">Compliance Assurance</h3>
              <p className="text-gray-600">
                Rigorous vetting, background checks, and regulatory compliance across all sectors ensures institutional trust and legal protection.
              </p>
            </div>

            <div className="bg-white p-8 rounded-sm shadow-premium">
              <div className="inline-block p-3 bg-[#0A1F44] rounded-sm mb-4">
                <Briefcase size={24} className="text-[#C1121F]" />
              </div>
              <h3 className="text-xl font-bold text-[#0A1F44] mb-3">One-Stop Solution</h3>
              <p className="text-gray-600">
                Whether you need care workers, educators, security personnel, or hospitality staff, Chelmark is your single trusted recruitment partner.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
