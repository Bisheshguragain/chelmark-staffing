/**
 * Terms of Business Page - Chelmark Staffing
 * Design: Premium Corporate — branded hero, sticky ToC sidebar, back button, styled sections
 */
import { useLocation } from 'wouter';
import { ArrowLeft, FileText, Phone, Mail, MapPin, ChevronRight, Shield, Users, Building2, Scale, AlertCircle, Lock } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SEOHead from '@/components/SEOHead';

const sections = [
  { id: 'introduction', label: '1. Introduction' },
  { id: 'services', label: '2. Services Provided' },
  { id: 'candidate-terms', label: '3. Candidate Terms' },
  { id: 'employer-terms', label: '4. Employer Terms' },
  { id: 'background-checks', label: '5. Background Checks' },
  { id: 'confidentiality', label: '6. Confidentiality' },
  { id: 'liability', label: '7. Limitation of Liability' },
  { id: 'termination', label: '8. Termination' },
  { id: 'intellectual-property', label: '9. Intellectual Property' },
  { id: 'website-use', label: '10. Website Use' },
  { id: 'disputes', label: '11. Dispute Resolution' },
  { id: 'complaints', label: '12. Complaints Procedure' },
  { id: 'regulatory', label: '13. Regulatory Compliance' },
  { id: 'changes', label: '14. Changes to Terms' },
  { id: 'contact', label: '15. Contact Information' },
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

function BulletList({ items }: { items: string[] }) {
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

export default function TermsOfBusiness() {
  const [, navigate] = useLocation();

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-[#F2F3F5]">
      <SEOHead
        title="Terms of Business | Chelmark Staffing"
        description="Read Chelmark Staffing's Terms of Business governing our recruitment services for candidates, employers, and website users across the UK."
        canonical="/terms"
        keywords="Chelmark Staffing terms of business, recruitment agency terms, staffing agency terms UK"
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Terms of Business', url: '/terms' },
        ]}
      />
      <Header />

      {/* Hero Banner */}
      <section className="pt-32 pb-12 bg-gradient-to-br from-[#0A1F44] to-[#1A1A1A] text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#C1121F] opacity-5 rounded-full -mr-48 -mt-48" />
        <div className="container relative z-10">
          {/* Back Button */}
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors mb-6 group"
          >
            <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
            <span className="text-sm font-medium">Back to Home</span>
          </button>

          <div className="flex items-start gap-4">
            <div className="p-3 bg-[#C1121F] rounded-sm flex-shrink-0">
              <FileText size={28} className="text-white" />
            </div>
            <div>
              <div className="inline-block px-3 py-1 bg-white/10 rounded-sm text-xs font-semibold mb-3 text-gray-300">
                Legal Document
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-3">Terms of Business</h1>
              <p className="text-gray-300 text-lg max-w-2xl">
                These terms govern the relationship between Chelmark Staffing and candidates, employers, and website users.
              </p>
              <p className="text-gray-400 text-sm mt-3">Last updated: November 2025 &nbsp;·&nbsp; Governed by English Law</p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="container py-12">
        <div className="flex gap-8 items-start">

          {/* Sticky Table of Contents — desktop only */}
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

            {/* Quick contact card */}
            <div className="mt-4 bg-[#0A1F44] text-white rounded-sm p-4 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-gray-300">Questions?</p>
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
                These Terms of Business ("Terms") govern the relationship between Chelmark Staffing ("Agency," "we," "us," "our") and candidates, employers, and users of our website ("you," "your"). By using our services, website, or applying for positions through Chelmark Staffing, you agree to be bound by these Terms.
              </p>
              <p>
                If you do not agree with these Terms, please do not use our services. We reserve the right to modify these Terms at any time, with changes effective upon posting to our website.
              </p>
            </SectionCard>

            <SectionCard id="services" icon={Building2} title="2. Services Provided">
              <SubSection title="2.1 For Candidates">
                <p className="mb-3">Chelmark Staffing provides recruitment and staffing services to help candidates find employment opportunities in the following sectors: Care, Education, Facilities Management, Security, Hospitality, and Technology. Our services include:</p>
                <BulletList items={[
                  'Job matching and placement services',
                  'Career guidance and support',
                  'Background check coordination',
                  'Ongoing support during employment',
                ]} />
              </SubSection>
              <SubSection title="2.2 For Employers">
                <p className="mb-3">We provide staffing solutions including:</p>
                <BulletList items={[
                  'Candidate sourcing and screening',
                  'Temporary and permanent placements',
                  'Compliance and vetting services',
                  'Payroll and administrative support',
                ]} />
              </SubSection>
            </SectionCard>

            <SectionCard id="candidate-terms" icon={Users} title="3. Candidate Terms">
              <SubSection title="3.1 Application and Registration">
                <p className="mb-3">By submitting a job application or registering with Chelmark Staffing, you confirm that:</p>
                <BulletList items={[
                  'All information provided is accurate and truthful',
                  'You are legally entitled to work in the United Kingdom',
                  'You have the right to work in the sectors for which you are applying',
                  'You consent to background checks and reference verification',
                ]} />
              </SubSection>
              <SubSection title="3.2 Eligibility and Compliance">
                <p className="mb-3">You must comply with all applicable laws and regulations, including:</p>
                <BulletList items={[
                  'Providing valid proof of identity and right to work',
                  'Obtaining necessary certifications and qualifications for your sector',
                  'Undergoing DBS checks where required (Care, Security, Education sectors)',
                  'Maintaining professional standards and conduct',
                ]} />
              </SubSection>
              <SubSection title="3.3 Placement Terms">
                <p className="mb-3">Upon placement with an employer:</p>
                <BulletList items={[
                  'You will be employed directly by the employer or through our managed service',
                  'You must comply with the employer\'s policies and procedures',
                  'You are responsible for your conduct and performance',
                  'Payment terms are determined by your employment agreement',
                ]} />
              </SubSection>
              <SubSection title="3.4 Fees and Charges">
                <p>Our services are typically free for candidates. However, some premium services may incur fees, which will be clearly communicated before you incur any charges.</p>
              </SubSection>
            </SectionCard>

            <SectionCard id="employer-terms" icon={Building2} title="4. Employer Terms">
              <SubSection title="4.1 Engagement of Services">
                <p className="mb-3">By engaging Chelmark Staffing for recruitment services, you agree to:</p>
                <BulletList items={[
                  'Provide accurate job specifications and requirements',
                  'Comply with all employment law and anti-discrimination regulations',
                  'Provide safe working conditions and comply with health and safety regulations',
                  'Pay invoices within agreed payment terms (typically 30 days)',
                ]} />
              </SubSection>
              <SubSection title="4.2 Placement Guarantee">
                <p>We endeavour to provide suitable candidates for your requirements. However, we do not guarantee placement or suitability of candidates. You remain responsible for final hiring decisions and candidate assessment.</p>
              </SubSection>
              <SubSection title="4.3 Fees and Charges">
                <p className="mb-3">Recruitment fees are charged based on:</p>
                <BulletList items={[
                  'Placement fees: Typically 15–25% of first-year salary for permanent placements',
                  'Temporary staffing: Hourly rates plus agency margin as agreed',
                  'Managed services: Monthly fees based on service level agreements',
                ]} />
                <p className="mt-3">All fees are exclusive of VAT and will be detailed in your service agreement.</p>
              </SubSection>
              <SubSection title="4.4 Replacement Guarantee">
                <p>If a placed candidate leaves employment within 3 months of placement (for permanent roles), we will provide a replacement candidate free of charge. This guarantee does not apply if the candidate is dismissed for misconduct or if the employer terminates the placement.</p>
              </SubSection>
            </SectionCard>

            <SectionCard id="background-checks" icon={Shield} title="5. Background Checks and Compliance">
              <SubSection title="5.1 DBS Checks">
                <p className="mb-3">For roles in Care, Education, and Security sectors, we conduct Disclosure and Barring Service (DBS) checks in accordance with the DBS Code of Practice. Candidates must:</p>
                <BulletList items={[
                  'Provide accurate information for DBS verification',
                  'Declare any criminal convictions or pending charges',
                  'Understand that DBS clearance is a condition of employment',
                ]} />
              </SubSection>
              <SubSection title="5.2 Right to Work Checks">
                <p>We conduct statutory right to work checks for all candidates in compliance with UK immigration law. You must provide valid proof of identity and right to work.</p>
              </SubSection>
              <SubSection title="5.3 References">
                <p>We conduct reference checks with previous employers. You authorise us to contact your referees and understand that false references may result in termination of placement.</p>
              </SubSection>
            </SectionCard>

            <SectionCard id="confidentiality" icon={Lock} title="6. Confidentiality">
              <p className="mb-3">Both parties agree to maintain confidentiality regarding:</p>
              <BulletList items={[
                'Candidate information and personal data',
                'Employer business information and job specifications',
                'Salary and compensation details',
                'Any proprietary or sensitive information shared during engagement',
              ]} />
              <p className="mt-3">This obligation survives termination of our business relationship.</p>
            </SectionCard>

            <SectionCard id="liability" icon={AlertCircle} title="7. Limitation of Liability">
              <p className="mb-3">To the maximum extent permitted by law:</p>
              <BulletList items={[
                'We are not liable for indirect, incidental, or consequential damages',
                'Our total liability is limited to the fees paid in the preceding 12 months',
                'We are not liable for candidate performance, conduct, or suitability',
                'We are not liable for employer hiring decisions or employment disputes',
              ]} />
            </SectionCard>

            <SectionCard id="termination" icon={FileText} title="8. Termination">
              <SubSection title="8.1 By Candidates">
                <p>Candidates may terminate their relationship with us at any time by providing written notice. This does not affect existing placements.</p>
              </SubSection>
              <SubSection title="8.2 By Employers">
                <p>Employers may terminate service agreements with 30 days' written notice, except in cases of breach, which may result in immediate termination.</p>
              </SubSection>
              <SubSection title="8.3 By Chelmark Staffing">
                <p className="mb-3">We reserve the right to terminate services if:</p>
                <BulletList items={[
                  'Information provided is false or misleading',
                  'Terms of Business are breached',
                  'Fees remain unpaid beyond 60 days',
                  'Conduct is unprofessional or inappropriate',
                ]} />
              </SubSection>
            </SectionCard>

            <SectionCard id="intellectual-property" icon={Shield} title="9. Intellectual Property">
              <p>All content on our website, including text, graphics, logos, and images, is the property of Chelmark Staffing or licensed to us. You may not reproduce, distribute, or transmit this content without our written permission.</p>
            </SectionCard>

            <SectionCard id="website-use" icon={Building2} title="10. Website Use">
              <SubSection title="10.1 Acceptable Use">
                <p className="mb-3">You agree not to:</p>
                <BulletList items={[
                  'Engage in illegal or fraudulent activity',
                  'Harass, threaten, or abuse other users',
                  'Attempt to gain unauthorised access to our systems',
                  'Transmit viruses or malicious code',
                  'Scrape or extract data from our website',
                ]} />
              </SubSection>
              <SubSection title="10.2 Disclaimer">
                <p>Our website is provided "as is" without warranties of any kind. We do not guarantee uninterrupted access or error-free operation. We are not liable for website downtime or data loss.</p>
              </SubSection>
            </SectionCard>

            <SectionCard id="disputes" icon={Scale} title="11. Dispute Resolution">
              <p>Any disputes arising from these Terms shall be governed by English law and subject to the exclusive jurisdiction of the courts of England and Wales. We encourage parties to attempt resolution through good faith negotiation before pursuing legal action.</p>
            </SectionCard>

            <SectionCard id="complaints" icon={Mail} title="12. Complaints Procedure">
              <p className="mb-4">If you have a complaint about our services, please contact us. We will acknowledge complaints within 5 business days and aim to resolve them within 30 days.</p>
              <div className="bg-[#F8F9FB] border border-gray-100 rounded-sm p-5 space-y-3">
                <p className="font-bold text-[#0A1F44]">Chelmark Staffing</p>
                <div className="flex items-start gap-2 text-sm text-gray-600">
                  <MapPin size={14} className="text-[#C1121F] mt-0.5 flex-shrink-0" />
                  <span>Suite 20, Neals Corner, 2 Bath Road, Hounslow, TW3 3HJ</span>
                </div>
                <a href="mailto:info@chelmark.co.uk" className="flex items-center gap-2 text-sm text-[#C1121F] hover:underline">
                  <Mail size={14} />
                  info@chelmark.co.uk
                </a>
                <a href="tel:01212690130" className="flex items-center gap-2 text-sm text-[#C1121F] hover:underline">
                  <Phone size={14} />
                  0121 269 0130
                </a>
              </div>
            </SectionCard>

            <SectionCard id="regulatory" icon={Shield} title="13. Regulatory Compliance">
              <p className="mb-3">Chelmark Staffing operates in compliance with:</p>
              <BulletList items={[
                'Employment Agencies Act 1973',
                'Conduct of Employment Agencies and Employment Businesses Regulations 2003',
                'Equality Act 2010 (anti-discrimination)',
                'National Minimum Wage Act 1998',
                'Working Time Regulations 1998',
                'Data Protection Act 2018 and UK GDPR',
              ]} />
            </SectionCard>

            <SectionCard id="changes" icon={FileText} title="14. Changes to Terms">
              <p>We reserve the right to modify these Terms at any time. Changes will be effective upon posting to our website. Your continued use of our services constitutes acceptance of updated Terms.</p>
            </SectionCard>

            <SectionCard id="contact" icon={Mail} title="15. Contact Information">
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

            {/* Related Legal Pages */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
              <a href="/privacy" className="group bg-white border border-gray-100 rounded-sm p-5 shadow-sm hover:shadow-md transition-shadow flex items-center justify-between">
                <div>
                  <p className="font-semibold text-[#0A1F44] group-hover:text-[#C1121F] transition-colors">Privacy Policy</p>
                  <p className="text-xs text-gray-500 mt-1">How we handle your personal data</p>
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
