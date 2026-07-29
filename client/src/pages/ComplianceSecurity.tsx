import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SEOHead from '@/components/SEOHead';
import { CheckCircle, AlertCircle, FileText, Shield } from 'lucide-react';

/**
 * Compliance Page - Chelmark Security
 * Design: Corporate Minimalism with Strategic Boldness
 * Detailed compliance requirements for Security sector
 */
export default function ComplianceSecurity() {
  const requirements = [
    {
      category: 'Enhanced DBS Check',
      description: 'Disclosure and Barring Service (DBS) Enhanced Check is mandatory for all security professionals.',
      items: ['Enhanced DBS Certificate', 'Barred List Check', 'Overseas Police Certificate (if applicable)', 'Valid for 3 years'],
    },
    {
      category: 'SIA Licence',
      description: 'Security Industry Authority (SIA) licence is a legal requirement for most security roles in the UK.',
      items: ['Valid SIA Licence (Door Supervisor, Security Guard, or Event Security)', 'Approved training provider certification', 'Licence renewal tracking', 'Compliance with SIA Code of Conduct'],
    },
    {
      category: 'Security Training & Qualifications',
      description: 'Comprehensive security training and industry-recognized qualifications.',
      items: ['Level 2 Door Supervision (if applicable)', 'Level 2 Security Guarding', 'First Aid at Work certification', 'Conflict Management training'],
    },
    {
      category: 'Identity & Right to Work',
      description: 'Proof of identity and authorization to work in the UK.',
      items: ['Valid Passport or Driving License', 'Proof of Address (utility bill, council tax)', 'National Insurance Number verification', 'Right to Work in UK verification'],
    },
    {
      category: 'References & Employment History',
      description: 'Verified references from previous employers confirm professional competence and reliability.',
      items: ['Minimum 2 professional references', '5-year employment history', 'Explanation of any gaps in employment', 'Previous security experience verification'],
    },
    {
      category: 'Health & Fitness Assessment',
      description: 'Physical and mental fitness assessment for security roles.',
      items: ['Occupational Health Assessment', 'Physical fitness evaluation', 'Medical fitness declaration', 'Mental health & wellbeing assessment'],
    },
  ];

  const regulatoryBodies = [
    {
      name: 'Security Industry Authority (SIA)',
      description: 'Regulates the private security industry in the UK',
      link: 'https://www.sia.homeoffice.gov.uk',
    },
    {
      name: 'Disclosure and Barring Service (DBS)',
      description: 'Provides criminal record checks and manages barred lists',
      link: 'https://www.gov.uk/government/organisations/disclosure-and-barring-service',
    },
    {
      name: 'Health and Safety Executive (HSE)',
      description: 'Enforces health and safety regulations in workplaces',
      link: 'https://www.hse.gov.uk',
    },
    {
      name: 'British Security Industry Association (BSIA)',
      description: 'Trade body representing the security industry',
      link: 'https://www.bsia.co.uk',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <SEOHead
        title="Security Sector Compliance Requirements | Chelmark Security Staffing"
        description="Chelmark Security's compliance standards: SIA licence verification, Enhanced DBS, First Aid, Right to Work, and all regulatory requirements for professional security staff across the UK."
        canonical="/compliance/security"
        keywords="UK recruitment agency, staffing agency UK, Chelmark Staffing, SIA licence compliance UK, security guard compliance UK, DBS check security staff, BS7858 vetting security, door supervisor compliance, security industry authority UK"
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Our Sectors', url: '/sectors' },
          { name: 'Chelmark Security', url: '/sectors/security' },
          { name: 'Compliance', url: '/compliance/security' },
        ]}
        faqs={[
          { question: 'How long does the security compliance process take?', answer: 'The compliance process typically takes 2–4 weeks from initial application to final approval. This includes Enhanced DBS checks (5–10 working days), security certification verification (2–3 days), reference verification (3–5 days), and right to work confirmation (1–2 days).' },
          { question: 'Do I need a Security Industry Authority (SIA) licence to work in security?', answer: 'SIA licensing requirements depend on the specific security role. Door supervisors and security guards require SIA licences. If you do not have one, we can provide guidance on accredited training providers. The course typically takes 3–5 days and costs between £300–600. Some employers may provide this as part of employment.' },
          { question: 'Can I start security work while my DBS check is pending?', answer: 'No. Enhanced DBS clearance must be completed and verified before you can begin security work. This is a regulatory requirement to protect public safety. However, we can often arrange administrative or training roles while your DBS is being processed.' },
          { question: 'What is BS7858 vetting and is it required for security roles?', answer: 'BS7858 is the British Standard for vetting of individuals in security environments. It requires a 5-year employment history check, identity verification, financial background check, and character references. It is required for most professional security positions and is part of our standard vetting process.' },
          { question: 'Does a previous conviction prevent me from working in security?', answer: 'Having a conviction may impact your eligibility for security work, particularly for SIA-licensed roles. Each case is assessed individually based on the nature, severity, and time elapsed since the offence. Some convictions may be filtered under the Rehabilitation of Offenders Act. We encourage full disclosure upfront so we can advise you properly.' },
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
              Chelmark Security<br />
              <span className="text-[#C1121F]">Compliance Requirements</span>
            </h1>
            <p className="text-lg text-gray-300">
              Rigorous compliance standards ensuring all security professionals meet SIA, DBS, and industry-specific requirements for professional security services.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container max-w-4xl">
          {/* Overview */}
          <div className="mb-16 p-8 bg-red-50 border-l-4 border-[#C1121F] rounded-sm">
            <div className="flex gap-4">
              <Shield size={32} className="text-[#C1121F] flex-shrink-0 mt-1" />
              <div>
                <h2 className="text-2xl font-bold text-[#0A1F44] mb-3">Our Commitment to Excellence</h2>
                <p className="text-gray-700 leading-relaxed">
                  Chelmark Security maintains the highest compliance standards to ensure professional, reliable, and trustworthy security services. Every professional undergoes rigorous vetting, enhanced DBS checks, and verification of SIA licensing and security qualifications. We exceed SIA standards and follow best practices set by the British Security Industry Association.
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
                  <h3 className="text-xl font-bold text-[#0A1F44]">SIA Licensing & Compliance</h3>
                </div>
                <p className="text-gray-700 mb-3">
                  All security professionals maintain current SIA licensing and comply with the SIA Code of Conduct. We monitor licence expiry dates and ensure continuous compliance with SIA regulations.
                </p>
              </div>

              <div className="p-8 bg-gray-50 rounded-sm border border-gray-200">
                <div className="flex items-start gap-4 mb-3">
                  <FileText size={24} className="text-[#C1121F] flex-shrink-0 mt-1" />
                  <h3 className="text-xl font-bold text-[#0A1F44]">Professional Conduct & Ethics</h3>
                </div>
                <p className="text-gray-700 mb-3">
                  All professionals adhere to strict codes of professional conduct, including appropriate use of force, conflict resolution, and ethical decision-making in security situations.
                </p>
              </div>

              <div className="p-8 bg-gray-50 rounded-sm border border-gray-200">
                <div className="flex items-start gap-4 mb-3">
                  <FileText size={24} className="text-[#C1121F] flex-shrink-0 mt-1" />
                  <h3 className="text-xl font-bold text-[#0A1F44]">Health & Safety Compliance</h3>
                </div>
                <p className="text-gray-700 mb-3">
                  Comprehensive health and safety training covering risk assessment, incident reporting, emergency procedures, and compliance with HSE regulations in security operations.
                </p>
              </div>

              <div className="p-8 bg-gray-50 rounded-sm border border-gray-200">
                <div className="flex items-start gap-4 mb-3">
                  <FileText size={24} className="text-[#C1121F] flex-shrink-0 mt-1" />
                  <h3 className="text-xl font-bold text-[#0A1F44]">Data Protection & Confidentiality</h3>
                </div>
                <p className="text-gray-700 mb-3">
                  Strict adherence to GDPR and Data Protection Act 2018. All professionals sign confidentiality agreements and receive training on handling sensitive security information securely.
                </p>
              </div>

              <div className="p-8 bg-gray-50 rounded-sm border border-gray-200">
                <div className="flex items-start gap-4 mb-3">
                  <FileText size={24} className="text-[#C1121F] flex-shrink-0 mt-1" />
                  <h3 className="text-xl font-bold text-[#0A1F44]">Equality & Diversity</h3>
                </div>
                <p className="text-gray-700 mb-3">
                  Full compliance with Equality Act 2010. All professionals receive training on treating individuals with dignity and respect, regardless of protected characteristics.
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
                  The compliance process typically takes 2-4 weeks from initial application to final approval. This includes Enhanced DBS checks (5-10 working days), security certification verification (2-3 days), reference verification (3-5 days), and right to work confirmation (1-2 days). We'll keep you updated throughout.
                </p>
              </div>

              <div className="p-8 bg-gray-50 rounded-sm border border-gray-200">
                <h3 className="text-xl font-bold text-[#0A1F44] mb-3">Do I need a Security Industry Authority (SIA) license?</h3>
                <p className="text-gray-700 leading-relaxed">
                  SIA licensing requirements depend on the specific security role. Door supervisors and security guards require SIA licenses. If you don't have one, we can provide guidance on accredited training providers. The course typically takes 3-5 days and costs between £300-600. Some employers may provide this as part of employment.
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
                  No, Enhanced DBS clearance must be completed and verified before you can begin security work. This is a regulatory requirement to protect public safety. However, we can often arrange administrative or training roles while your DBS is being processed.
                </p>
              </div>

              <div className="p-8 bg-gray-50 rounded-sm border border-gray-200">
                <h3 className="text-xl font-bold text-[#0A1F44] mb-3">How often do I need to renew my DBS check?</h3>
                <p className="text-gray-700 leading-relaxed">
                  DBS Enhanced Checks are valid for 3 years. We'll remind you when renewal is due. Some clients may require more frequent checks (annually or bi-annually) depending on their specific requirements. We'll inform you of any additional requirements when placing you with a client.
                </p>
              </div>

              <div className="p-8 bg-gray-50 rounded-sm border border-gray-200">
                <h3 className="text-xl font-bold text-[#0A1F44] mb-3">What if I have a previous conviction?</h3>
                <p className="text-gray-700 leading-relaxed">
                  Having a conviction may impact your eligibility for security work. We assess each case individually based on the nature, severity, and time elapsed since the offense. Some convictions may be filtered under the Rehabilitation of Offenders Act. We encourage you to disclose any convictions upfront so we can properly advise you.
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
            <h2 className="text-3xl font-bold mb-4">Ready to Join Chelmark Security?</h2>
            <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
              Our rigorous compliance process ensures you're working in a professional, trustworthy security environment. Start your application today.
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
