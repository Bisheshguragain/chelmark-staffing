/**
 * Cookie Policy Page - Chelmark Staffing
 * Design: Premium Corporate — branded hero, sticky ToC sidebar, back button, styled sections
 */
import { useLocation } from 'wouter';
import { ArrowLeft, Cookie, Phone, Mail, MapPin, ChevronRight, Shield, Settings, Info, Globe, ToggleLeft } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SEOHead from '@/components/SEOHead';

const sections = [
  { id: 'what-are-cookies', label: '1. What Are Cookies?' },
  { id: 'types-of-cookies', label: '2. Types of Cookies We Use' },
  { id: 'how-we-use', label: '3. How We Use Cookies' },
  { id: 'third-party', label: '4. Third-Party Cookies' },
  { id: 'managing-preferences', label: '5. Managing Your Preferences' },
  { id: 'browser-settings', label: '6. Browser Cookie Settings' },
  { id: 'gdpr', label: '7. GDPR & PECR Compliance' },
  { id: 'contact', label: '8. Contact Us' },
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

function CookieTypeCard({ color, label, title, description, examples }: { color: string; label: string; title: string; description: string; examples: string[] }) {
  return (
    <div className={`border-l-4 ${color} bg-[#F8F9FB] rounded-sm p-5`}>
      <div className="flex items-center gap-2 mb-2">
        <span className={`text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded-sm ${color.replace('border-', 'bg-').replace('[#', 'bg-[#')} text-white`}>{label}</span>
        <h3 className="font-bold text-[#0A1F44]">{title}</h3>
      </div>
      <p className="text-sm text-gray-600 mb-3">{description}</p>
      <div className="flex flex-wrap gap-2">
        {examples.map((ex, i) => (
          <span key={i} className="text-xs bg-white border border-gray-200 text-gray-600 px-2 py-1 rounded-sm">{ex}</span>
        ))}
      </div>
    </div>
  );
}

export default function CookiePolicy() {
  const [, navigate] = useLocation();

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-[#F2F3F5]">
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
              <Cookie size={28} className="text-white" />
            </div>
            <div>
              <div className="inline-block px-3 py-1 bg-white/10 rounded-sm text-xs font-semibold mb-3 text-gray-300">
                Legal Document · UK GDPR & PECR Compliant
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-3">Cookie Policy</h1>
              <p className="text-gray-300 text-lg max-w-2xl">
                We use cookies to improve your experience. This policy explains what cookies we use and how you can control them.
              </p>
              <p className="text-gray-400 text-sm mt-3">Last updated: January 2026 &nbsp;·&nbsp; Compliant with UK GDPR & PECR</p>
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
              <p className="text-xs font-semibold uppercase tracking-wider text-gray-300">Cookie Preferences</p>
              <button
                onClick={() => {
                  localStorage.removeItem('chelmark-cookie-consent');
                  window.location.reload();
                }}
                className="flex items-center gap-2 text-sm hover:text-[#C1121F] transition-colors"
              >
                <Settings size={14} />
                Reset my preferences
              </button>
            </div>
          </aside>

          {/* Sections */}
          <div className="flex-1 min-w-0 space-y-4">

            <SectionCard id="what-are-cookies" icon={Info} title="1. What Are Cookies?">
              <p>
                Cookies are small text files that are placed on your computer or mobile device when you visit a website. They are widely used to make websites work more efficiently and provide information to website owners.
              </p>
              <p>
                Cookies allow websites to recognise your device and remember information about your visit, such as your preferred language and other settings. This can make your next visit easier and the site more useful to you.
              </p>
            </SectionCard>

            <SectionCard id="types-of-cookies" icon={Cookie} title="2. Types of Cookies We Use">
              <div className="space-y-4">
                <CookieTypeCard
                  color="border-[#C1121F]"
                  label="Necessary"
                  title="Strictly Necessary Cookies"
                  description="These cookies are essential for the website to function properly. They cannot be disabled."
                  examples={['Session cookies', 'Security tokens', 'Cookie consent preferences']}
                />
                <CookieTypeCard
                  color="border-[#0A1F44]"
                  label="Analytics"
                  title="Analytics & Performance Cookies"
                  description="These cookies help us understand how visitors interact with our website by collecting anonymous information."
                  examples={['Google Analytics', 'Page view tracking', 'User journey data']}
                />
                <CookieTypeCard
                  color="border-gray-400"
                  label="Marketing"
                  title="Marketing & Targeting Cookies"
                  description="These cookies are used to deliver relevant advertisements and track campaign performance."
                  examples={['Google Ads', 'LinkedIn Insight', 'Retargeting pixels']}
                />
              </div>
            </SectionCard>

            <SectionCard id="how-we-use" icon={Settings} title="3. How We Use Cookies">
              <p className="mb-3">We use cookies for the following purposes:</p>
              <BulletList items={[
                'Ensuring the website functions correctly and securely',
                'Remembering your cookie consent preferences',
                'Analysing website traffic and user behaviour to improve our services',
                'Measuring the effectiveness of our marketing campaigns',
                'Providing personalised content and job recommendations',
                'Enabling social media sharing functionality',
              ]} />
            </SectionCard>

            <SectionCard id="third-party" icon={Globe} title="4. Third-Party Cookies">
              <p className="mb-3">We use the following third-party services that may set cookies on your device:</p>
              <div className="space-y-3">
                {[
                  { name: 'Google Analytics', purpose: 'Website analytics and traffic measurement', privacy: 'https://policies.google.com/privacy' },
                  { name: 'Google Ads', purpose: 'Advertising and remarketing', privacy: 'https://policies.google.com/privacy' },
                  { name: 'LinkedIn Insight Tag', purpose: 'Professional audience analytics', privacy: 'https://www.linkedin.com/legal/privacy-policy' },
                ].map((service, i) => (
                  <div key={i} className="flex items-start justify-between gap-4 bg-[#F8F9FB] border border-gray-100 rounded-sm p-4">
                    <div>
                      <p className="font-semibold text-[#0A1F44] text-sm">{service.name}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{service.purpose}</p>
                    </div>
                    <a href={service.privacy} target="_blank" rel="noopener noreferrer" className="text-xs text-[#C1121F] hover:underline flex-shrink-0">
                      Privacy Policy
                    </a>
                  </div>
                ))}
              </div>
            </SectionCard>

            <SectionCard id="managing-preferences" icon={ToggleLeft} title="5. Managing Your Preferences">
              <p>You can manage your cookie preferences at any time using the following methods:</p>
              <div className="mt-4 bg-[#F8F9FB] border border-gray-100 rounded-sm p-5 space-y-3">
                <p className="font-semibold text-[#0A1F44]">Cookie Consent Banner</p>
                <p className="text-sm text-gray-600">When you first visit our website, a cookie consent banner allows you to accept all cookies, reject non-essential cookies, or manage individual cookie categories.</p>
                <button
                  onClick={() => {
                    localStorage.removeItem('chelmark-cookie-consent');
                    window.location.reload();
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-[#C1121F] text-white text-sm font-semibold rounded-sm hover:bg-[#a00e18] transition-colors"
                >
                  <Settings size={14} />
                  Manage My Cookie Preferences
                </button>
              </div>
            </SectionCard>

            <SectionCard id="browser-settings" icon={Settings} title="6. Browser Cookie Settings">
              <p className="mb-3">You can also control cookies through your browser settings. Here are links to instructions for the most common browsers:</p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {[
                  { name: 'Google Chrome', url: 'https://support.google.com/chrome/answer/95647' },
                  { name: 'Mozilla Firefox', url: 'https://support.mozilla.org/en-US/kb/cookies-information-websites-store-on-your-computer' },
                  { name: 'Safari', url: 'https://support.apple.com/guide/safari/manage-cookies-sfri11471/mac' },
                  { name: 'Microsoft Edge', url: 'https://support.microsoft.com/en-us/microsoft-edge/delete-cookies-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09' },
                  { name: 'Opera', url: 'https://help.opera.com/en/latest/web-preferences/#cookies' },
                  { name: 'Internet Explorer', url: 'https://support.microsoft.com/en-gb/windows/delete-and-manage-cookies-168dab11-0753-043d-7c16-ede5947fc64d' },
                ].map((browser, i) => (
                  <a
                    key={i}
                    href={browser.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-2 bg-[#F8F9FB] border border-gray-100 rounded-sm p-3 text-sm text-[#0A1F44] hover:text-[#C1121F] hover:border-[#C1121F]/30 transition-colors group"
                  >
                    <span className="font-medium">{browser.name}</span>
                    <ChevronRight size={14} className="text-gray-400 group-hover:text-[#C1121F] transition-colors" />
                  </a>
                ))}
              </div>
              <div className="mt-4 bg-amber-50 border border-amber-200 rounded-sm p-4">
                <p className="text-sm text-amber-800">Please note that disabling cookies may affect the functionality of our website and some features may not work as expected.</p>
              </div>
            </SectionCard>

            <SectionCard id="gdpr" icon={Shield} title="7. GDPR & PECR Compliance">
              <p className="mb-3">Our use of cookies complies with:</p>
              <BulletList items={[
                'UK General Data Protection Regulation (UK GDPR)',
                'Privacy and Electronic Communications Regulations 2003 (PECR)',
                'Data Protection Act 2018',
                'ICO guidance on cookies and similar technologies',
              ]} />
              <p className="mt-3">
                We obtain your consent before setting any non-essential cookies. You have the right to withdraw consent at any time. For more information about how we handle your personal data, please read our{' '}
                <a href="/privacy" className="text-[#C1121F] hover:underline">Privacy Policy</a>.
              </p>
            </SectionCard>

            <SectionCard id="contact" icon={Mail} title="8. Contact Us">
              <p className="mb-4">If you have questions about our use of cookies or this Cookie Policy, please contact us:</p>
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
              <a href="/terms" className="group bg-white border border-gray-100 rounded-sm p-5 shadow-sm hover:shadow-md transition-shadow flex items-center justify-between">
                <div>
                  <p className="font-semibold text-[#0A1F44] group-hover:text-[#C1121F] transition-colors">Terms of Business</p>
                  <p className="text-xs text-gray-500 mt-1">Our full terms and conditions</p>
                </div>
                <ChevronRight size={18} className="text-gray-400 group-hover:text-[#C1121F] transition-colors" />
              </a>
              <a href="/privacy" className="group bg-white border border-gray-100 rounded-sm p-5 shadow-sm hover:shadow-md transition-shadow flex items-center justify-between">
                <div>
                  <p className="font-semibold text-[#0A1F44] group-hover:text-[#C1121F] transition-colors">Privacy Policy</p>
                  <p className="text-xs text-gray-500 mt-1">How we handle your personal data</p>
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
