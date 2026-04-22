/**
 * Terms of Business Page - Chelmark Staffing
 * Design: Corporate Minimalism with Strategic Boldness
 * Standard terms of business for UK recruitment agency
 */
import SEOHead from '@/components/SEOHead';

export default function TermsOfBusiness() {
  return (
    <div className="min-h-screen bg-white pt-40 pb-16">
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
      <div className="container max-w-4xl">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-[#0A1F44] mb-4">Terms of Business</h1>
          <p className="text-gray-600">Last updated: November 2025</p>
        </div>

        <div className="prose prose-lg max-w-none text-gray-700 space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-[#0A1F44] mb-4">1. Introduction</h2>
            <p>
              These Terms of Business ("Terms") govern the relationship between Chelmark Staffing ("Agency," "we," "us," "our") and candidates, employers, and users of our website ("you," "your"). By using our services, website, or applying for positions through Chelmark Staffing, you agree to be bound by these Terms.
            </p>
            <p>
              If you do not agree with these Terms, please do not use our services. We reserve the right to modify these Terms at any time, with changes effective upon posting to our website.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0A1F44] mb-4">2. Services Provided</h2>
            <h3 className="text-xl font-semibold text-[#0A1F44] mt-4 mb-2">2.1 For Candidates</h3>
            <p>
              Chelmark Staffing provides recruitment and staffing services to help candidates find employment opportunities in the following sectors: Care, Education, Facilities Management, Security, and Hospitality. Our services include:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Job matching and placement services</li>
              <li>Career guidance and support</li>
              <li>Background check coordination</li>
              <li>Ongoing support during employment</li>
            </ul>

            <h3 className="text-xl font-semibold text-[#0A1F44] mt-4 mb-2">2.2 For Employers</h3>
            <p>
              We provide staffing solutions including:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Candidate sourcing and screening</li>
              <li>Temporary and permanent placements</li>
              <li>Compliance and vetting services</li>
              <li>Payroll and administrative support</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0A1F44] mb-4">3. Candidate Terms</h2>
            <h3 className="text-xl font-semibold text-[#0A1F44] mt-4 mb-2">3.1 Application and Registration</h3>
            <p>
              By submitting a job application or registering with Chelmark Staffing, you confirm that:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>All information provided is accurate and truthful</li>
              <li>You are legally entitled to work in the United Kingdom</li>
              <li>You have the right to work in the sectors for which you are applying</li>
              <li>You consent to background checks and reference verification</li>
            </ul>

            <h3 className="text-xl font-semibold text-[#0A1F44] mt-4 mb-2">3.2 Eligibility and Compliance</h3>
            <p>
              You must comply with all applicable laws and regulations, including:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Providing valid proof of identity and right to work</li>
              <li>Obtaining necessary certifications and qualifications for your sector</li>
              <li>Undergoing DBS checks where required (Care, Security, Education sectors)</li>
              <li>Maintaining professional standards and conduct</li>
            </ul>

            <h3 className="text-xl font-semibold text-[#0A1F44] mt-4 mb-2">3.3 Placement Terms</h3>
            <p>
              Upon placement with an employer:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>You will be employed directly by the employer or through our managed service</li>
              <li>You must comply with the employer's policies and procedures</li>
              <li>You are responsible for your conduct and performance</li>
              <li>Payment terms are determined by your employment agreement</li>
            </ul>

            <h3 className="text-xl font-semibold text-[#0A1F44] mt-4 mb-2">3.4 Fees and Charges</h3>
            <p>
              Our services are typically free for candidates. However, some premium services may incur fees, which will be clearly communicated before you incur any charges.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0A1F44] mb-4">4. Employer Terms</h2>
            <h3 className="text-xl font-semibold text-[#0A1F44] mt-4 mb-2">4.1 Engagement of Services</h3>
            <p>
              By engaging Chelmark Staffing for recruitment services, you agree to:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Provide accurate job specifications and requirements</li>
              <li>Comply with all employment law and anti-discrimination regulations</li>
              <li>Provide safe working conditions and comply with health and safety regulations</li>
              <li>Pay invoices within agreed payment terms (typically 30 days)</li>
            </ul>

            <h3 className="text-xl font-semibold text-[#0A1F44] mt-4 mb-2">4.2 Placement Guarantee</h3>
            <p>
              We endeavor to provide suitable candidates for your requirements. However, we do not guarantee placement or suitability of candidates. You remain responsible for final hiring decisions and candidate assessment.
            </p>

            <h3 className="text-xl font-semibold text-[#0A1F44] mt-4 mb-2">4.3 Fees and Charges</h3>
            <p>
              Recruitment fees are charged based on:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Placement fees: Typically 15-25% of first-year salary for permanent placements</li>
              <li>Temporary staffing: Hourly rates plus agency margin as agreed</li>
              <li>Managed services: Monthly fees based on service level agreements</li>
            </ul>
            <p className="mt-4">
              All fees are exclusive of VAT and will be detailed in your service agreement.
            </p>

            <h3 className="text-xl font-semibold text-[#0A1F44] mt-4 mb-2">4.4 Replacement Guarantee</h3>
            <p>
              If a placed candidate leaves employment within 3 months of placement (for permanent roles), we will provide a replacement candidate free of charge. This guarantee does not apply if the candidate is dismissed for misconduct or if the employer terminates the placement.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0A1F44] mb-4">5. Background Checks and Compliance</h2>
            <h3 className="text-xl font-semibold text-[#0A1F44] mt-4 mb-2">5.1 DBS Checks</h3>
            <p>
              For roles in Care, Education, and Security sectors, we conduct Disclosure and Barring Service (DBS) checks in accordance with the DBS Code of Practice. Candidates must:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Provide accurate information for DBS verification</li>
              <li>Declare any criminal convictions or pending charges</li>
              <li>Understand that DBS clearance is a condition of employment</li>
            </ul>

            <h3 className="text-xl font-semibold text-[#0A1F44] mt-4 mb-2">5.2 Right to Work Checks</h3>
            <p>
              We conduct statutory right to work checks for all candidates in compliance with UK immigration law. You must provide valid proof of identity and right to work.
            </p>

            <h3 className="text-xl font-semibold text-[#0A1F44] mt-4 mb-2">5.3 References</h3>
            <p>
              We conduct reference checks with previous employers. You authorize us to contact your referees and understand that false references may result in termination of placement.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0A1F44] mb-4">6. Confidentiality</h2>
            <p>
              Both parties agree to maintain confidentiality regarding:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Candidate information and personal data</li>
              <li>Employer business information and job specifications</li>
              <li>Salary and compensation details</li>
              <li>Any proprietary or sensitive information shared during engagement</li>
            </ul>
            <p className="mt-4">
              This obligation survives termination of our business relationship.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0A1F44] mb-4">7. Limitation of Liability</h2>
            <p>
              To the maximum extent permitted by law:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>We are not liable for indirect, incidental, or consequential damages</li>
              <li>Our total liability is limited to the fees paid in the preceding 12 months</li>
              <li>We are not liable for candidate performance, conduct, or suitability</li>
              <li>We are not liable for employer hiring decisions or employment disputes</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0A1F44] mb-4">8. Termination</h2>
            <h3 className="text-xl font-semibold text-[#0A1F44] mt-4 mb-2">8.1 By Candidates</h3>
            <p>
              Candidates may terminate their relationship with us at any time by providing written notice. This does not affect existing placements.
            </p>

            <h3 className="text-xl font-semibold text-[#0A1F44] mt-4 mb-2">8.2 By Employers</h3>
            <p>
              Employers may terminate service agreements with 30 days' written notice, except in cases of breach, which may result in immediate termination.
            </p>

            <h3 className="text-xl font-semibold text-[#0A1F44] mt-4 mb-2">8.3 By Chelmark Staffing</h3>
            <p>
              We reserve the right to terminate services if:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Information provided is false or misleading</li>
              <li>Terms of Business are breached</li>
              <li>Fees remain unpaid beyond 60 days</li>
              <li>Conduct is unprofessional or inappropriate</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0A1F44] mb-4">9. Intellectual Property</h2>
            <p>
              All content on our website, including text, graphics, logos, and images, is the property of Chelmark Staffing or licensed to us. You may not reproduce, distribute, or transmit this content without our written permission.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0A1F44] mb-4">10. Website Use</h2>
            <h3 className="text-xl font-semibold text-[#0A1F44] mt-4 mb-2">10.1 Acceptable Use</h3>
            <p>
              You agree not to:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Engage in illegal or fraudulent activity</li>
              <li>Harass, threaten, or abuse other users</li>
              <li>Attempt to gain unauthorized access to our systems</li>
              <li>Transmit viruses or malicious code</li>
              <li>Scrape or extract data from our website</li>
            </ul>

            <h3 className="text-xl font-semibold text-[#0A1F44] mt-4 mb-2">10.2 Disclaimer</h3>
            <p>
              Our website is provided "as is" without warranties of any kind. We do not guarantee uninterrupted access or error-free operation. We are not liable for website downtime or data loss.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0A1F44] mb-4">11. Dispute Resolution</h2>
            <p>
              Any disputes arising from these Terms shall be governed by English law and subject to the exclusive jurisdiction of the courts of England and Wales. We encourage parties to attempt resolution through good faith negotiation before pursuing legal action.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0A1F44] mb-4">12. Complaints Procedure</h2>
            <p>
              If you have a complaint about our services, please contact us:
            </p>
            <div className="bg-gray-50 p-6 rounded-lg mt-4">
              <p className="font-semibold">Chelmark Staffing</p>
              <p>Suite 20, Neals Corner</p>
              <p>2 Bath Road</p>
              <p>Hounslow, TW3 3HJ</p>
              <p className="mt-4">
                <strong>Email:</strong> <a href="mailto:info@chelmark.co.uk" className="text-[#C1121F] hover:underline">info@chelmark.co.uk</a>
              </p>
              <p>
                <strong>Phone:</strong> <a href="tel:01212690130" className="text-[#C1121F] hover:underline">0121 269 0130</a>
              </p>
            </div>
            <p className="mt-4">
              We will acknowledge complaints within 5 business days and aim to resolve them within 30 days.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0A1F44] mb-4">13. Regulatory Compliance</h2>
            <p>
              Chelmark Staffing operates in compliance with:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Employment Agencies Act 1973</li>
              <li>Conduct of Employment Agencies and Employment Businesses Regulations 2003</li>
              <li>Equality Act 2010 (anti-discrimination)</li>
              <li>National Minimum Wage Act 1998</li>
              <li>Working Time Regulations 1998</li>
              <li>Data Protection Act 2018 and UK GDPR</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0A1F44] mb-4">14. Changes to Terms</h2>
            <p>
              We reserve the right to modify these Terms at any time. Changes will be effective upon posting to our website. Your continued use of our services constitutes acceptance of updated Terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0A1F44] mb-4">15. Contact Information</h2>
            <div className="bg-gray-50 p-6 rounded-lg">
              <p className="font-semibold">Chelmark Staffing</p>
              <p>Suite 20, Neals Corner</p>
              <p>2 Bath Road</p>
              <p>Hounslow, TW3 3HJ</p>
              <p className="mt-4">
                <strong>Email:</strong> <a href="mailto:info@chelmark.co.uk" className="text-[#C1121F] hover:underline">info@chelmark.co.uk</a>
              </p>
              <p>
                <strong>Phone:</strong> <a href="tel:01212690130" className="text-[#C1121F] hover:underline">0121 269 0130</a>
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
