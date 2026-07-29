import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SEOHead from '@/components/SEOHead';
import { CheckCircle, AlertCircle, FileText, Shield } from 'lucide-react';

/**
 * Compliance Page - Chelmark Technology
 * Design: Corporate Minimalism with Strategic Boldness
 * Detailed compliance requirements for Technology sector
 */
export default function ComplianceTechnology() {
  const requirements = [
    {
      category: 'Standard DBS Check',
      description: 'Disclosure and Barring Service (DBS) Standard Check verifies criminal history for technology roles.',
      items: ['Standard DBS Certificate', 'Criminal Record Check', 'Overseas Police Certificate (if applicable)', 'Valid for 3 years'],
    },
    {
      category: 'IT Security & Certifications',
      description: 'Industry-recognized IT security and technical certifications.',
      items: ['CompTIA Security+ or equivalent', 'ISO 27001 awareness', 'GDPR & Data Protection knowledge', 'Cybersecurity fundamentals'],
    },
    {
      category: 'Technical Qualifications',
      description: 'Verified technical qualifications and certifications for specific roles.',
      items: ['Relevant degree or diploma', 'Vendor-specific certifications (Microsoft, AWS, etc.)', 'Professional development records', 'Technical skills verification'],
    },
    {
      category: 'Identity & Right to Work',
      description: 'Proof of identity and authorization to work in the UK.',
      items: ['Valid Passport or Driving License', 'Proof of Address (utility bill, council tax)', 'National Insurance Number verification', 'Right to Work in UK verification'],
    },
    {
      category: 'References & Employment History',
      description: 'Verified references from previous employers confirm technical competence and reliability.',
      items: ['Minimum 2 professional references', '5-year employment history', 'Explanation of any gaps in employment', 'Previous technology experience verification'],
    },
    {
      category: 'Data Protection & Confidentiality',
      description: 'Specialized training on data protection and handling sensitive information.',
      items: ['GDPR compliance training', 'Data Protection Act 2018 awareness', 'Confidentiality agreement signing', 'Information security training'],
    },
  ];

  const regulatoryBodies = [
    {
      name: 'Information Commissioner\'s Office (ICO)',
      description: 'Enforces data protection and privacy regulations',
      link: 'https://www.ico.org.uk',
    },
    {
      name: 'National Cyber Security Centre (NCSC)',
      description: 'Provides cybersecurity guidance and standards',
      link: 'https://www.ncsc.gov.uk',
    },
    {
      name: 'Disclosure and Barring Service (DBS)',
      description: 'Provides criminal record checks and manages barred lists',
      link: 'https://www.gov.uk/government/organisations/disclosure-and-barring-service',
    },
    {
      name: 'Tech UK',
      description: 'Trade body representing the UK technology industry',
      link: 'https://www.techuk.org',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <SEOHead
        title="Technology Sector Compliance Requirements | Chelmark Technology Staffing"
        description="Chelmark Technology's compliance standards for IT professionals: DBS checks, Right to Work, GDPR/data protection training, cybersecurity certifications, and professional reference requirements for UK technology roles."
        canonical="/compliance/technology"
        keywords="UK recruitment agency, staffing agency UK, Chelmark Staffing, IT staffing compliance UK, IT contractor compliance, IR35 IT contractors, GDPR training IT staff, cybersecurity compliance UK, technology staffing vetting UK"
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Our Sectors', url: '/sectors' },
          { name: 'Chelmark Technology', url: '/sectors/technology' },
          { name: 'Compliance', url: '/compliance/technology' },
        ]}
        faqs={[
          { question: 'How long does the technology compliance process take?', answer: 'The compliance process typically takes 2–4 weeks from initial application to final approval. This includes Standard DBS checks (5–10 working days), security clearance verification (2–3 days), reference verification (3–5 days), and right to work confirmation (1–2 days).' },
          { question: 'Do I need specific IT certifications to work through Chelmark Technology?', answer: 'Certification requirements depend on your role. Common certifications include CompTIA Security+, CISSP, AWS, Azure, or Google Cloud credentials. We can discuss which certifications are most valuable for your target roles. Some employers provide certification training as part of employment.' },
          { question: 'Can I start technology work while my DBS check is pending?', answer: 'Yes, for most technology roles you can often start work pending DBS completion. However, roles with access to sensitive systems or classified information may require DBS clearance before starting. We will advise you on a case-by-case basis, and your employer will make the final decision.' },
          { question: 'What is IR35 and how does it affect IT contractors placed by Chelmark?', answer: 'IR35 is UK tax legislation that determines whether an IT contractor should be taxed as an employee. Chelmark Technology provides guidance on IR35 status for all contractor placements. We work with clients and contractors to ensure correct IR35 assessments and compliant working arrangements.' },
          { question: 'Do you help technology professionals with professional development and upskilling?', answer: 'Yes, we can guide you on relevant certifications and training to enhance your career prospects. We maintain relationships with training providers and can often negotiate discounted rates for our candidates. Continuous professional development is essential in technology, and we encourage all our professionals to stay current with industry trends.' },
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
              Chelmark Technology<br />
              <span className="text-[#C1121F]">Compliance Requirements</span>
            </h1>
            <p className="text-lg text-gray-300">
              Rigorous compliance standards ensuring all technology professionals meet data protection, cybersecurity, and industry-specific requirements for secure, professional IT services.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container max-w-4xl">
          {/* Overview */}
          <div className="mb-16 p-8 bg-indigo-50 border-l-4 border-[#C1121F] rounded-sm">
            <div className="flex gap-4">
              <Shield size={32} className="text-[#C1121F] flex-shrink-0 mt-1" />
              <div>
                <h2 className="text-2xl font-bold text-[#0A1F44] mb-3">Our Commitment to Excellence</h2>
                <p className="text-gray-700 leading-relaxed">
                  Chelmark Technology maintains the highest compliance standards to ensure secure, professional, and reliable technology services. Every professional undergoes rigorous vetting, DBS checks, and verification of technical qualifications and security certifications. We exceed ICO and NCSC standards and follow best practices set by Tech UK.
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
                  <h3 className="text-xl font-bold text-[#0A1F44]">Data Protection & GDPR Compliance</h3>
                </div>
                <p className="text-gray-700 mb-3">
                  Comprehensive training on GDPR, Data Protection Act 2018, and data handling procedures. All professionals understand data subject rights, breach notification, and privacy by design principles.
                </p>
              </div>

              <div className="p-8 bg-gray-50 rounded-sm border border-gray-200">
                <div className="flex items-start gap-4 mb-3">
                  <FileText size={24} className="text-[#C1121F] flex-shrink-0 mt-1" />
                  <h3 className="text-xl font-bold text-[#0A1F44]">Cybersecurity & Information Security</h3>
                </div>
                <p className="text-gray-700 mb-3">
                  All technology professionals receive cybersecurity training covering threat identification, secure coding practices, access controls, and incident response procedures.
                </p>
              </div>

              <div className="p-8 bg-gray-50 rounded-sm border border-gray-200">
                <div className="flex items-start gap-4 mb-3">
                  <FileText size={24} className="text-[#C1121F] flex-shrink-0 mt-1" />
                  <h3 className="text-xl font-bold text-[#0A1F44]">Professional Conduct & Ethics</h3>
                </div>
                <p className="text-gray-700 mb-3">
                  All professionals maintain high ethical standards, including responsible disclosure of vulnerabilities, protection of intellectual property, and adherence to professional codes of conduct.
                </p>
              </div>

              <div className="p-8 bg-gray-50 rounded-sm border border-gray-200">
                <div className="flex items-start gap-4 mb-3">
                  <FileText size={24} className="text-[#C1121F] flex-shrink-0 mt-1" />
                  <h3 className="text-xl font-bold text-[#0A1F44]">Confidentiality & NDA Compliance</h3>
                </div>
                <p className="text-gray-700 mb-3">
                  Strict adherence to confidentiality agreements and non-disclosure agreements. All professionals sign NDAs and receive training on protecting client information and trade secrets.
                </p>
              </div>

              <div className="p-8 bg-gray-50 rounded-sm border border-gray-200">
                <div className="flex items-start gap-4 mb-3">
                  <FileText size={24} className="text-[#C1121F] flex-shrink-0 mt-1" />
                  <h3 className="text-xl font-bold text-[#0A1F44]">Continuous Professional Development</h3>
                </div>
                <p className="text-gray-700 mb-3">
                  All professionals maintain current certifications and engage in continuous professional development to stay updated with evolving technology standards and security practices.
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
                  The compliance process typically takes 2-4 weeks from initial application to final approval. This includes Standard DBS checks (5-10 working days), security clearance verification (2-3 days), reference verification (3-5 days), and right to work confirmation (1-2 days). We'll keep you updated throughout.
                </p>
              </div>

              <div className="p-8 bg-gray-50 rounded-sm border border-gray-200">
                <h3 className="text-xl font-bold text-[#0A1F44] mb-3">Do I need specific certifications or qualifications?</h3>
                <p className="text-gray-700 leading-relaxed">
                  Certification requirements depend on your role. Common certifications include CompTIA Security+, CISSP, or vendor-specific certifications (AWS, Azure, Google Cloud). We can discuss which certifications are most valuable for your target roles. Some employers provide certification training as part of employment.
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
                  Yes, for most technology roles, you can often start work pending DBS completion. However, roles with access to sensitive systems or classified information may require DBS clearance before starting. We'll advise you on a case-by-case basis. Your employer will make the final decision.
                </p>
              </div>

              <div className="p-8 bg-gray-50 rounded-sm border border-gray-200">
                <h3 className="text-xl font-bold text-[#0A1F44] mb-3">How often do I need to renew my DBS check?</h3>
                <p className="text-gray-700 leading-relaxed">
                  DBS Standard Checks are valid for 3 years. We'll remind you when renewal is due. Some employers may require more frequent checks (annually) depending on their specific requirements and security protocols. We'll inform you of any additional requirements when placing you with an employer.
                </p>
              </div>

              <div className="p-8 bg-gray-50 rounded-sm border border-gray-200">
                <h3 className="text-xl font-bold text-[#0A1F44] mb-3">What if I have a previous conviction?</h3>
                <p className="text-gray-700 leading-relaxed">
                  Having a conviction doesn't automatically exclude you from technology work. We assess each case individually based on the nature, severity, and time elapsed since the offense. Some convictions may be filtered under the Rehabilitation of Offenders Act. We encourage you to disclose any convictions upfront so we can properly advise you.
                </p>
              </div>

              <div className="p-8 bg-gray-50 rounded-sm border border-gray-200">
                <h3 className="text-xl font-bold text-[#0A1F44] mb-3">Do you help with professional development and upskilling?</h3>
                <p className="text-gray-700 leading-relaxed">
                  Yes, we can guide you on relevant certifications and training to enhance your career prospects. We maintain relationships with training providers and can often negotiate discounted rates for our candidates. Continuous professional development is essential in technology, and we encourage all our professionals to stay current with industry trends.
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
            <h2 className="text-3xl font-bold mb-4">Ready to Join Chelmark Technology?</h2>
            <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
              Our rigorous compliance process ensures you're working in a secure, professional technology environment. Start your application today.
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
