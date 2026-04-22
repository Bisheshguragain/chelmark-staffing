import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SEOHead from '@/components/SEOHead';
import { Cookie, Shield, Settings, Info } from 'lucide-react';

export default function CookiePolicy() {
  return (
    <div className="min-h-screen bg-white">
      <SEOHead
        title="Cookie Policy | Chelmark Staffing"
        description="Read Chelmark Staffing's Cookie Policy. Learn how we use cookies on our website, your choices, and how to manage your cookie preferences in compliance with UK GDPR and PECR."
        canonical="/cookie-policy"
        keywords="Chelmark Staffing cookie policy, cookies GDPR, manage cookies UK"
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Cookie Policy', url: '/cookie-policy' },
        ]}
      />
      <Header />

      <main className="pt-32 md:pt-40 pb-16 md:pb-24">
        <div className="container">
          {/* Header Section */}
          <div className="max-w-4xl mx-auto mb-12">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-[#C1121F] rounded-lg flex items-center justify-center">
                <Cookie className="text-white" size={32} />
              </div>
              <div>
                <h1 className="text-4xl md:text-5xl font-bold text-[#0A1F44]">
                  Cookie Policy
                </h1>
                <p className="text-gray-600 mt-2">Last updated: January 2026</p>
              </div>
            </div>
            <p className="text-lg text-gray-700 leading-relaxed">
              This Cookie Policy explains how Chelmark Staffing Ltd ("we", "us", or "our") uses cookies and similar technologies on our website{' '}
              <a href="https://www.chelmark.co.uk" className="text-[#C1121F] underline hover:text-[#0A1F44]">
                www.chelmark.co.uk
              </a>
              . By using our website, you consent to the use of cookies in accordance with this policy.
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-12">
            {/* What Are Cookies */}
            <section>
              <div className="flex items-center gap-3 mb-4">
                <Info className="text-[#C1121F]" size={24} />
                <h2 className="text-3xl font-bold text-[#0A1F44]">What Are Cookies?</h2>
              </div>
              <div className="prose prose-lg max-w-none">
                <p className="text-gray-700 leading-relaxed mb-4">
                  Cookies are small text files that are placed on your computer or mobile device when you visit a website. They are widely used to make websites work more efficiently and provide information to website owners.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Cookies allow websites to recognize your device and remember information about your visit, such as your preferred language and other settings. This can make your next visit easier and the site more useful to you.
                </p>
              </div>
            </section>

            {/* Types of Cookies We Use */}
            <section>
              <div className="flex items-center gap-3 mb-6">
                <Settings className="text-[#C1121F]" size={24} />
                <h2 className="text-3xl font-bold text-[#0A1F44]">Types of Cookies We Use</h2>
              </div>

              <div className="space-y-6">
                {/* Necessary Cookies */}
                <div className="border-l-4 border-[#C1121F] pl-6 py-4 bg-gray-50 rounded-r-lg">
                  <h3 className="text-xl font-bold text-[#0A1F44] mb-3">1. Necessary Cookies</h3>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    These cookies are essential for the website to function properly. They enable core functionality such as security, network management, and accessibility. You cannot opt out of these cookies.
                  </p>
                  <div className="bg-white p-4 rounded-lg">
                    <p className="font-semibold text-[#0A1F44] mb-2">Examples:</p>
                    <ul className="list-disc list-inside text-gray-700 space-y-1">
                      <li>Session cookies to remember your preferences during your visit</li>
                      <li>Security cookies to authenticate users and prevent fraudulent use</li>
                      <li>Cookie consent preferences</li>
                    </ul>
                  </div>
                </div>

                {/* Analytics Cookies */}
                <div className="border-l-4 border-[#0A1F44] pl-6 py-4 bg-gray-50 rounded-r-lg">
                  <h3 className="text-xl font-bold text-[#0A1F44] mb-3">2. Analytics Cookies</h3>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    These cookies help us understand how visitors interact with our website by collecting and reporting information anonymously. This helps us improve our website and provide a better user experience.
                  </p>
                  <div className="bg-white p-4 rounded-lg">
                    <p className="font-semibold text-[#0A1F44] mb-2">Examples:</p>
                    <ul className="list-disc list-inside text-gray-700 space-y-1">
                      <li>Google Analytics (tracks page views, session duration, bounce rate)</li>
                      <li>Visitor behavior tracking (which pages are most popular)</li>
                      <li>Traffic source analysis (how users found our website)</li>
                    </ul>
                  </div>
                </div>

                {/* Marketing Cookies */}
                <div className="border-l-4 border-gray-400 pl-6 py-4 bg-gray-50 rounded-r-lg">
                  <h3 className="text-xl font-bold text-[#0A1F44] mb-3">3. Marketing Cookies</h3>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    These cookies are used to track visitors across websites. The intention is to display ads that are relevant and engaging for individual users and thereby more valuable for publishers and third-party advertisers.
                  </p>
                  <div className="bg-white p-4 rounded-lg">
                    <p className="font-semibold text-[#0A1F44] mb-2">Examples:</p>
                    <ul className="list-disc list-inside text-gray-700 space-y-1">
                      <li>LinkedIn advertising and remarketing pixels</li>
                      <li>Social media sharing buttons (LinkedIn, Twitter)</li>
                      <li>Third-party advertising networks</li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            {/* How We Use Cookies */}
            <section>
              <h2 className="text-3xl font-bold text-[#0A1F44] mb-6">How We Use Cookies</h2>
              <div className="prose prose-lg max-w-none">
                <p className="text-gray-700 leading-relaxed mb-4">
                  We use cookies for the following purposes:
                </p>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start gap-3">
                    <span className="text-[#C1121F] font-bold">•</span>
                    <span><strong>To provide essential website functionality:</strong> Ensuring the website works correctly and securely</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#C1121F] font-bold">•</span>
                    <span><strong>To analyze website performance:</strong> Understanding how visitors use our site to improve user experience</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#C1121F] font-bold">•</span>
                    <span><strong>To personalize content:</strong> Remembering your preferences and settings</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#C1121F] font-bold">•</span>
                    <span><strong>To deliver relevant advertising:</strong> Showing you ads that match your interests (if you consent)</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#C1121F] font-bold">•</span>
                    <span><strong>To enable social media features:</strong> Allowing you to share content on social platforms</span>
                  </li>
                </ul>
              </div>
            </section>

            {/* Third-Party Cookies */}
            <section>
              <h2 className="text-3xl font-bold text-[#0A1F44] mb-6">Third-Party Cookies</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Some cookies on our website are set by third-party services that appear on our pages. We do not control these cookies and you should check the third-party websites for more information about these cookies.
              </p>
              <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                <p className="font-semibold text-[#0A1F44] mb-3">Third-party services we use:</p>
                <ul className="space-y-2 text-gray-700">
                  <li><strong>Google Analytics:</strong> Web analytics service - <a href="https://policies.google.com/privacy" className="text-[#C1121F] underline hover:text-[#0A1F44]" target="_blank" rel="noopener noreferrer">Privacy Policy</a></li>
                  <li><strong>EmailJS:</strong> Email service provider - <a href="https://www.emailjs.com/legal/privacy-policy/" className="text-[#C1121F] underline hover:text-[#0A1F44]" target="_blank" rel="noopener noreferrer">Privacy Policy</a></li>
                  <li><strong>LinkedIn:</strong> Social media and advertising - <a href="https://www.linkedin.com/legal/privacy-policy" className="text-[#C1121F] underline hover:text-[#0A1F44]" target="_blank" rel="noopener noreferrer">Privacy Policy</a></li>
                </ul>
              </div>
            </section>

            {/* Managing Cookies */}
            <section>
              <div className="flex items-center gap-3 mb-6">
                <Shield className="text-[#C1121F]" size={24} />
                <h2 className="text-3xl font-bold text-[#0A1F44]">Managing Your Cookie Preferences</h2>
              </div>
              <div className="prose prose-lg max-w-none">
                <p className="text-gray-700 leading-relaxed mb-4">
                  You have the right to decide whether to accept or reject cookies. When you first visit our website, you will see a cookie banner where you can:
                </p>
                <ul className="space-y-2 text-gray-700 mb-6">
                  <li className="flex items-start gap-3">
                    <span className="text-[#C1121F] font-bold">•</span>
                    <span>Accept all cookies</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#C1121F] font-bold">•</span>
                    <span>Reject all non-essential cookies</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#C1121F] font-bold">•</span>
                    <span>Manage your preferences to choose which types of cookies to allow</span>
                  </li>
                </ul>
                <p className="text-gray-700 leading-relaxed mb-4">
                  You can also manage cookies through your browser settings. Most browsers allow you to refuse or accept cookies, delete existing cookies, and set preferences for certain websites. Please note that if you block all cookies (including necessary cookies), you may not be able to access all or parts of our website.
                </p>
                <div className="bg-[#0A1F44] text-white p-6 rounded-lg">
                  <p className="font-semibold mb-3">Browser Cookie Settings:</p>
                  <ul className="space-y-2">
                    <li><a href="https://support.google.com/chrome/answer/95647" className="underline hover:text-[#C1121F]" target="_blank" rel="noopener noreferrer">Google Chrome</a></li>
                    <li><a href="https://support.mozilla.org/en-US/kb/enhanced-tracking-protection-firefox-desktop" className="underline hover:text-[#C1121F]" target="_blank" rel="noopener noreferrer">Mozilla Firefox</a></li>
                    <li><a href="https://support.apple.com/en-gb/guide/safari/sfri11471/mac" className="underline hover:text-[#C1121F]" target="_blank" rel="noopener noreferrer">Safari</a></li>
                    <li><a href="https://support.microsoft.com/en-us/microsoft-edge/delete-cookies-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09" className="underline hover:text-[#C1121F]" target="_blank" rel="noopener noreferrer">Microsoft Edge</a></li>
                  </ul>
                </div>
              </div>
            </section>

            {/* GDPR Compliance */}
            <section>
              <h2 className="text-3xl font-bold text-[#0A1F44] mb-6">GDPR & UK PECR Compliance</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                We comply with the UK General Data Protection Regulation (GDPR) and the Privacy and Electronic Communications Regulations (PECR). This means:
              </p>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start gap-3">
                  <span className="text-[#C1121F] font-bold">•</span>
                  <span>We obtain your consent before placing non-essential cookies on your device</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#C1121F] font-bold">•</span>
                  <span>We provide clear information about what cookies we use and why</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#C1121F] font-bold">•</span>
                  <span>You can withdraw your consent at any time by changing your cookie preferences</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#C1121F] font-bold">•</span>
                  <span>We respect your privacy rights and handle your data responsibly</span>
                </li>
              </ul>
            </section>

            {/* Contact Information */}
            <section className="bg-[#F2F3F5] p-8 rounded-lg">
              <h2 className="text-3xl font-bold text-[#0A1F44] mb-6">Contact Us</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                If you have any questions about our use of cookies or this Cookie Policy, please contact us:
              </p>
              <div className="space-y-2 text-gray-700">
                <p><strong>Chelmark Staffing Ltd</strong></p>
                <p>Hounslow, West London, United Kingdom</p>
                <p>Email: <a href="mailto:info@chelmark.co.uk" className="text-[#C1121F] underline hover:text-[#0A1F44]">info@chelmark.co.uk</a></p>
                <p>Phone: <a href="tel:01212690130" className="text-[#C1121F] underline hover:text-[#0A1F44]">0121 269 0130</a></p>
              </div>
            </section>

            {/* Changes to Policy */}
            <section>
              <h2 className="text-3xl font-bold text-[#0A1F44] mb-6">Changes to This Policy</h2>
              <p className="text-gray-700 leading-relaxed">
                We may update this Cookie Policy from time to time to reflect changes in our practices or for other operational, legal, or regulatory reasons. We will notify you of any material changes by posting the new Cookie Policy on this page and updating the "Last updated" date at the top of this policy.
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
