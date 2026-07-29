/**
 * Privacy Policy Page - Chelmark Staffing
 * Design: Premium Corporate — branded hero, sticky ToC sidebar, back button, styled sections
 */
import { useLocation } from 'wouter';
import { ArrowLeft, Shield, Phone, Mail, MapPin, ChevronRight, Lock, Eye, Database, Globe, Users, AlertCircle, FileText } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SEOHead from '@/components/SEOHead';

const sections = [
  { id: 'introduction', label: '1. Introduction' },
  { id: 'information-collected', label: '2. Information We Collect' },
  { id: 'legal-basis', label: '3. Legal Basis for Processing' },
  { id: 'how-we-use', label: '4. How We Use Your Information' },
  { id: 'data-sharing', label: '5. Data Sharing & Disclosure' },
  { id: 'data-retention', label: '6. Data Retention' },
  { id: 'your-rights', label: '7. Your Rights' },
  { id: 'data-security', label: '8. Data Security' },
  { id: 'international-transfers', label: '9. International Transfers' },
  { id: 'childrens-privacy', label: '10. Children\'s Privacy' },
  { id: 'changes', label: '11. Changes to Policy' },
  { id: 'contact', label: '12. Contact Us' },
  { id: 'dpo', label: '13. Data Protection Officer' },
];

function SectionCard({ id, icon: Icon, title, children }: { id: string; icon: React.ElementType; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-32">
      <div className="bg-white border border-gray-100 rounded-sm shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden">
        <div className="flex items-center gap-3 px-6 py-4 border-b border-gray-100 bg-gradient-to-r from-[#F8F9FB] to-white">
          <div className="p-2 bg-[#0A1F44] rounded-sm">
            <Icon size={16} className="text-[#C1121F]" />
          </div>
          <h2 className="text-lg font-bold text-[#0A1F44]">{title}</h2>
        </div>
        <div className="px-6 py-5 text-gray-700 leading-relaxed space-y-4">
          {children}
        </div>
      </div>
    </section>
  );
}

function SubSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="pl-4 border-l-2 border-[#C1121F]/30">
      <h3 className="font-semibold text-[#0A1F44] mb-2">{title}</h3>
      {children}
    </div>
  );
}

