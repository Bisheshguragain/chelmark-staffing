import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SEOHead from '@/components/SEOHead';
import { CheckCircle, Briefcase, TrendingUp, ArrowRight, ArrowLeft, Phone, Mail } from 'lucide-react';
import { useParams } from 'wouter';

interface Sector {
  id: string;
  name: string;
  tagline: string;
  description: string;
  longDescription: string;
  image: string;
  roles: string[];
  benefits: string[];
  stats: { label: string; value: string }[];
  complianceId: string;
}

const sectors: Record<string, Sector> = {
  care: {
    id: 'care',
    name: 'Chelmark Care',
    tagline: 'Healthcare & Elderly Care Staffing',
    description: 'Chelmark Care specializes in recruiting compassionate healthcare professionals for care homes, hospitals, and community health services across the UK.',
    longDescription:
      'Chelmark Care is dedicated to connecting healthcare organizations with skilled, compassionate professionals who make a real difference in people\'s lives. We understand the critical importance of finding the right people for care roles — individuals who combine technical expertise with genuine empathy. Our rigorous vetting process ensures every placement meets the highest standards of care quality and compliance, giving employers confidence and residents the support they deserve.',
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
    stats: [
      { label: 'Placements Made', value: '500+' },
      { label: 'Care Providers Served', value: '80+' },
      { label: 'Average Fill Time', value: '48hrs' },
      { label: 'Compliance Rate', value: '100%' },
    ],
    complianceId: 'care',
  },
  education: {
    id: 'education',
    name: 'Chelmark Education',
    tagline: 'Educational Staffing Solutions',
    description: 'Chelmark Education provides qualified educators and support staff to schools, colleges, and educational institutions nationwide, supporting learning excellence.',
    longDescription:
      'Chelmark Education understands that quality teaching is the foundation of every great school. We work with primary and secondary schools, colleges, and specialist educational settings to supply qualified, DBS-checked educators and support staff at short notice. Whether you need a supply teacher for a day or a long-term specialist placement, our education team has the expertise and network to deliver.',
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
    stats: [
      { label: 'Schools Served', value: '120+' },
      { label: 'Teachers Placed', value: '400+' },
      { label: 'Same-Day Cover', value: 'Available' },
      { label: 'DBS Compliance', value: '100%' },
    ],
    complianceId: 'education',
  },
  fm: {
    id: 'fm',
    name: 'Chelmark FM',
    tagline: 'Facilities Management Professionals',
    description: 'Chelmark FM delivers skilled facilities management professionals for corporate offices, commercial properties, and public sector facilities.',
    longDescription:
      'Chelmark FM provides expert facilities management staffing solutions for organizations that demand reliable, professional service. From daily cleaning and maintenance to senior FM management roles, we source candidates who understand the operational demands of modern commercial environments. Our FM professionals are vetted for health & safety awareness, reliability, and the professionalism required to represent your organization.',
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
    stats: [
      { label: 'Corporate Clients', value: '60+' },
      { label: 'FM Professionals', value: '300+' },
      { label: 'Contract Types', value: 'Temp & Perm' },
      { label: 'H&S Compliance', value: '100%' },
    ],
    complianceId: 'fm',
  },
  security: {
    id: 'security',
    name: 'Chelmark Security',
    tagline: 'Professional Security Personnel',
    description: 'Chelmark Security provides trained and vetted security professionals for corporate buildings, retail environments, and event security across the UK.',
    longDescription:
      'Chelmark Security specializes in supplying SIA-licensed security professionals who protect people, assets, and reputations. We understand that security is not just about physical presence — it\'s about professionalism, vigilance, and the ability to respond calmly under pressure. All our security personnel hold valid SIA licenses, have undergone enhanced DBS checks, and receive regular training updates to maintain the highest standards.',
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
    stats: [
      { label: 'Security Personnel', value: '200+' },
      { label: 'Events Covered', value: '500+' },
      { label: 'SIA Licensed', value: '100%' },
      { label: 'Response Time', value: '<2hrs' },
    ],
    complianceId: 'security',
  },
  hospitality: {
    id: 'hospitality',
    name: 'Chelmark Hospitality',
    tagline: 'Hospitality & Service Excellence',
    description: 'Chelmark Hospitality supplies experienced hospitality professionals for hotels, restaurants, bars, and event venues, ensuring exceptional service standards.',
    longDescription:
      'Chelmark Hospitality connects the UK\'s leading hotels, restaurants, and event venues with experienced hospitality professionals who deliver exceptional guest experiences. We know that in hospitality, every interaction matters. Our candidates are selected not only for their technical skills but also for their customer service ethos, presentation, and ability to perform under pressure during busy service periods and high-profile events.',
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
    stats: [
      { label: 'Hospitality Venues', value: '90+' },
      { label: 'Staff Placed', value: '350+' },
      { label: 'Events Staffed', value: '1000+' },
      { label: 'Client Retention', value: '95%' },
    ],
    complianceId: 'hospitality',
  },
  technology: {
    id: 'technology',
    name: 'Chelmark Technology',
    tagline: 'IT & Technology Solutions',
    description: 'Chelmark Technology connects businesses with skilled IT and technology professionals for software development, infrastructure management, and digital transformation.',
    longDescription:
      'Chelmark Technology bridges the gap between businesses and the tech talent they need to innovate and grow. From contract software developers to permanent IT infrastructure specialists, our technology division understands the fast-moving nature of the digital sector. We source professionals with proven skills across modern tech stacks, cloud platforms, and agile methodologies, ensuring your projects are delivered on time and to specification.',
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
    stats: [
      { label: 'Tech Clients', value: '40+' },
      { label: 'Developers Placed', value: '150+' },
      { label: 'Tech Stacks', value: '20+' },
      { label: 'Contract & Perm', value: 'Both' },
    ],
    complianceId: 'technology',
  },
};

