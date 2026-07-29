import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SEOHead from '@/components/SEOHead';
import { CheckCircle, AlertCircle, FileText, Shield } from 'lucide-react';

/**
 * Compliance Page - Chelmark FM
 * Design: Corporate Minimalism with Strategic Boldness
 * Detailed compliance requirements for Facilities Management sector
 */
export default function ComplianceFM() {
  const requirements = [
    {
      category: 'Standard DBS Check',
      description: 'Disclosure and Barring Service (DBS) Standard Check verifies criminal history for facilities management roles.',
      items: ['Standard DBS Certificate', 'Criminal Record Check', 'Overseas Police Certificate (if applicable)', 'Valid for 3 years'],
    },
    {
      category: 'Health & Safety Certification',
      description: 'Comprehensive health and safety qualifications required for FM professionals.',
      items: ['IOSH Managing Safely (or equivalent)', 'First Aid at Work certification', 'Manual Handling training', 'COSHH awareness training'],
    },
    {
      category: 'Sector-Specific Qualifications',
      description: 'Industry-recognized qualifications for facilities management roles.',
      items: ['IFM (Institute of Facilities Management) membership', 'NVQ/SVQ Level 2+ in relevant area', 'NEBOSH certification (for supervisors)', 'Asbestos Awareness training'],
    },
    {
      category: 'Identity & Right to Work',
      description: 'Proof of identity and authorization to work in the UK.',
      items: ['Valid Passport or Driving License', 'Proof of Address (utility bill, council tax)', 'National Insurance Number verification', 'Right to Work in UK verification'],
    },
    {
      category: 'References & Employment History',
      description: 'Verified references from previous employers confirm professional competence.',
      items: ['Minimum 2 professional references', '5-year employment history', 'Explanation of any gaps in employment', 'Previous FM experience verification'],
    },
    {
      category: 'Specialized Training',
      description: 'Additional training specific to facilities management environments.',
      items: ['Fire Safety awareness', 'Legionella risk assessment knowledge', 'Environmental compliance training', 'Security & access control training'],
    },
  ];

  const regulatoryBodies = [
    {
      name: 'Health and Safety Executive (HSE)',
      description: 'Enforces health and safety regulations in workplaces',
      link: 'https://www.hse.gov.uk',
    },
    {
      name: 'Institute of Facilities Management (IFM)',
      description: 'Professional body for facilities management standards',
      link: 'https://www.ifm.org.uk',
    },
    {
      name: 'IOSH (Institution of Occupational Safety and Health)',
      description: 'Sets health and safety professional standards',
      link: 'https://www.iosh.co.uk',
    },
    {
      name: 'Environmental Agency',
      description: 'Regulates environmental compliance and waste management',
      link: 'https://www.gov.uk/government/organisations/environment-agency',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <SEOHead
        title="Facilities Management Compliance Requirements | Chelmark FM Staffing"
        description="Chelmark FM's compliance standards for facilities management professionals: IOSH, NEBOSH, CSCS, Right to Work, and HSE regulatory requirements for safe workplace management across the UK."
        canonical="/compliance/fm"
        keywords="UK recruitment agency, staffing agency UK, Chelmark Staffing, facilities management compliance UK, FM contractor vetting, IOSH NEBOSH requirements, CSCS card requirements, HSE compliance staffing UK, health and safety FM staffing"
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Our Sectors', url: '/sectors' },
          { name: 'Chelmark FM', url: '/sectors/fm' },
          { name: 'Compliance', url: '/compliance/fm' },
        ]}
        faqs={[
          { question: 'How long does the FM compliance process take?', answer: 'The compliance process typically takes 2–4 weeks from initial application to final approval. This includes DBS checks (5–10 working days), health and safety certification verification (2–3 days), reference verification (3–5 days), and right to work confirmation (1–2 days).' },
          { question: 'Do I need IOSH Managing Safely certification for FM roles?', answer: 'IOSH Managing Safely is required for supervisory and management FM roles. If you do not have it, we can provide guidance on accredited training providers. The course typically takes 3–5 days and costs between £300–500. Some employers may provide this training as part of induction.' },
          { question: 'Can I start FM work while my DBS check is pending?', answer: 'For most FM roles, DBS clearance should be completed before starting. However, some lower-risk positions may allow you to begin work pending DBS completion. We will advise you on a case-by-case basis, and your client will make the final decision on whether to allow a conditional start.' },
          { question: 'What health and safety qualifications are needed for facilities management?', answer: 'Common requirements include IOSH Managing Safely, NEBOSH General Certificate, and CSCS card for site-based roles. First Aid at Work certification is also frequently required. We will advise on the specific requirements for each placement based on the client and role type.' },
          { question: 'What if I have a previous conviction and want to work in facilities management?', answer: 'Having a conviction does not automatically exclude you from FM work. Each case is assessed individually based on the nature, severity, and time elapsed since the offence. Some convictions may be filtered under the Rehabilitation of Offenders Act. We encourage full disclosure upfront so we can advise you properly.' },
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
              Chelmark FM<br />
              <span className="text-[#C1121F]">Compliance Requirements</span>
            </h1>
            <p className="text-lg text-gray-300">
              Comprehensive compliance standards ensuring all facilities management professionals meet HSE, IFM, and industry-specific requirements for safe workplace management.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container max-w-4xl">
          {/* Overview */}
          <div className="mb-16 p-8 bg-amber-50 border-l-4 border-[#C1121F] rounded-sm">
            <div className="flex gap-4">
              <Shield size={32} className="text-[#C1121F] flex-shrink-0 mt-1" />
              <div>
                <h2 className="text-2xl font-bold text-[#0A1F44] mb-3">Our Commitment to Excellence</h2>
                <p className="text-gray-700 leading-relaxed">
                  Chelmark FM maintains the highest compliance standards to ensure safe, efficient, and compliant facilities management. Every professional undergoes rigorous vetting, DBS checks, and verification of health and safety qualifications. We exceed HSE standards and follow best practices set by the Institute of Facilities Management.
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
                  <h3 className="text-xl font-bold text-[#0A1F44]">Health & Safety Management</h3>
                </div>
                <p className="text-gray-700 mb-3">
                  Comprehensive health and safety compliance covering workplace risk assessment, hazard identification, incident reporting, and emergency procedures in accordance with HSE regulations.
                </p>
              </div>

              <div className="p-8 bg-gray-50 rounded-sm border border-gray-200">
                <div className="flex items-start gap-4 mb-3">
                  <FileText size={24} className="text-[#C1121F] flex-shrink-0 mt-1" />
                  <h3 className="text-xl font-bold text-[#0A1F44]">Environmental Compliance</h3>
                </div>
                <p className="text-gray-700 mb-3">
                  Adherence to environmental regulations including waste management, recycling procedures, chemical handling, and sustainability practices.
                </p>
              </div>

              <div className="p-8 bg-gray-50 rounded-sm border border-gray-200">
                <div className="flex items-start gap-4 mb-3">
                  <FileText size={24} className="text-[#C1121F] flex-shrink-0 mt-1" />
                  <h3 className="text-xl font-bold text-[#0A1F44]">Building & Asset Management</h3>
                </div>
                <p className="text-gray-700 mb-3">
                  Compliance with building regulations, maintenance standards, statutory inspections (PAT, gas safety, fire safety), and asset protection procedures.
                </p>
              </div>

              <div className="p-8 bg-gray-50 rounded-sm border border-gray-200">
                <div className="flex items-start gap-4 mb-3">
                  <FileText size={24} className="text-[#C1121F] flex-shrink-0 mt-1" />
                  <h3 className="text-xl font-bold text-[#0A1F44]">Data Protection & Confidentiality</h3>
                </div>
                <p className="text-gray-700 mb-3">
                  Strict adherence to GDPR and Data Protection Act 2018. All professionals sign confidentiality agreements and receive training on handling sensitive facility information securely.
                </p>
              </div>

              <div className="p-8 bg-gray-50 rounded-sm border border-gray-200">
                <div className="flex items-start gap-4 mb-3">
                  <FileText size={24} className="text-[#C1121F] flex-shrink-0 mt-1" />
                  <h3 className="text-xl font-bold text-[#0A1F44]">Professional Conduct & Standards</h3>
                </div>
                <p className="text-gray-700 mb-3">
                  All professionals maintain professional standards, appropriate conduct, and commitment to continuous improvement in facilities management practices.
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
                  The compliance process typically takes 2-4 weeks from initial application to final approval. This includes DBS checks (5-10 working days), health and safety certification verification (2-3 days), reference verification (3-5 days), and right to work confirmation (1-2 days). We'll keep you updated throughout.
                </p>
              </div>

              <div className="p-8 bg-gray-50 rounded-sm border border-gray-200">
                <h3 className="text-xl font-bold text-[#0A1F44] mb-3">Do I need IOSH Managing Safely certification?</h3>
                <p className="text-gray-700 leading-relaxed">
                  IOSH Managing Safely is required for supervisory and management FM roles. If you don't have it, we can provide guidance on accredited training providers. The course typically takes 3-5 days and costs between £300-500. Some employers may provide this training as part of induction.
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
                  For most FM roles, DBS clearance should be completed before starting. However, some lower-risk positions may allow you to begin work pending DBS completion. We'll advise you on a case-by-case basis. Your client will make the final decision on whether to allow conditional start.
                </p>
              </div>

              <div className="p-8 bg-gray-50 rounded-sm border border-gray-200">
                <h3 className="text-xl font-bold text-[#0A1F44] mb-3">How often do I need to renew my DBS check?</h3>
                <p className="text-gray-700 leading-relaxed">
                  DBS Standard Checks are valid for 3 years. We'll remind you when renewal is due. Some clients may require more frequent checks (annually) depending on their specific requirements and risk assessment. We'll inform you of any additional requirements when placing you with a client.
                </p>
              </div>

              <div className="p-8 bg-gray-50 rounded-sm border border-gray-200">
                <h3 className="text-xl font-bold text-[#0A1F44] mb-3">What if I have a previous conviction?</h3>
                <p className="text-gray-700 leading-relaxed">
                  Having a conviction doesn't automatically exclude you from FM work. We assess each case individually based on the nature, severity, and time elapsed since the offense. Some convictions may be filtered under the Rehabilitation of Offenders Act. We encourage you to disclose any convictions upfront so we can properly advise you.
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
            <h2 className="text-3xl font-bold mb-4">Ready to Join Chelmark FM?</h2>
            <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
              Our rigorous compliance process ensures you're working in a safe, professional facilities management environment. Start your application today.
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
