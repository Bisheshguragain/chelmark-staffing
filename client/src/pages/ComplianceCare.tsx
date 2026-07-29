import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SEOHead from '@/components/SEOHead';
import { CheckCircle, AlertCircle, FileText, Shield } from 'lucide-react';

/**
 * Compliance Page - Chelmark Care
 * Design: Corporate Minimalism with Strategic Boldness
 * Detailed compliance requirements for Care sector
 */
export default function ComplianceCare() {
  const requirements = [
    {
      category: 'Enhanced DBS Check',
      description: 'Disclosure and Barring Service (DBS) Enhanced Check is mandatory for all care professionals working with vulnerable adults and children.',
      items: ['Enhanced DBS Certificate', 'Barred List Check', 'Overseas Police Certificate (if applicable)', 'Valid for 3 years'],
    },
    {
      category: 'Care Certificate',
      description: 'The Care Certificate is a nationally recognized qualification demonstrating competence in care delivery.',
      items: ['Care Certificate', 'First Aid at Work certification', 'Health & Safety awareness', 'Safeguarding training'],
    },
    {
      category: 'Identity & Address Verification',
      description: 'Proof of identity and current address are essential for all placements.',
      items: ['Valid Passport or Driving License', 'Proof of Address (utility bill, council tax)', 'National Insurance Number verification', 'Right to Work in UK verification'],
    },
    {
      category: 'Health & Medical Clearance',
      description: 'Health screening ensures professionals are fit to work in care environments.',
      items: ['Occupational Health Assessment', 'Tuberculosis (TB) screening', 'Immunization records (Hepatitis B, MMR)', 'Medical fitness declaration'],
    },
    {
      category: 'References & Employment History',
      description: 'Verified references from previous employers ensure reliability and competence.',
      items: ['Minimum 2 professional references', '5-year employment history', 'Explanation of any gaps in employment', 'Previous care experience verification'],
    },
    {
      category: 'Safeguarding & Training',
      description: 'Comprehensive safeguarding training protects vulnerable individuals.',
      items: ['Safeguarding Adults training', 'Safeguarding Children training (if applicable)', 'Mental Capacity Act awareness', 'Confidentiality & Data Protection training'],
    },
  ];

  const regulatoryBodies = [
    {
      name: 'Care Quality Commission (CQC)',
      description: 'Regulates and inspects care services in England',
      link: 'https://www.cqc.org.uk',
    },
    {
      name: 'Disclosure and Barring Service (DBS)',
      description: 'Provides criminal record checks and manages barred lists',
      link: 'https://www.gov.uk/government/organisations/disclosure-and-barring-service',
    },
    {
      name: 'Skills for Care',
      description: 'Develops and maintains the Care Certificate standard',
      link: 'https://www.skillsforcare.org.uk',
    },
    {
      name: 'Health and Safety Executive (HSE)',
      description: 'Enforces health and safety regulations in care settings',
      link: 'https://www.hse.gov.uk',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <SEOHead
        title="Care Sector Compliance Requirements | Chelmark Care Staffing"
        description="Chelmark Care's compliance standards for care professionals: Enhanced DBS, Care Certificate, Right to Work, professional references, and regulatory requirements for working with vulnerable adults and children in the UK."
        canonical="/compliance/care"
        keywords="UK recruitment agency, staffing agency UK, Chelmark Staffing, care staffing compliance UK, CQC compliance care workers, DBS check care workers, care certificate requirements, right to work care sector, CQC compliant care staffing agency UK"
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Our Sectors', url: '/sectors' },
          { name: 'Chelmark Care', url: '/sectors/care' },
          { name: 'Compliance', url: '/compliance/care' },
        ]}
        faqs={[
          { question: 'How long does the care compliance process take?', answer: 'The compliance process typically takes 2–4 weeks from initial application to final approval, including DBS checks (5–10 working days), reference verification (3–5 days), and health screening (2–3 days). Some checks run in parallel to expedite the process.' },
          { question: 'Can I start care work while my DBS check is pending?', answer: 'No. DBS clearance must be completed and verified before you can begin any care role. This is a regulatory requirement to protect vulnerable individuals. However, we can sometimes arrange temporary assignments in other sectors while your DBS is being processed.' },
          { question: 'What qualifications do I need to work in care through Chelmark?', answer: 'At minimum, you will need a Care Certificate or equivalent care qualification. First Aid at Work certification is also required. If you do not have these, we can advise on training opportunities to help you meet the requirements.' },
          { question: 'How often do I need to renew my DBS check for care work?', answer: 'Enhanced DBS Checks are valid for 3 years. Chelmark will remind you when renewal is due. Some clients may require more frequent checks depending on their specific requirements, and we will inform you of any additional requirements at the time of placement.' },
          { question: 'Does a previous conviction prevent me from working in care?', answer: 'Having a conviction does not automatically exclude you from care work. Each case is assessed individually based on the nature, severity, and time elapsed since the offence. Some convictions may be filtered under the Rehabilitation of Offenders Act. We encourage full disclosure upfront so we can advise you properly.' },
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
              Chelmark Care<br />
              <span className="text-[#C1121F]">Compliance Requirements</span>
            </h1>
            <p className="text-lg text-gray-300">
              Comprehensive compliance standards ensuring all care professionals meet the highest regulatory and professional standards for working with vulnerable individuals.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container max-w-4xl">
          {/* Overview */}
          <div className="mb-16 p-8 bg-blue-50 border-l-4 border-[#C1121F] rounded-sm">
            <div className="flex gap-4">
              <Shield size={32} className="text-[#C1121F] flex-shrink-0 mt-1" />
              <div>
                <h2 className="text-2xl font-bold text-[#0A1F44] mb-3">Our Commitment to Excellence</h2>
                <p className="text-gray-700 leading-relaxed">
                  Chelmark Care maintains the highest compliance standards to ensure the safety, dignity, and wellbeing of vulnerable individuals. Every professional undergoes rigorous vetting, comprehensive background checks, and verified training before placement. We exceed CQC standards and follow best practices set by Skills for Care.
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
                  <h3 className="text-xl font-bold text-[#0A1F44]">Safeguarding Policy</h3>
                </div>
                <p className="text-gray-700 mb-3">
                  All care professionals must complete comprehensive safeguarding training covering the protection of vulnerable adults and children. This includes understanding abuse types, reporting procedures, and duty of care obligations.
                </p>
              </div>

              <div className="p-8 bg-gray-50 rounded-sm border border-gray-200">
                <div className="flex items-start gap-4 mb-3">
                  <FileText size={24} className="text-[#C1121F] flex-shrink-0 mt-1" />
                  <h3 className="text-xl font-bold text-[#0A1F44]">Confidentiality & Data Protection</h3>
                </div>
                <p className="text-gray-700 mb-3">
                  Strict adherence to GDPR and Data Protection Act 2018. All professionals sign confidentiality agreements and receive training on handling sensitive personal information securely.
                </p>
              </div>

              <div className="p-8 bg-gray-50 rounded-sm border border-gray-200">
                <div className="flex items-start gap-4 mb-3">
                  <FileText size={24} className="text-[#C1121F] flex-shrink-0 mt-1" />
                  <h3 className="text-xl font-bold text-[#0A1F44]">Health & Safety Compliance</h3>
                </div>
                <p className="text-gray-700 mb-3">
                  Compliance with Health and Safety at Work Act 1974 and Care Quality Commission standards. All professionals receive induction training covering manual handling, infection control, and emergency procedures.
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
                  The compliance process typically takes 2-4 weeks from initial application to final approval. This includes DBS checks (5-10 working days), reference verification (3-5 days), and health screening (2-3 days). Some checks may run in parallel to expedite the process. We'll keep you updated throughout.
                </p>
              </div>

              <div className="p-8 bg-gray-50 rounded-sm border border-gray-200">
                <h3 className="text-xl font-bold text-[#0A1F44] mb-3">What if I have a gap in my employment history?</h3>
                <p className="text-gray-700 leading-relaxed">
                  Employment gaps are common and not automatically disqualifying. We'll ask you to provide an explanation for any gaps exceeding 3 months. Reasons such as illness, education, travel, or caring responsibilities are understood. We assess each situation individually and transparently.
                </p>
              </div>

              <div className="p-8 bg-gray-50 rounded-sm border border-gray-200">
                <h3 className="text-xl font-bold text-[#0A1F44] mb-3">Can I start work while my DBS check is pending?</h3>
                <p className="text-gray-700 leading-relaxed">
                  No, DBS clearance must be completed and verified before you can begin any care role. This is a regulatory requirement to protect vulnerable individuals. However, we can often arrange temporary assignments in other sectors while your DBS is being processed.
                </p>
              </div>

              <div className="p-8 bg-gray-50 rounded-sm border border-gray-200">
                <h3 className="text-xl font-bold text-[#0A1F44] mb-3">What qualifications do I need to get started?</h3>
                <p className="text-gray-700 leading-relaxed">
                  At minimum, you'll need a Care Certificate or equivalent care qualification. If you don't have one, we can discuss training opportunities. First Aid at Work certification is also required. We work with candidates to identify any training gaps and can often provide guidance on obtaining necessary qualifications.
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
                  Having a conviction doesn't automatically exclude you from care work. We assess each case individually based on the nature, severity, and time elapsed since the offense. Some convictions may be filtered under the Rehabilitation of Offenders Act. We encourage you to disclose any convictions upfront so we can properly advise you.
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
            <h2 className="text-3xl font-bold mb-4">Ready to Join Chelmark Care?</h2>
            <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
              Our rigorous compliance process ensures you're working in a safe, professional environment. Start your application today.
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
