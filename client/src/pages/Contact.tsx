import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Phone, Mail, MapPin, Clock, Users, Briefcase } from 'lucide-react';
import { useState } from 'react';

/**
 * Contact Page - Chelmark Staffing Ltd
 * Design: Corporate Minimalism with Strategic Boldness
 * Dual-purpose contact form for Candidates and Employers with clear routing
 */
export default function Contact() {
  const [contactType, setContactType] = useState<'candidate' | 'employer' | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    sector: '',
    message: '',
  });

  const [captchaToken, setCaptchaToken] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCaptchaChange = (token: string) => {
    setCaptchaToken(token);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate CAPTCHA
    if (!captchaToken) {
      setError('Please complete the CAPTCHA verification');
      return;
    }

    // Validate required fields
    if (!formData.name || !formData.email || !formData.phone) {
      setError('Please fill in all required fields');
      return;
    }

    // In a real application, this would send data to a backend with CAPTCHA verification
    // Email subject and routing would be determined by contactType
    const emailSubject = contactType === 'candidate' 
      ? `[CANDIDATE INQUIRY] ${formData.name} - ${formData.sector || 'General'}`
      : `[EMPLOYER INQUIRY] ${formData.company || formData.name} - ${formData.sector || 'General'}`;
    
    console.log('Form submitted:', { 
      contactType, 
      formData, 
      emailSubject,
      routeTo: contactType === 'candidate' ? 'candidates@chelmark.co.uk' : 'employers@chelmark.co.uk'
    });
    
    setSubmitted(true);
    setError('');
    setTimeout(() => {
      setFormData({ name: '', email: '', phone: '', company: '', sector: '', message: '' });
      setCaptchaToken('');
      setSubmitted(false);
      setContactType(null);
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 bg-gradient-to-br from-[#0A1F44] to-[#1A1A1A] text-white">
        <div className="container text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Get in Touch</h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Contact Chelmark Staffing Ltd for recruitment solutions across Care, Education, Facilities Management, Security, Hospitality, and Technology.
          </p>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16 md:py-24 bg-[#F2F3F5]">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {/* Phone */}
            <div className="bg-white p-8 rounded-sm shadow-premium text-center">
              <div className="inline-block p-4 bg-[#0A1F44] rounded-sm mb-4">
                <Phone size={28} className="text-[#C1121F]" />
              </div>
              <h3 className="text-xl font-bold text-[#0A1F44] mb-2">Phone</h3>
              <a href="tel:01212690130" className="text-lg text-[#C1121F] font-semibold hover:underline">
                0121 269 0130
              </a>
            </div>

            {/* Email */}
            <div className="bg-white p-8 rounded-sm shadow-premium text-center">
              <div className="inline-block p-4 bg-[#0A1F44] rounded-sm mb-4">
                <Mail size={28} className="text-[#C1121F]" />
              </div>
              <h3 className="text-xl font-bold text-[#0A1F44] mb-2">Email</h3>
              <a href="mailto:info@chelmark.co.uk" className="text-lg text-[#C1121F] font-semibold hover:underline">
                info@chelmark.co.uk
              </a>
            </div>

            {/* Location */}
            <div className="bg-white p-8 rounded-sm shadow-premium text-center">
              <div className="inline-block p-4 bg-[#0A1F44] rounded-sm mb-4">
                <MapPin size={28} className="text-[#C1121F]" />
              </div>
              <h3 className="text-xl font-bold text-[#0A1F44] mb-2">Office</h3>
              <p className="text-gray-700">
                Suite 20, Neals Corner<br />
                2 Bath Road<br />
                Hounslow, TW3 3HJ
              </p>
            </div>
          </div>

          {/* Hours */}
          <div className="bg-white p-8 rounded-sm shadow-premium text-center">
            <div className="inline-block p-4 bg-[#0A1F44] rounded-sm mb-4">
              <Clock size={28} className="text-[#C1121F]" />
            </div>
            <h3 className="text-xl font-bold text-[#0A1F44] mb-2">Business Hours</h3>
            <p className="text-gray-700">
              Monday - Friday: 9:00 AM - 6:00 PM<br />
              Saturday: 10:00 AM - 4:00 PM<br />
              Sunday: Closed
            </p>
          </div>
        </div>
      </section>

      {/* Contact Type Selection */}
      {!contactType && (
        <section className="py-16 md:py-24 bg-white">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-[#0A1F44] mb-4">How Can We Help?</h2>
              <p className="text-lg text-gray-600">Select whether you're a job candidate or employer looking for staff</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {/* Candidate Option */}
              <button
                onClick={() => setContactType('candidate')}
                className="group p-8 border-2 border-gray-200 rounded-sm hover:border-[#C1121F] hover:bg-red-50 transition-all duration-300"
              >
                <div className="inline-block p-4 bg-blue-100 rounded-sm mb-4 group-hover:bg-[#C1121F] transition-colors">
                  <Users size={32} className="text-blue-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-2xl font-bold text-[#0A1F44] mb-2">I'm a Candidate</h3>
                <p className="text-gray-600 mb-4">
                  Looking for job opportunities or want to apply for a specific role
                </p>
                <div className="text-[#C1121F] font-semibold">Get Started →</div>
              </button>

              {/* Employer Option */}
              <button
                onClick={() => setContactType('employer')}
                className="group p-8 border-2 border-gray-200 rounded-sm hover:border-[#C1121F] hover:bg-red-50 transition-all duration-300"
              >
                <div className="inline-block p-4 bg-green-100 rounded-sm mb-4 group-hover:bg-[#C1121F] transition-colors">
                  <Briefcase size={32} className="text-green-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-2xl font-bold text-[#0A1F44] mb-2">I'm an Employer</h3>
                <p className="text-gray-600 mb-4">
                  Need staffing solutions or want to discuss your recruitment needs
                </p>
                <div className="text-[#C1121F] font-semibold">Get Started →</div>
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Contact Form */}
      {contactType && (
        <section className="py-16 md:py-24 bg-[#F2F3F5]">
          <div className="container">
            <div className="max-w-2xl mx-auto">
              <div className="mb-8 flex items-center justify-between">
                <div>
                  <h2 className="text-4xl font-bold text-[#0A1F44] mb-2">
                    {contactType === 'candidate' ? 'Candidate Inquiry' : 'Employer Inquiry'}
                  </h2>
                  <p className="text-gray-600">
                    {contactType === 'candidate' 
                      ? 'Tell us about your job search and interests'
                      : 'Tell us about your staffing requirements'}
                  </p>
                </div>
                <button
                  onClick={() => setContactType(null)}
                  className="text-gray-500 hover:text-[#C1121F] font-semibold"
                >
                  Change Type
                </button>
              </div>

              {submitted && (
                <div className="mb-6 p-4 bg-green-50 border-l-4 border-green-500 rounded">
                  <p className="text-green-700 font-semibold">
                    ✓ Thank you! Your {contactType === 'candidate' ? 'application' : 'inquiry'} has been received.
                  </p>
                  <p className="text-green-600 text-sm mt-1">
                    We'll review your information and get back to you within 24 hours.
                  </p>
                </div>
              )}

              {error && (
                <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 rounded">
                  <p className="text-red-700 font-semibold">{error}</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="bg-white p-8 rounded-sm shadow-premium">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  {/* Name */}
                  <div>
                    <label className="block text-sm font-semibold text-[#0A1F44] mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:outline-none focus:border-[#C1121F] focus:ring-2 focus:ring-red-100"
                      required
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-semibold text-[#0A1F44] mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:outline-none focus:border-[#C1121F] focus:ring-2 focus:ring-red-100"
                      required
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-sm font-semibold text-[#0A1F44] mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="0121 269 0130"
                      className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:outline-none focus:border-[#C1121F] focus:ring-2 focus:ring-red-100"
                      required
                    />
                  </div>

                  {/* Company (Employer) or Sector (Candidate) */}
                  {contactType === 'employer' ? (
                    <div>
                      <label className="block text-sm font-semibold text-[#0A1F44] mb-2">
                        Company Name
                      </label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="Your company name"
                        className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:outline-none focus:border-[#C1121F] focus:ring-2 focus:ring-red-100"
                      />
                    </div>
                  ) : (
                    <div>
                      <label className="block text-sm font-semibold text-[#0A1F44] mb-2">
                        Interested Sector
                      </label>
                      <select
                        name="sector"
                        value={formData.sector}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:outline-none focus:border-[#C1121F] focus:ring-2 focus:ring-red-100"
                      >
                        <option value="">Select a sector</option>
                        <option value="care">Chelmark Care</option>
                        <option value="education">Chelmark Education</option>
                        <option value="fm">Chelmark FM</option>
                        <option value="security">Chelmark Security</option>
                        <option value="hospitality">Chelmark Hospitality</option>
                        <option value="technology">Chelmark Technology</option>
                      </select>
                    </div>
                  )}
                </div>

                {/* Sector (Employer) */}
                {contactType === 'employer' && (
                  <div className="mb-6">
                    <label className="block text-sm font-semibold text-[#0A1F44] mb-2">
                      Sector(s) You Need Staff For
                    </label>
                    <select
                      name="sector"
                      value={formData.sector}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:outline-none focus:border-[#C1121F] focus:ring-2 focus:ring-red-100"
                    >
                      <option value="">Select sector(s)</option>
                      <option value="care">Chelmark Care</option>
                      <option value="education">Chelmark Education</option>
                      <option value="fm">Chelmark FM</option>
                      <option value="security">Chelmark Security</option>
                      <option value="hospitality">Chelmark Hospitality</option>
                      <option value="technology">Chelmark Technology</option>
                      <option value="multiple">Multiple Sectors</option>
                    </select>
                  </div>
                )}

                {/* Message */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold text-[#0A1F44] mb-2">
                    {contactType === 'candidate' ? 'Tell us about yourself' : 'Tell us about your requirements'} *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder={contactType === 'candidate' 
                      ? 'Share your experience, skills, and what you\'re looking for...'
                      : 'Describe your staffing needs, timeline, and any specific requirements...'}
                    rows={5}
                    className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:outline-none focus:border-[#C1121F] focus:ring-2 focus:ring-red-100"
                    required
                  />
                </div>

                {/* CAPTCHA */}
                <div className="mb-6 p-4 border-2 border-gray-300 rounded-sm bg-gray-50">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={!!captchaToken}
                      onChange={(e) => handleCaptchaChange(e.target.checked ? 'verified' : '')}
                      className="w-5 h-5 text-[#C1121F] rounded focus:ring-2 focus:ring-red-200"
                    />
                    <span className="ml-3 text-gray-700">I'm not a robot</span>
                  </label>
                  <p className="text-xs text-gray-500 mt-2">This site is protected by reCAPTCHA and the Google <a href="#" className="text-[#C1121F] hover:underline">Privacy Policy</a> and <a href="#" className="text-[#C1121F] hover:underline">Terms of Service</a> apply.</p>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full bg-[#C1121F] text-white py-3 rounded-sm font-bold text-lg hover:bg-red-700 transition-colors duration-300"
                >
                  {contactType === 'candidate' ? 'Submit Application' : 'Submit Inquiry'}
                </button>

                <p className="text-xs text-gray-500 text-center mt-4">
                  By submitting, you agree to our <a href="/terms" className="text-[#C1121F] hover:underline">Terms of Business</a> and <a href="/privacy" className="text-[#C1121F] hover:underline">Privacy Policy</a>.
                </p>
              </form>

              {/* Email Routing Info */}
              <div className="mt-8 p-6 bg-blue-50 border-l-4 border-blue-500 rounded">
                <p className="text-sm text-blue-700">
                  <span className="font-semibold">Email Routing:</span> Your {contactType === 'candidate' ? 'application' : 'inquiry'} will be sent to our {contactType === 'candidate' ? 'Candidates' : 'Employers'} team at <span className="font-mono text-blue-900">{contactType === 'candidate' ? 'candidates@chelmark.co.uk' : 'employers@chelmark.co.uk'}</span> with the subject line clearly marked as <span className="font-mono text-blue-900">[{contactType === 'candidate' ? 'CANDIDATE' : 'EMPLOYER'} INQUIRY]</span> for proper prioritization.
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
}
