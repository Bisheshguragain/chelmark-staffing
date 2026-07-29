import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SEOHead from '@/components/SEOHead';
import { CheckCircle, AlertCircle, FileText, Shield } from 'lucide-react';

/**
 * Compliance Page - Chelmark Education
 * Design: Corporate Minimalism with Strategic Boldness
 * Detailed compliance requirements for Education sector
 */
export default function ComplianceEducation() {
  const requirements = [
    {
      category: 'Enhanced DBS Check',
      description: 'Disclosure and Barring Service (DBS) Enhanced Check is mandatory for all education professionals working with children.',
      items: ['Enhanced DBS Certificate', 'Barred List Check (Children)', 'Overseas Police Certificate (if applicable)', 'Valid for 3 years'],
    },
    {
      category: 'Teaching Qualifications',
      description: 'Verified teaching qualifications and subject specialisms as required by the role.',
      items: ['PGCE or equivalent teaching qualification', 'QTS (Qualified Teacher Status)', 'Subject-specific qualifications', 'Continuous Professional Development (CPD) records'],
    },
    {
      category: 'Safeguarding Training',
      description: 'Comprehensive safeguarding training specific to educational settings and child protection.',
      items: ['Safeguarding Children training (Level 3)', 'Child Protection awareness', 'Prevent Duty training', 'Mental Health & Wellbeing awareness'],
    },
    {
      category: 'Identity & Right to Work',
      description: 'Proof of identity and authorization to work in the UK.',
      items: ['Valid Passport or Driving License', 'Proof of Address (utility bill, council tax)', 'National Insurance Number verification', 'Right to Work in UK verification'],
    },
    {
      category: 'References & Employment History',
      description: 'Verified references from educational institutions confirm professional competence.',
      items: ['Minimum 2 professional references from schools', '5-year employment history', 'Explanation of any gaps in employment', 'Previous teaching experience verification'],
    },
    {
      category: 'Health & Medical Clearance',
      description: 'Health screening ensures professionals are fit to work in educational environments.',
      items: ['Occupational Health Assessment', 'Immunization records (MMR)', 'Medical fitness declaration', 'Mental health & wellbeing assessment'],
    },
  ];

  const regulatoryBodies = [
    {
      name: 'Department for Education (DfE)',
      description: 'Sets education policy and standards for UK schools',
      link: 'https://www.gov.uk/government/organisations/department-for-education',
    },
    {
      name: 'Ofsted',
      description: 'Inspects and regulates education and childcare services',
      link: 'https://www.gov.uk/government/organisations/ofsted',
    },
    {
      name: 'Teaching Regulation Agency (TRA)',
      description: 'Maintains the register of qualified teachers',
      link: 'https://www.gov.uk/government/organisations/teaching-regulation-agency',
    },
    {
      name: 'Disclosure and Barring Service (DBS)',
      description: 'Provides criminal record checks and manages barred lists',
      link: 'https://www.gov.uk/government/organisations/disclosure-and-barring-service',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <SEOHead
        title="Education Sector Compliance Requirements | Chelmark Education Staffing"
        description="Chelmark Education's compliance standards for teachers and education staff: Enhanced DBS, Barred List checks, Qualified Teacher Status, Right to Work, and Ofsted safeguarding requirements for UK schools."
        canonical="/compliance/education"
        keywords="UK recruitment agency, staffing agency UK, Chelmark Staffing, education staffing compliance UK, teacher DBS check, QTS requirements, school safeguarding compliance, supply teacher compliance, Ofsted compliance staffing UK"
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Our Sectors', url: '/sectors' },
          { name: 'Chelmark Education', url: '/sectors/education' },
          { name: 'Compliance', url: '/compliance/education' },
        ]}
        faqs={[
          { question: 'How long does the education compliance process take?', answer: 'The compliance process typically takes 2–4 weeks from initial application to final approval. This includes Enhanced DBS checks (5–10 working days), QTS verification (2–3 days), reference verification (3–5 days), and safeguarding training confirmation (1–2 days).' },
          { question: 'Do I need QTS (Qualified Teacher Status) to teach through Chelmark?', answer: 'Yes, QTS is required for most teaching positions in schools. We verify your QTS status through the Teaching Regulation Agency (TRA) database. If you are a newly qualified teacher or from overseas, we can guide you through the QTS application process.' },
          { question: 'Can I teach while my DBS check is pending?', answer: 'No. Enhanced DBS clearance must be completed and verified before you can begin teaching in schools. This is a regulatory requirement to protect children. We can sometimes arrange supply work in other sectors while your DBS is being processed.' },
          { question: 'Do I need to complete Prevent Duty training for education roles?', answer: 'Yes, Prevent Duty training is mandatory for all school staff. If you have not completed it, we can provide guidance on accredited online courses. Most courses take 1–2 hours. Schools will often provide this training during induction if you have not completed it beforehand.' },
          { question: 'What if I have a previous conviction and want to work in education?', answer: 'Having a conviction does not automatically exclude you from teaching. Each case is assessed individually based on the nature, severity, and time elapsed since the offence. Some convictions may be filtered under the Rehabilitation of Offenders Act. We encourage full disclosure upfront so we can advise you properly.' },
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
              Chelmark Education<br />
              <span className="text-[#C1121F]">Compliance Requirements</span>
            </h1>
            <p className="text-lg text-gray-300">
              Rigorous compliance standards ensuring all education professionals meet Ofsted, DfE, and safeguarding requirements for working with children.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container max-w-4xl">
          {/* Overview */}
          <div className="mb-16 p-8 bg-green-50 border-l-4 border-[#C1121F] rounded-sm">
            <div className="flex gap-4">
              <Shield size={32} className="text-[#C1121F] flex-shrink-0 mt-1" />
              <div>
                <h2 className="text-2xl font-bold text-[#0A1F44] mb-3">Our Commitment to Excellence</h2>
                <p className="text-gray-700 leading-relaxed">
                  Chelmark Education maintains the highest compliance standards to ensure the safety and educational quality in schools. Every professional undergoes rigorous vetting, enhanced DBS checks, and verification of teaching qualifications. We exceed Ofsted standards and follow best practices set by the Department for Education.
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
                  <h3 className="text-xl font-bold text-[#0A1F44]">Safeguarding & Child Protection</h3>
                </div>
                <p className="text-gray-700 mb-3">
                  All education professionals must complete comprehensive safeguarding training covering child protection, abuse recognition, reporting procedures, and duty of care obligations in accordance with Keeping Children Safe in Education (KCSIE) guidance.
                </p>
              </div>

              <div className="p-8 bg-gray-50 rounded-sm border border-gray-200">
                <div className="flex items-start gap-4 mb-3">
                  <FileText size={24} className="text-[#C1121F] flex-shrink-0 mt-1" />
                  <h3 className="text-xl font-bold text-[#0A1F44]">Prevent Duty Compliance</h3>
                </div>
                <p className="text-gray-700 mb-3">
                  All staff receive training on the Prevent Duty under the Counter-Terrorism and Security Act 2015, including recognizing radicalization and reporting procedures.
                </p>
              </div>

              <div className="p-8 bg-gray-50 rounded-sm border border-gray-200">
                <div className="flex items-start gap-4 mb-3">
                  <FileText size={24} className="text-[#C1121F] flex-shrink-0 mt-1" />
                  <h3 className="text-xl font-bold text-[#0A1F44]">Confidentiality & Data Protection</h3>
                </div>
                <p className="text-gray-700 mb-3">
                  Strict adherence to GDPR and Data Protection Act 2018. All professionals sign confidentiality agreements and receive training on handling sensitive student information securely.
                </p>
              </div>

              <div className="p-8 bg-gray-50 rounded-sm border border-gray-200">
                <div className="flex items-start gap-4 mb-3">
                  <FileText size={24} className="text-[#C1121F] flex-shrink-0 mt-1" />
                  <h3 className="text-xl font-bold text-[#0A1F44]">Professional Conduct & Standards</h3>
                </div>
                <p className="text-gray-700 mb-3">
                  All professionals adhere to the Teachers' Standards and code of conduct, including appropriate professional boundaries, conduct outside school, and use of social media.
                </p>
              </div>

              <div className="p-8 bg-gray-50 rounded-sm border border-gray-200">
                <div className="flex items-start gap-4 mb-3">
                  <FileText size={24} className="text-[#C1121F] flex-shrink-0 mt-1" />
                  <h3 className="text-xl font-bold text-[#0A1F44]">Equality & Diversity</h3>
                </div>
                <p className="text-gray-700 mb-3">
                  Full compliance with Equality Act 2010. All professionals receive training on treating students with dignity and respect, regardless of protected characteristics.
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
                  The compliance process typically takes 2-4 weeks from initial application to final approval. This includes Enhanced DBS checks (5-10 working days), QTS verification (2-3 days), reference verification (3-5 days), and safeguarding training confirmation (1-2 days). We'll keep you updated throughout.
                </p>
              </div>

              <div className="p-8 bg-gray-50 rounded-sm border border-gray-200">
                <h3 className="text-xl font-bold text-[#0A1F44] mb-3">Do I need QTS (Qualified Teacher Status)?</h3>
                <p className="text-gray-700 leading-relaxed">
                  Yes, QTS is required for most teaching positions in schools. We verify your QTS status through the Teaching Regulation Agency (TRA) database. If you're a newly qualified teacher or from overseas, we can guide you through the QTS application process. Some specialist roles may have alternative qualifications.
                </p>
              </div>

              <div className="p-8 bg-gray-50 rounded-sm border border-gray-200">
                <h3 className="text-xl font-bold text-[#0A1F44] mb-3">What if I have a gap in my employment history?</h3>
                <p className="text-gray-700 leading-relaxed">
                  Employment gaps are common and not automatically disqualifying. We'll ask you to provide an explanation for any gaps exceeding 3 months. Reasons such as illness, further study, travel, or caring responsibilities are understood. We assess each situation individually and transparently.
                </p>
              </div>

              <div className="p-8 bg-gray-50 rounded-sm border border-gray-200">
                <h3 className="text-xl font-bold text-[#0A1F44] mb-3">Can I teach while my DBS check is pending?</h3>
                <p className="text-gray-700 leading-relaxed">
                  No, Enhanced DBS clearance must be completed and verified before you can begin teaching in schools. This is a regulatory requirement to protect children. However, we can often arrange supply work in other sectors while your DBS is being processed.
                </p>
              </div>

              <div className="p-8 bg-gray-50 rounded-sm border border-gray-200">
                <h3 className="text-xl font-bold text-[#0A1F44] mb-3">How often do I need to renew my DBS check?</h3>
                <p className="text-gray-700 leading-relaxed">
                  DBS Enhanced Checks are valid for 3 years. We'll remind you when renewal is due. Some schools may require more frequent checks (annually) depending on their specific requirements. We'll inform you of any additional requirements when placing you with a school.
                </p>
              </div>

              <div className="p-8 bg-gray-50 rounded-sm border border-gray-200">
                <h3 className="text-xl font-bold text-[#0A1F44] mb-3">What if I have a previous conviction?</h3>
                <p className="text-gray-700 leading-relaxed">
                  Having a conviction doesn't automatically exclude you from teaching. We assess each case individually based on the nature, severity, and time elapsed since the offense. Some convictions may be filtered under the Rehabilitation of Offenders Act. We encourage you to disclose any convictions upfront so we can properly advise you.
                </p>
              </div>

              <div className="p-8 bg-gray-50 rounded-sm border border-gray-200">
                <h3 className="text-xl font-bold text-[#0A1F44] mb-3">Do I need to complete Prevent Duty training?</h3>
                <p className="text-gray-700 leading-relaxed">
                  Yes, Prevent Duty training is mandatory for all school staff. If you haven't completed it, we can provide guidance on accredited online courses. Most courses take 1-2 hours and cost between £10-30. Schools will often provide this training during induction if you haven't completed it beforehand.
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
            <h2 className="text-3xl font-bold mb-4">Ready to Join Chelmark Education?</h2>
            <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
              Our rigorous compliance process ensures you're working in a safe, professional educational environment. Start your application today.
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