function BulletList({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-2">
          <ChevronRight size={16} className="text-[#C1121F] mt-0.5 flex-shrink-0" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function PrivacyPolicy() {
  const [, navigate] = useLocation();

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-[#F2F3F5]">
      <SEOHead
        title="Privacy Policy | Chelmark Staffing"
        description="Read Chelmark Staffing's Privacy Policy. We are committed to protecting your personal data in compliance with UK GDPR and the Data Protection Act 2018."
        canonical="/privacy"
        keywords="Chelmark Staffing privacy policy, data protection, GDPR recruitment agency UK"
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Privacy Policy', url: '/privacy' },
        ]}
      />
      <Header />

      {/* Hero Banner */}
      <section className="pt-32 pb-12 bg-gradient-to-br from-[#0A1F44] to-[#1A1A1A] text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#C1121F] opacity-5 rounded-full -mr-48 -mt-48" />
        <div className="container relative z-10">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors mb-6 group"
          >
            <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
            <span className="text-sm font-medium">Back to Home</span>
          </button>

          <div className="flex items-start gap-4">
            <div className="p-3 bg-[#C1121F] rounded-sm flex-shrink-0">
              <Shield size={28} className="text-white" />
            </div>
            <div>
              <div className="inline-block px-3 py-1 bg-white/10 rounded-sm text-xs font-semibold mb-3 text-gray-300">
                Legal Document · UK GDPR Compliant
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-3">Privacy Policy</h1>
              <p className="text-gray-300 text-lg max-w-2xl">
                We are committed to protecting your personal data and being transparent about how we use it.
              </p>
              <p className="text-gray-400 text-sm mt-3">Last updated: November 2025 &nbsp;·&nbsp; Compliant with UK GDPR & Data Protection Act 2018</p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="container py-12">
        <div className="flex gap-8 items-start">

          {/* Sticky Table of Contents */}
          <aside className="hidden lg:block w-64 flex-shrink-0 sticky top-28 self-start">
            <div className="bg-white border border-gray-100 rounded-sm shadow-sm overflow-hidden">
              <div className="px-4 py-3 bg-[#0A1F44] text-white">
                <p className="text-xs font-semibold uppercase tracking-wider">Contents</p>
              </div>
              <nav className="py-2">
                {sections.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => scrollToSection(s.id)}
                    className="w-full text-left px-4 py-2 text-xs text-gray-600 hover:text-[#C1121F] hover:bg-gray-50 transition-colors"
                  >
                    {s.label}
                  </button>
                ))}
              </nav>
            </div>

            <div className="mt-4 bg-[#0A1F44] text-white rounded-sm p-4 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-gray-300">Data Requests</p>
              <a href="tel:01212690130" className="flex items-center gap-2 text-sm hover:text-[#C1121F] transition-colors">
                <Phone size={14} />
                0121 269 0130
              </a>
              <a href="mailto:info@chelmark.co.uk" className="flex items-center gap-2 text-sm hover:text-[#C1121F] transition-colors">
                <Mail size={14} />
                info@chelmark.co.uk
              </a>
            </div>
          </aside>

          {/* Sections */}
          <div className="flex-1 min-w-0 space-y-4">

            <SectionCard id="introduction" icon={FileText} title="1. Introduction">
              <p>
                Chelmark Staffing ("we," "us," "our," or "Company") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website <strong>www.chelmark.co.uk</strong> and use our recruitment services.
              </p>
              <p>
                We comply with the UK General Data Protection Regulation (UK GDPR) and the Data Protection Act 2018. Please read this Privacy Policy carefully. If you do not agree with our policies and practices, please do not use our services.
              </p>
            </SectionCard>

            <SectionCard id="information-collected" icon={Database} title="2. Information We Collect">
              <SubSection title="2.1 Information You Provide Directly">
                <BulletList items={[
                  <><strong>Job Application Data:</strong> Name, email, phone number, CV/resume, work experience, qualifications, and additional information you provide.</>,
                  <><strong>Contact Form Data:</strong> Name, email, phone number, and message content when you contact us.</>,
                  <><strong>Chat Widget Data:</strong> Conversations in our live chat widget are recorded to improve our service.</>,
                  <><strong>Account Information:</strong> Login credentials and profile information if you create an account.</>,
                ]} />
              </SubSection>
              <SubSection title="2.2 Information Collected Automatically">
                <BulletList items={[
                  <><strong>Usage Data:</strong> Pages visited, time spent, links clicked, and referral sources.</>,
                  <><strong>Device Information:</strong> IP address, browser type, operating system, and device identifiers.</>,
                  <><strong>Cookies:</strong> We use cookies and similar tracking technologies. See our <a href="/cookie-policy" className="text-[#C1121F] hover:underline">Cookie Policy</a> for details.</>,
                ]} />
              </SubSection>
              <SubSection title="2.3 Special Categories of Data">
                <p>For certain roles (particularly in Care and Security sectors), we may process special categories of personal data including criminal conviction records and health information, with your explicit consent and in accordance with UK GDPR Article 9.</p>
              </SubSection>
            </SectionCard>

            <SectionCard id="legal-basis" icon={Shield} title="3. Legal Basis for Processing">
              <p className="mb-3">We process your personal data based on the following legal grounds:</p>
              <BulletList items={[
                <><strong>Contractual Necessity:</strong> Processing necessary to perform recruitment services and employment contracts.</>,
                <><strong>Legitimate Interests:</strong> To improve our services, prevent fraud, and maintain website security.</>,
                <><strong>Consent:</strong> Where you have explicitly consented to processing, such as for marketing communications.</>,
                <><strong>Legal Obligation:</strong> To comply with UK employment law, tax requirements, and regulatory obligations.</>,
              ]} />
            </SectionCard>

            <SectionCard id="how-we-use" icon={Eye} title="4. How We Use Your Information">
              <p className="mb-3">We use the information we collect for the following purposes:</p>
              <BulletList items={[
                'Processing and managing job applications',
                'Matching candidates with suitable positions',
                'Conducting background checks and DBS clearance verification',
                'Communicating with you about job opportunities and application status',
                'Providing customer support through our live chat and contact forms',
                'Improving our website functionality and user experience',
                'Complying with legal and regulatory obligations',
                'Preventing fraud and ensuring website security',
                'Sending marketing communications (with your consent)',
              ]} />
            </SectionCard>

            <SectionCard id="data-sharing" icon={Users} title="5. Data Sharing and Disclosure">
              <p className="mb-3">We may share your personal data with:</p>
              <BulletList items={[
                <><strong>Employers:</strong> We share candidate information with prospective employers for job matching and recruitment purposes.</>,
                <><strong>Service Providers:</strong> Third-party providers who assist with background checks, DBS verification, and data storage.</>,
                <><strong>Legal Authorities:</strong> When required by law or to protect our legal rights.</>,
                <><strong>Other Recruitment Partners:</strong> With your consent, we may share your profile with affiliated recruitment agencies.</>,
              ]} />
              <div className="mt-4 bg-green-50 border border-green-200 rounded-sm p-4">
                <p className="text-sm text-green-800 font-medium">We do not sell your personal data to third parties for marketing purposes. All data sharing is conducted in compliance with UK GDPR requirements.</p>
              </div>
            </SectionCard>

            <SectionCard id="data-retention" icon={Database} title="6. Data Retention">
              <p className="mb-3">We retain your personal data for as long as necessary to fulfil the purposes outlined in this Privacy Policy:</p>
              <BulletList items={[
                <><strong>Job Applicants:</strong> CV and application data retained for 12 months unless you request deletion sooner.</>,
                <><strong>Placed Candidates:</strong> Employment records retained for 7 years for tax and legal compliance.</>,
                <><strong>Contact Form Submissions:</strong> Retained for 2 years for customer service purposes.</>,
                <><strong>Chat Records:</strong> Retained for 6 months for service improvement and dispute resolution.</>,
              ]} />
              <p className="mt-3">You may request deletion of your data at any time, subject to legal retention obligations.</p>
            </SectionCard>

            <SectionCard id="your-rights" icon={Lock} title="7. Your Rights">
              <p className="mb-3">Under UK GDPR, you have the following rights:</p>
              <BulletList items={[
                <><strong>Right of Access:</strong> Request a copy of your personal data we hold.</>,
                <><strong>Right to Rectification:</strong> Request correction of inaccurate data.</>,
                <><strong>Right to Erasure:</strong> Request deletion of your data (subject to legal obligations).</>,
                <><strong>Right to Restrict Processing:</strong> Request limitation of how we use your data.</>,
                <><strong>Right to Data Portability:</strong> Request your data in a portable format.</>,
                <><strong>Right to Object:</strong> Object to processing of your data for specific purposes.</>,
                <><strong>Right to Withdraw Consent:</strong> Withdraw consent for marketing communications at any time.</>,
              ]} />
              <div className="mt-4 bg-[#F8F9FB] border border-gray-100 rounded-sm p-4">
                <p className="text-sm text-gray-700">To exercise any of these rights, contact us at <a href="mailto:info@chelmark.co.uk" className="text-[#C1121F] hover:underline">info@chelmark.co.uk</a> or call <a href="tel:01212690130" className="text-[#C1121F] hover:underline">0121 269 0130</a>.</p>
              </div>
            </SectionCard>

            <SectionCard id="data-security" icon={Shield} title="8. Data Security">
              <p className="mb-3">We implement appropriate technical and organisational measures to protect your personal data:</p>
              <BulletList items={[
                'SSL encryption for data transmission',
                'Secure password protection and authentication',
                'Regular security audits and vulnerability assessments',
                'Limited access to personal data (staff need-to-know basis)',
                'Data processing agreements with all service providers',
              ]} />
              <div className="mt-4 bg-amber-50 border border-amber-200 rounded-sm p-4">
                <p className="text-sm text-amber-800">While we strive to protect your data, no method of transmission over the Internet is 100% secure. We cannot guarantee absolute security.</p>
              </div>
            </SectionCard>

            <SectionCard id="international-transfers" icon={Globe} title="9. International Data Transfers">
              <p>Your data is primarily processed and stored within the United Kingdom. If we transfer data internationally, we ensure appropriate safeguards are in place in compliance with UK GDPR.</p>
            </SectionCard>

            <SectionCard id="childrens-privacy" icon={AlertCircle} title="10. Children's Privacy">
              <p>Our services are not directed to individuals under 18 years of age. We do not knowingly collect personal data from children. If we become aware that a child has provided us with personal data, we will delete such information promptly.</p>
            </SectionCard>

            <SectionCard id="changes" icon={FileText} title="11. Changes to This Privacy Policy">
              <p>We may update this Privacy Policy from time to time to reflect changes in our practices or legal requirements. We will notify you of significant changes by posting the updated policy on our website with a revised "Last Updated" date.</p>
            </SectionCard>

            <SectionCard id="contact" icon={Mail} title="12. Contact Us">
              <p className="mb-4">If you have questions about this Privacy Policy or wish to exercise your data rights, please contact us:</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-[#F8F9FB] border border-gray-100 rounded-sm p-5 space-y-3">
                  <p className="font-bold text-[#0A1F44]">Chelmark Staffing Ltd</p>
                  <div className="flex items-start gap-2 text-sm text-gray-600">
                    <MapPin size={14} className="text-[#C1121F] mt-0.5 flex-shrink-0" />
                    <span>Suite 20, Neals Corner<br />2 Bath Road<br />Hounslow, TW3 3HJ</span>
                  </div>
                </div>
                <div className="bg-[#F8F9FB] border border-gray-100 rounded-sm p-5 space-y-3">
                  <p className="font-bold text-[#0A1F44]">Get in Touch</p>
                  <a href="tel:01212690130" className="flex items-center gap-2 text-sm text-[#C1121F] hover:underline">
                    <Phone size={14} />
                    0121 269 0130
                  </a>
                  <a href="mailto:info@chelmark.co.uk" className="flex items-center gap-2 text-sm text-[#C1121F] hover:underline">
                    <Mail size={14} />
                    info@chelmark.co.uk
                  </a>
                </div>
              </div>
            </SectionCard>

            <SectionCard id="dpo" icon={Shield} title="13. Data Protection Officer">
              <p className="mb-4">If you have concerns about our data processing practices, you may also contact the Information Commissioner's Office (ICO):</p>
              <div className="bg-[#F8F9FB] border border-gray-100 rounded-sm p-5 space-y-2">
                <p className="font-bold text-[#0A1F44]">Information Commissioner's Office</p>
                <p className="text-sm text-gray-600">Wycliffe House, Water Lane, Wilmslow, Cheshire SK9 5AF</p>
                <a href="https://www.ico.org.uk" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-[#C1121F] hover:underline">
                  <Globe size={14} />
                  www.ico.org.uk
                </a>
                <a href="tel:03031231113" className="flex items-center gap-2 text-sm text-[#C1121F] hover:underline">
                  <Phone size={14} />
                  0303 123 1113
                </a>
              </div>
            </SectionCard>

            {/* Related Legal Pages */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
              <a href="/terms" className="group bg-white border border-gray-100 rounded-sm p-5 shadow-sm hover:shadow-md transition-shadow flex items-center justify-between">
                <div>
                  <p className="font-semibold text-[#0A1F44] group-hover:text-[#C1121F] transition-colors">Terms of Business</p>
                  <p className="text-xs text-gray-500 mt-1">Our full terms and conditions</p>
                </div>
                <ChevronRight size={18} className="text-gray-400 group-hover:text-[#C1121F] transition-colors" />
              </a>
              <a href="/cookie-policy" className="group bg-white border border-gray-100 rounded-sm p-5 shadow-sm hover:shadow-md transition-shadow flex items-center justify-between">
                <div>
                  <p className="font-semibold text-[#0A1F44] group-hover:text-[#C1121F] transition-colors">Cookie Policy</p>
                  <p className="text-xs text-gray-500 mt-1">How we use cookies on this site</p>
                </div>
                <ChevronRight size={18} className="text-gray-400 group-hover:text-[#C1121F] transition-colors" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