export default function SectorDetail() {
  const params = useParams<{ id: string }>();
  const sectorId = params.id?.toLowerCase();
  const sector = sectorId ? sectors[sectorId] : null;

  // If sector not found, show 404-style message
  if (!sector) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <main className="pt-40 pb-24 text-center">
          <h1 className="text-4xl font-bold text-[#0A1F44] mb-4">Sector Not Found</h1>
          <p className="text-gray-600 mb-8">The sector you are looking for does not exist.</p>
          <a href="/sectors" className="btn-primary inline-block">View All Sectors</a>
        </main>
        <Footer />
      </div>
    );
  }

  const sectorFaqs: Record<string, { question: string; answer: string }[]> = {
    care: [
      { question: 'How quickly can Chelmark Care provide care staff?', answer: 'Chelmark Care can typically place qualified care workers within 24–48 hours for urgent requirements. Our pre-vetted pool of care professionals means we can respond rapidly to staffing needs.' },
      { question: 'Are Chelmark Care workers DBS checked?', answer: 'Yes. All care professionals placed by Chelmark Care hold an Enhanced DBS certificate and are checked against the barred list before any placement.' },
      { question: 'What types of care roles does Chelmark fill?', answer: 'We fill a wide range of care roles including Care Workers, Nurses (RN and LPN), Healthcare Assistants, Support Workers, Care Coordinators, and Residential Managers.' },
    ],
    education: [
      { question: 'Can Chelmark Education provide same-day supply teachers?', answer: 'Yes, Chelmark Education offers same-day supply teacher cover for schools across the UK. Our extensive network of qualified, DBS-checked teachers allows us to respond to urgent requests.' },
      { question: 'Are all Chelmark Education teachers DBS checked?', answer: 'Absolutely. Every teacher and teaching assistant placed by Chelmark Education holds a current Enhanced DBS certificate and meets all safeguarding requirements.' },
      { question: 'What education roles does Chelmark recruit for?', answer: 'We recruit Primary and Secondary Teachers, Supply Teachers, Teaching Assistants, Learning Support Assistants, School Administrators, and Exam Invigilators.' },
    ],
    fm: [
      { question: 'What facilities management roles does Chelmark FM cover?', answer: 'Chelmark FM covers Facilities Managers, Cleaners and Housekeeping staff, Maintenance Technicians, Catering Staff, and Receptionists for corporate and commercial environments.' },
      { question: 'Does Chelmark FM provide both temporary and permanent FM staff?', answer: 'Yes, Chelmark FM offers both temporary and permanent placement solutions to suit your operational requirements and budget.' },
      { question: 'How does Chelmark FM ensure health and safety compliance?', answer: 'All FM professionals placed by Chelmark hold relevant health and safety certifications and are vetted for compliance with current H&S legislation before placement.' },
    ],
    security: [
      { question: 'Are all Chelmark Security staff SIA licensed?', answer: 'Yes. Every security professional placed by Chelmark Security holds a valid SIA (Security Industry Authority) licence, which is verified before any placement.' },
      { question: 'Can Chelmark Security provide event security at short notice?', answer: 'Yes, Chelmark Security can deploy event security personnel with as little as 2 hours notice, subject to availability. We maintain a ready pool of SIA-licensed event security staff.' },
      { question: 'What security roles does Chelmark recruit for?', answer: 'We recruit Security Guards, Security Supervisors, Event Security Staff, Door Supervisors, Control Room Operators, and Mobile Patrol Officers.' },
    ],
    hospitality: [
      { question: 'Can Chelmark Hospitality provide staff for large events?', answer: 'Yes, Chelmark Hospitality specialises in event staffing for large-scale functions, providing Waitstaff, Chefs, Bartenders, and Event Coordinators at scale.' },
      { question: 'What hospitality roles does Chelmark recruit for?', answer: 'We recruit Chefs and Kitchen Staff, Waitstaff and Servers, Bartenders, Hotel Housekeeping, Front Desk Staff, and Event Coordinators.' },
      { question: 'How does Chelmark ensure hospitality staff meet service standards?', answer: 'All hospitality professionals are interviewed and assessed for customer service skills, presentation, and relevant experience before being added to our talent pool.' },
    ],
    technology: [
      { question: 'Does Chelmark Technology provide contract or permanent IT staff?', answer: 'Chelmark Technology provides both contract and permanent technology placements, from short-term project-based contracts to full-time permanent hires.' },
      { question: 'What technology roles does Chelmark recruit for?', answer: 'We recruit Software Developers, Full Stack Engineers, Systems Administrators, IT Support Specialists, Database Administrators, and Cloud Engineers.' },
      { question: 'How quickly can Chelmark Technology fill an IT vacancy?', answer: 'For contract roles, Chelmark Technology can typically present shortlisted candidates within 48–72 hours. Permanent placements typically take 1–2 weeks depending on requirements.' },
    ],
  };

  const faqs = sectorFaqs[sector.id] || [];

  return (
    <div className="min-h-screen bg-white">
      <SEOHead
        title={`${sector.name} | ${sector.tagline} | Chelmark Staffing`}
        noSuffix={true}
        description={`${sector.description} Chelmark Staffing provides rapid, compliant ${sector.name.replace('Chelmark ', '')} staffing solutions across the UK. Call 0121 269 0130.`}
        canonical={`/sectors/${sector.id}`}
        keywords={`UK recruitment agency, staffing agency UK, Chelmark Staffing, ${sector.name.toLowerCase()} agency UK, ${sector.tagline.toLowerCase()}, ${sector.roles.slice(0, 3).join(', ').toLowerCase()}`}
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Our Sectors', url: '/sectors' },
          { name: sector.name, url: `/sectors/${sector.id}` },
        ]}
        faqs={faqs}
      />
      <Header />

      <main>
        {/* Hero Section */}
        <section className="pt-40 pb-16 md:pt-52 md:pb-24 bg-gradient-to-br from-[#0A1F44] to-[#1A1A1A] text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#C1121F] opacity-5 rounded-full -mr-48 -mt-48"></div>
          <div className="container relative z-10">
            <div className="mb-6">
              <a
                href="/sectors"
                className="inline-flex items-center gap-2 text-gray-400 hover:text-[#C1121F] transition-colors text-sm font-semibold"
                aria-label="Back to all sectors"
              >
                <ArrowLeft size={16} />
                All Sectors
              </a>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <div className="inline-block px-4 py-2 bg-[#C1121F] rounded-sm text-sm font-semibold">
                  {sector.tagline}
                </div>
                <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                  {sector.name}
                </h1>
                <p className="text-lg text-gray-300 max-w-lg leading-relaxed">
                  {sector.description}
                </p>
                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <a href="/contact" className="btn-secondary flex items-center justify-center gap-2" aria-label={`Get started with ${sector.name}`}>
                    Get Started <ArrowRight size={18} />
                  </a>
                  <a href={`/compliance/${sector.complianceId}`} className="btn-outline text-white border-white hover:bg-white hover:text-[#0A1F44] flex items-center justify-center" aria-label={`View compliance requirements for ${sector.name}`}>
                    Compliance Requirements
                  </a>
                </div>
              </div>
              <div className="relative hidden md:block">
                <div className="relative z-10 rounded-sm overflow-hidden shadow-premium">
                  <img
                    src={sector.image}
                    alt={`${sector.name} professionals`}
                    className="w-full h-96 object-cover"
                  />
                </div>
                <div className="absolute -left-4 top-1/2 w-1 h-48 bg-[#C1121F] rounded-full blur-sm"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Bar */}
        <section className="bg-[#C1121F] py-8">
          <div className="container">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-white text-center">
              {sector.stats.map((stat, idx) => (
                <div key={idx}>
                  <p className="text-3xl font-bold">{stat.value}</p>
                  <p className="text-sm text-red-100 mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About This Sector */}
        <section className="py-16 md:py-24 bg-white">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-[#0A1F44] mb-6">
                About {sector.name}
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                {sector.longDescription}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {/* Key Roles */}
              <div className="bg-[#F2F3F5] p-8 rounded-sm">
                <h3 className="text-2xl font-bold text-[#0A1F44] mb-6 flex items-center gap-3">
                  <Briefcase className="text-[#C1121F]" size={28} />
                  Key Roles We Fill
                </h3>
                <div className="space-y-3">
                  {sector.roles.map((role, idx) => (
                    <div key={idx} className="flex items-center gap-3 bg-white p-3 rounded-sm shadow-sm">
                      <CheckCircle size={20} className="text-[#C1121F] flex-shrink-0" />
                      <span className="text-gray-800 font-medium">{role}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Why Choose Us */}
              <div className="bg-[#0A1F44] p-8 rounded-sm text-white">
                <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                  <TrendingUp className="text-[#C1121F]" size={28} />
                  Why Choose Chelmark
                </h3>
                <div className="space-y-4">
                  {sector.benefits.map((benefit, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <CheckCircle size={20} className="text-[#C1121F] flex-shrink-0 mt-0.5" />
                      <span className="text-gray-200">{benefit}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-8 pt-6 border-t border-white/20">
                  <a
                    href={`/compliance/${sector.complianceId}`}
                    className="text-[#C1121F] hover:text-white transition-colors font-semibold flex items-center gap-2"
                    aria-label={`View compliance requirements for ${sector.name}`}
                  >
                    View Compliance Requirements <ArrowRight size={16} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 bg-[#F2F3F5]">
          <div className="container text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-[#0A1F44] mb-6">
              Ready to Work with {sector.name}?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
              Contact our specialist {sector.name} team today. We're ready to find the right professionals for your organization.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/contact" className="btn-primary flex items-center justify-center gap-2" aria-label={`Contact ${sector.name} team`}>
                Contact Us <ArrowRight size={18} />
              </a>
              <a href="tel:01212690130" className="btn-secondary flex items-center justify-center gap-2" aria-label="Call Chelmark Staffing">
                <Phone size={18} /> 0121 269 0130
              </a>
              <a href="mailto:info@chelmark.co.uk" className="btn-outline flex items-center justify-center gap-2" aria-label="Email Chelmark Staffing">
                <Mail size={18} /> info@chelmark.co.uk
              </a>
            </div>
          </div>
        </section>

        {/* Browse Other Sectors */}
        <section className="py-12 bg-white border-t border-gray-200">
          <div className="container">
            <h3 className="text-2xl font-bold text-[#0A1F44] mb-6 text-center">Explore Other Sectors</h3>
            <div className="flex flex-wrap justify-center gap-3">
              {Object.values(sectors)
                .filter((s) => s.id !== sector.id)
                .map((s) => (
                  <a
                    key={s.id}
                    href={`/sectors/${s.id}`}
                    className="px-5 py-2 border-2 border-[#0A1F44] text-[#0A1F44] font-semibold rounded-sm hover:bg-[#0A1F44] hover:text-white transition-all duration-300"
                    aria-label={`View ${s.name} sector`}
                  >
                    {s.name}
                  </a>
                ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
