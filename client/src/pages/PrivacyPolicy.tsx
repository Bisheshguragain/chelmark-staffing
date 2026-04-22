/**
 * Privacy Policy Page - Chelmark Staffing
 * Design: Corporate Minimalism with Strategic Boldness
 * ICO-compliant privacy policy for UK recruitment agency
 */
import SEOHead from '@/components/SEOHead';

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-white pt-40 pb-16">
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
      <div className="container max-w-4xl">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-[#0A1F44] mb-4">Privacy Policy</h1>
          <p className="text-gray-600">Last updated: November 2025</p>
        </div>

        <div className="prose prose-lg max-w-none text-gray-700 space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-[#0A1F44] mb-4">1. Introduction</h2>
            <p>
              Chelmark Staffing ("we," "us," "our," or "Company") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website www.chelmark.co.uk and use our recruitment services.
            </p>
            <p>
              We comply with the UK General Data Protection Regulation (UK GDPR) and the Data Protection Act 2018. Please read this Privacy Policy carefully. If you do not agree with our policies and practices, please do not use our services.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0A1F44] mb-4">2. Information We Collect</h2>
            <p>We collect information in the following ways:</p>
            <h3 className="text-xl font-semibold text-[#0A1F44] mt-4 mb-2">2.1 Information You Provide Directly</h3>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Job Application Data:</strong> When you apply for a position, we collect your name, email address, phone number, CV/resume, work experience, qualifications, and any additional information you provide in your application.</li>
              <li><strong>Contact Form Data:</strong> When you contact us through our website, we collect your name, email, phone number, and message content.</li>
              <li><strong>Chat Widget Data:</strong> Conversations in our live chat widget are recorded to improve our service and respond to your inquiries.</li>
              <li><strong>Account Information:</strong> If you create an account, we collect login credentials and profile information.</li>
            </ul>

            <h3 className="text-xl font-semibold text-[#0A1F44] mt-4 mb-2">2.2 Information Collected Automatically</h3>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Usage Data:</strong> We collect information about how you interact with our website, including pages visited, time spent, links clicked, and referral sources.</li>
              <li><strong>Device Information:</strong> We collect information about your device, including IP address, browser type, operating system, and device identifiers.</li>
              <li><strong>Cookies:</strong> We use cookies and similar tracking technologies to enhance your experience. See our Cookie Policy for details.</li>
            </ul>

            <h3 className="text-xl font-semibold text-[#0A1F44] mt-4 mb-2">2.3 Special Categories of Data</h3>
            <p>
              For certain roles (particularly in Care and Security sectors), we may process special categories of personal data including criminal conviction records and health information, with your explicit consent and in accordance with UK GDPR Article 9.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0A1F44] mb-4">3. Legal Basis for Processing</h2>
            <p>We process your personal data based on the following legal grounds:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Contractual Necessity:</strong> Processing necessary to perform recruitment services and employment contracts.</li>
              <li><strong>Legitimate Interests:</strong> To improve our services, prevent fraud, and maintain website security.</li>
              <li><strong>Consent:</strong> Where you have explicitly consented to processing, such as for marketing communications.</li>
              <li><strong>Legal Obligation:</strong> To comply with UK employment law, tax requirements, and regulatory obligations.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0A1F44] mb-4">4. How We Use Your Information</h2>
            <p>We use the information we collect for the following purposes:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Processing and managing job applications</li>
              <li>Matching candidates with suitable positions</li>
              <li>Conducting background checks and DBS clearance verification</li>
              <li>Communicating with you about job opportunities and application status</li>
              <li>Providing customer support through our live chat and contact forms</li>
              <li>Improving our website functionality and user experience</li>
              <li>Complying with legal and regulatory obligations</li>
              <li>Preventing fraud and ensuring website security</li>
              <li>Sending marketing communications (with your consent)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0A1F44] mb-4">5. Data Sharing and Disclosure</h2>
            <p>We may share your personal data with:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Employers:</strong> We share candidate information with prospective employers for job matching and recruitment purposes.</li>
              <li><strong>Service Providers:</strong> Third-party providers who assist with background checks, DBS verification, and data storage.</li>
              <li><strong>Legal Authorities:</strong> When required by law or to protect our legal rights.</li>
              <li><strong>Other Recruitment Partners:</strong> With your consent, we may share your profile with affiliated recruitment agencies.</li>
            </ul>
            <p className="mt-4">
              We do not sell your personal data to third parties for marketing purposes. All data sharing is conducted in compliance with UK GDPR requirements.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0A1F44] mb-4">6. Data Retention</h2>
            <p>
              We retain your personal data for as long as necessary to fulfill the purposes outlined in this Privacy Policy. Specifically:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Job Applicants:</strong> CV and application data retained for 12 months unless you request deletion sooner.</li>
              <li><strong>Placed Candidates:</strong> Employment records retained for 7 years for tax and legal compliance.</li>
              <li><strong>Contact Form Submissions:</strong> Retained for 2 years for customer service purposes.</li>
              <li><strong>Chat Records:</strong> Retained for 6 months for service improvement and dispute resolution.</li>
            </ul>
            <p className="mt-4">
              You may request deletion of your data at any time, subject to legal retention obligations.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0A1F44] mb-4">7. Your Rights</h2>
            <p>Under UK GDPR, you have the following rights:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Right of Access:</strong> Request a copy of your personal data we hold.</li>
              <li><strong>Right to Rectification:</strong> Request correction of inaccurate data.</li>
              <li><strong>Right to Erasure:</strong> Request deletion of your data (subject to legal obligations).</li>
              <li><strong>Right to Restrict Processing:</strong> Request limitation of how we use your data.</li>
              <li><strong>Right to Data Portability:</strong> Request your data in a portable format.</li>
              <li><strong>Right to Object:</strong> Object to processing of your data for specific purposes.</li>
              <li><strong>Right to Withdraw Consent:</strong> Withdraw consent for marketing communications at any time.</li>
            </ul>
            <p className="mt-4">
              To exercise any of these rights, please contact us at info@chelmark.co.uk or call 0121 269 0130.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0A1F44] mb-4">8. Data Security</h2>
            <p>
              We implement appropriate technical and organizational measures to protect your personal data against unauthorized access, alteration, disclosure, or destruction. These include:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>SSL encryption for data transmission</li>
              <li>Secure password protection and authentication</li>
              <li>Regular security audits and vulnerability assessments</li>
              <li>Limited access to personal data (staff need-to-know basis)</li>
              <li>Data processing agreements with all service providers</li>
            </ul>
            <p className="mt-4">
              While we strive to protect your data, no method of transmission over the Internet is 100% secure. We cannot guarantee absolute security.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0A1F44] mb-4">9. International Data Transfers</h2>
            <p>
              Your data is primarily processed and stored within the United Kingdom. If we transfer data internationally, we ensure appropriate safeguards are in place in compliance with UK GDPR.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0A1F44] mb-4">10. Children's Privacy</h2>
            <p>
              Our services are not directed to individuals under 18 years of age. We do not knowingly collect personal data from children. If we become aware that a child has provided us with personal data, we will delete such information promptly.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0A1F44] mb-4">11. Changes to This Privacy Policy</h2>
            <p>
              We may update this Privacy Policy from time to time to reflect changes in our practices or legal requirements. We will notify you of significant changes by posting the updated policy on our website with a revised "Last Updated" date.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0A1F44] mb-4">12. Contact Us</h2>
            <p>
              If you have questions about this Privacy Policy or wish to exercise your data rights, please contact us:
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
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0A1F44] mb-4">13. Data Protection Officer</h2>
            <p>
              If you have concerns about our data processing practices, you may also contact the Information Commissioner's Office (ICO):
            </p>
            <div className="bg-gray-50 p-6 rounded-lg mt-4">
              <p className="font-semibold">Information Commissioner's Office</p>
              <p>Wycliffe House</p>
              <p>Water Lane</p>
              <p>Wilmslow, Cheshire SK9 5AF</p>
              <p className="mt-4">
                <strong>Website:</strong> <a href="https://www.ico.org.uk" target="_blank" rel="noopener noreferrer" className="text-[#C1121F] hover:underline">www.ico.org.uk</a>
              </p>
              <p>
                <strong>Phone:</strong> 0303 123 1113
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
