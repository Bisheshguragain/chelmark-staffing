import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SEOHead from '@/components/SEOHead';
import { CheckCircle, AlertCircle, FileText, Shield } from 'lucide-react';

/**
 * Compliance Page - Chelmark Hospitality
 * Design: Corporate Minimalism with Strategic Boldness
 * Detailed compliance requirements for Hospitality sector
 */
export default function ComplianceHospitality() {
  const requirements = [
    {
      category: 'Standard DBS Check',
      description: 'Disclosure and Barring Service (DBS) Standard Check verifies criminal history for hospitality roles.',
      items: ['Standard DBS Certificate', 'Criminal Record Check', 'Overseas Police Certificate (if applicable)', 'Valid for 3 years'],
    },
    {
      category: 'Food Safety & Hygiene',
      description: 'Essential food safety qualifications for hospitality professionals working with food.',
      items: ['Level 2 Food Safety in Catering', 'HACCP awareness training', 'Allergen awareness training', 'Hygiene certification'],
    },
    {
      category: 'Health & Safety Certification',
      description: 'Comprehensive health and safety qualifications required for hospitality roles.',
      items: ['Level 1 Health & Safety awareness', 'First Aid at Work certification', 'Fire Safety awareness', 'Manual Handling training'],
    },
    {
      category: 'Identity & Right to Work',
      description: 'Proof of identity and authorization to work in the UK.',
      items: ['Valid Passport or Driving License', 'Proof of Address (utility bill, council tax)', 'National Insurance Number verification', 'Right to Work in UK verification'],
    },
    {
      category: 'References & Employment History',
      description: 'Verified references from previous employers confirm professional competence and reliability.',
      items: ['Minimum 2 professional references', '5-year employment history', 'Explanation of any gaps in employment', 'Previous hospitality experience verification'],
    },
    {
      category: 'Licensing & Permits',
      description: 'Sector-specific licensing requirements for certain hospitality roles.',
      items: ['Personal Licence (for bar/alcohol service)', 'Licensing Act 2003 awareness', 'Responsible Service of Alcohol training', 'Age verification responsibilities'],
    },
  ];

  const regulatoryBodies = [
    {
      name: 'Environmental Health',
      description: 'Local authority enforcement of food safety and health standards',
      link: 'https://www.cieh.org',
    },
    {
      name: 'Health and Safety Executive (HSE)',
      description: 'Enforces health and safety regulations in workplaces',
      link: 'https://www.hse.gov.uk',
    },
    {
      name: 'Disclosure and Barring Service (DBS)',
      description: 'Provides criminal record checks and manages barred lists',
      link: 'https://www.gov.uk/government/organisations/disclosure-and-barring-service',
    },
    {
      name: 'British Hospitality Association',
      description: 'Trade body representing the hospitality industry',
      link: 'https://www.bha.org.uk',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <SEOHead
        title="Hospitality Sector Compliance Requirements | Chelmark Hospitality Staffing"
        description="Chelmark Hospitality's compliance standards: Food Hygiene Level 2, DBS checks, Right to Work, alcohol licensing, and health and safety requirements for hospitality professionals across the UK."
        canonical="/compliance/hospitality"
        keywords="UK recruitment agency, staffing agency UK, Chelmark Staffing, hospitality staffing compliance UK, food hygiene certificate staff, allergen awareness hospitality, right to work hospitality, DBS check hospitality, compliant hospitality staffing UK"
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Our Sectors', url: '/sectors' },
          { name: 'Chelmark Hospitality', url: '/sectors/hospitality' },
          { name: 'Compliance', url: '/compliance/hospitality' },
        ]}
        faqs={[
          { question: 'How long does the hospitality compliance process take?', answer: 'The compliance process typically takes 1–3 weeks from initial application to final approval. This includes Standard DBS checks (5–10 working days), reference verification (3–5 days), and right to work confirmation (1–2 days).' },
          { question: 'Do I need food safety certification to work in hospitality?', answer: 'Food safety certification is required for kitchen and food handling roles. If you do not have it, we can provide guidance on accredited online courses. Most courses take 2–4 hours and cost between £10–30. Some employers may provide this training as part of induction.' },
          { question: 'Can I start hospitality work while my DBS check is pending?', answer: 'Yes, for most hospitality roles you can often start work pending DBS completion, especially for front-of-house positions. However, kitchen and sensitive roles may require DBS clearance before starting. We will advise you on a case-by-case basis, and your employer will make the final decision.' },
          { question: 'What is allergen awareness training and is it required for hospitality?', answer: 'Allergen awareness training covers the 14 major food allergens and how to handle allergen queries from customers. It is required for all food service staff under UK food safety law. We provide guidance on accredited online courses, which typically take 1–2 hours to complete.' },
          { question: 'What documents do I need to start a hospitality role through Chelmark?', answer: 'You will need proof of identity (passport or driving licence), proof of your right to work in the UK, National Insurance number, and bank details for payroll. For food handling roles, you will also need food safety certification. We will provide a full checklist when you register with us.' },
        ]}
      />
      <Header />

      {/* Hero Section */}
      <section className="pt-40 pb-16 md:pt-48 md:pb-24 bg-gradient-to-br from-[#0A1F44] to-[#1A1A1A] text-white">
        <div className="container">
          <div className="max-w-3xl">
            <div className="inline-block px-4 py-2 bg-[#C1121F] rounded-sm text-sm font-semibold mb-4">
              Compliance Standards
            </div>
            <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
              Chelmark Hospitality<br />
              <span className="text-[#C1121F]">Compliance Requirements</span>
            </h1>
            <p className="text-lg text-gray-300">
              Comprehensive compliance standards ensuring all hospitality professionals meet food safety, health and safety, and licensing requirements for excellence in service.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container max-w-4xl">
          {/* Overview */}
          <div className="mb-16 p-8 bg-yellow-50 border-l-4 border-[#C1121F] rounded-sm">
            <div className="flex gap-4">
              <Shield size={32} className="text-[#C1121F] flex-shrink-0 mt-1" />
              <div>
                <h2 className="text-2xl font-bold text-[#0A1F44] mb-3">Our Commitment to Excellence</h2>
                <p className="text-gray-700 leading-relaxed">
                  Chelmark Hospitality maintains the highest compliance standards to ensure food safety, professional service, and exceptional guest experiences. Every professional undergoes rigorous vetting, DBS checks, and verification of food safety and health qualifications. We exceed environmental health standards and follow best practices set by the British Hospitality Association.
                </p>
              </div>
            </div>
          </div>

          {/* Requirements Grid */}
          <div className="mb-16">
            <h2 className="text-4xl font-bold text-[#0A1F44] mb-12">Mandatory Requirements</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {requirements.map((req, index) => (
                <div key={index} className="p-8 bg-white border border-gray-200 rounded-sm shadow-premium hover:shadow-lg transition-shadow">
                  <div className="flex items-start gap-4 mb-4">
                    <CheckCircle size={28} className="text-[#C1121F] flex-shrink-0 mt-1" />
                    <h3 className="text-xl font-bold text-[#0A1F44]">{req.category}</h3>
                  </div>
                  <p className="text-gray-600 text-sm mb-4">{req.description}</p>
                  <ul className="space-y-2">
                    {req.items.map((item, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm text-gray-700">
                        <div className="w-1.5 h-1.5 bg-[#C1121F] rounded-full"></div>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Regulatory Bodies */}
          <div className="mb-16">
            <h2 className="text-4xl font-bold text-[#0A1F44] mb-12">Regulatory Bodies & Standards</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {regulatoryBodies.map((body, index) => (
                <a
                  key={index}
                  href={body.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-6 bg-gradient-to-br from-[#0A1F44] to-[#1A1A1A] text-white rounded-sm shadow-premium hover:shadow-lg transition-all duration-300 group"
                >
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-lg font-bold">{body.name}</h3>
                    <AlertCircle size={24} className="text-[#C1121F] group-hover:scale-110 transition-transform" />
                  </div>
                  <p className="text-gray-300 text-sm">{body.description}</p>
                </a>
              ))}
            </div>
          </div>

          {/* Key Policies */}
          <div className="mb-16">
            <h2 className="text-4xl font-bold text-[#0A1F44] mb-12">Key Policies & Procedures</h2>
            <div className="space-y-6">
              <div className="p-8 bg-gray-50 rounded-sm border border-gray-200">
                <div className="flex items-start gap-4 mb-3">
                  <FileText size={24} className="text-[#C1121F] flex-shrink-0 mt-1" />
                  <h3 className="text-xl font-bold text-[#0A1F44]">Food Safety & Hygiene</h3>
                </div>
                <p className="text-gray-700 mb-3">
                  Comprehensive food safety training covering food handling, storage, preparation, and service in compliance with environmental health regulations and HACCP principles.
                </p>
              </div>

              <div className="p-8 bg-gray-50 rounded-sm border border-gray-200">
                <div className="flex items-start gap-4 mb-3">
                  <FileText size={24} className="text-[#C1121F] flex-shrink-0 mt-1" />
                  <h3 className="text-xl font-bold text-[#0A1F44]">Allergen Awareness</h3>
                </div>
                <p className="text-gray-700 mb-3">
                  All food service professionals receive allergen awareness training to identify, communicate, and prevent cross-contamination of allergens.
                </p>
              </div>

              <div className="p-8 bg-gray-50 rounded-sm border border-gray-200">
                <div className="flex items-start gap-4 mb-3">
                  <FileText size={24} className="text-[#C1121F] flex-shrink-0 mt-1" />
                  <h3 className="text-xl font-bold text-[#0A1F44]">Responsible Service of Alcohol</h3>
                </div>
                <p className="text-gray-700 mb-3">
                  All bar and beverage staff receive training on responsible alcohol service, age verification, and compliance with Licensing Act 2003 requirements.
                </p>
              </div>

              <div className="p-8 bg-gray-50 rounded-sm border border-gray-200">
                <div className="flex items-start gap-4 mb-3">
                  <FileText size={24} className="text-[#C1121F] flex-shrink-0 mt-1" />
                  <h3 className="text-xl font-bold text-[#0A1F44]">Health & Safety Compliance</h3>
                </div>
                <p className="text-gray-700 mb-3">
                  Comprehensive health and safety training covering kitchen safety, manual handling, fire safety, and emergency procedures in hospitality environments.
                </p>
              </div>

              <div className="p-8 bg-gray-50 rounded-sm border border-gray-200">
                <div className="flex items-start gap-4 mb-3">
                  <FileText size={24} className="text-[#C1121F] flex-shrink-0 mt-1" />
                  <h3 className="text-xl font-bold text-[#0A1F44]">Professional Service Standards</h3>
                </div>
                <p className="text-gray-700 mb-3">
                  All professionals maintain high standards of professionalism, customer service, and conduct in accordance with hospitality industry best practices.
                </p>
              </div>
            </div>
          </div>

          {/* FAQ Section */}
          <div className="mb-16">
            <h2 className="text-4xl font-bold text-[#0A1F44] mb-12">Frequently Asked Questions</h2>
            <div className="space-y-6">
              <div className="p-8 bg-gray-50 rounded-sm border border-gray-200">
                <h3 className="text-xl font-bold text-[#0A1F44] mb-3">How long does the compliance process take?</h3>
                <p className="text-gray-700 leading-relaxed">
                  The compliance process typically takes 1-3 weeks from initial application to final approval. This includes Standard DBS checks (5-10 working days), reference verification (3-5 days), and right to work confirmation (1-2 days). We'll keep you updated throughout.
                </p>
              </div>

              <div className="p-8 bg-gray-50 rounded-sm border border-gray-200">
                <h3 className="text-xl font-bold text-[#0A1F44] mb-3">Do I need food safety certification?</h3>
                <p className="text-gray-700 leading-relaxed">
                  Food safety certification is required for kitchen and food handling roles. If you don't have it, we can provide guidance on accredited online courses. Most courses take 2-4 hours and cost between £10-30. Some employers may provide this training as part of induction.
                </p>
              </div>

              <div className="p-8 bg-gray-50 rounded-sm border border-gray-200">
                <h3 className="text-xl font-bold text-[#0A1F44] mb-3">What if I have a gap in my employment history?</h3>
                <p className="text-gray-700 leading-relaxed">
                  Employment gaps are common and not automatically disqualifying. We'll ask you to provide an explanation for any gaps exceeding 3 months. Reasons such as illness, further study, travel, or caring responsibilities are understood. We assess each situation individually and transparently.
                </p>
              </div>

              <div className="p-8 bg-gray-50 rounded-sm border border-gray-200">
                <h3 className="text-xl font-bold text-[#0A1F44] mb-3">Can I start work while my DBS check is pending?</h3>
                <p className="text-gray-700 leading-relaxed">
                  Yes, for most hospitality roles, you can often start work pending DBS completion, especially for front-of-house positions. However, kitchen and sensitive roles may require DBS clearance before starting. We'll advise you on a case-by-case basis. Your employer will make the final decision.
                </p>
              </div>

              <div className="p-8 bg-gray-50 rounded-sm border border-gray-200">
                <h3 className="text-xl font-bold text-[#0A1F44] mb-3">How often do I need to renew my DBS check?</h3>
                <p className="text-gray-700 leading-relaxed">
                  DBS Standard Checks are valid for 3 years. We'll remind you when renewal is due. Some employers may require more frequent checks (annually) depending on their specific requirements. We'll inform you of any additional requirements when placing you with an employer.
                </p>
              </div>

              <div className="p-8 bg-gray-50 rounded-sm border border-gray-200">
                <h3 className="text-xl font-bold text-[#0A1F44] mb-3">What if I have a previous conviction?</h3>
                <p className="text-gray-700 leading-relaxed">
                  Having a conviction doesn't automatically exclude you from hospitality work. We assess each case individually based on the nature, severity, and time elapsed since the offense. Some convictions may be filtered under the Rehabilitation of Offenders Act. We encourage you to disclose any convictions upfront so we can properly advise you.
                </p>
              </div>
            </div>
          </div>

          {/* Disclaimer Section */}
          <div className="mb-16 p-8 bg-amber-50 border-l-4 border-amber-500 rounded-sm">
            <div className="flex gap-4">
              <AlertCircle size={24} className="text-amber-600 flex-shrink-0 mt-1" />
              <div className="text-left">
                <h3 className="text-lg font-bold text-amber-900 mb-2">Important Disclaimer</h3>
                <p className="text-amber-800 leading-relaxed">
                  The above information is provided for informational purposes only. Compliance requirements and checks may be changed according to specific client requirements, regulatory updates, and individual circumstances. Chelmark Staffing will provide detailed and updated compliance requirements during the recruitment process. Please contact us for the most current and specific compliance standards applicable to your role.
                </p>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="p-12 bg-gradient-to-r from-[#0A1F44] to-[#1A1A1A] text-white rounded-sm text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Join Chelmark Hospitality?</h2>
            <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
              Our rigorous compliance process ensures you're working in a professional, safe hospitality environment. Start your application today.
            </p>
            <a href="/contact" className="btn-secondary inline-block">
              Apply Now
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
