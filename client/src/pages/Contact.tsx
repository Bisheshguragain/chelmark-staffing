import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SEOHead from '@/components/SEOHead';
import { Phone, Mail, MapPin, Clock, Users, Briefcase, Loader2 } from 'lucide-react';
import { useState } from 'react';
import { sendContactEmail } from '@/lib/emailService';
import { toast } from 'sonner';

/**
 * Contact Page - Chelmark Staffing
 * Design: Corporate Minimalism with Strategic Boldness
 * Dual-purpose contact form for Candidates and Employers with EmailJS integration
 */
export default function Contact() {
  const [contactType, setContactType] = useState<'candidate' | 'employer' | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    sector: '',
    message: '',
    captchaChecked: false,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCaptchaChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, captchaChecked: e.target.checked }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!contactType) {
      toast.error('Please select whether you are a Candidate or Employer');
      return;
    }

    if (!formData.captchaChecked) {
      toast.error('Please verify that you are not a robot');
      return;
    }

    if (!formData.name || !formData.email || !formData.phone || !formData.message) {
      toast.error('Please fill in all required fields');
      return;
    }

    setIsLoading(true);

    try {
      const result = await sendContactEmail(
        formData.name,
        formData.email,
        formData.phone,
        contactType,
        formData.message,
        formData.sector || undefined,
        formData.company || undefined,
        cvFile || undefined
      );

      if (result.success) {
        toast.success('Thank you! Your inquiry has been received. We will contact you within 24 hours.');
        setFormData({ name: '', email: '', phone: '', company: '', sector: '', message: '', captchaChecked: false });
        setCvFile(null);
        setContactType(null);
      } else {
        toast.error('Failed to send inquiry. Please try again.');
      }
    } catch (error) {
      toast.error('An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <SEOHead
        title="Contact Chelmark Staffing | UK Recruitment Agency"
        description="Contact Chelmark Staffing Ltd for recruitment solutions across Care, Education, FM, Security, Hospitality and Technology. Call 0121 269 0130 or email info@chelmark.co.uk."
        canonical="/contact"
        keywords="UK recruitment agency, staffing agency UK, Chelmark Staffing, contact Chelmark Staffing, recruitment agency contact UK, staffing enquiry UK, 0121 269 0130, hire staff UK, employer staffing enquiry, Hounslow recruitment agency"
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Contact', url: '/contact' },
        ]}
        faqs={[
          { question: 'How do I contact Chelmark Staffing?', answer: 'You can contact Chelmark Staffing by calling 0121 269 0130, emailing info@chelmark.co.uk, or by completing the contact form on our website.' },
          { question: 'Where is Chelmark Staffing located?', answer: 'Chelmark Staffing is located at Suite 20, Neals Corner, 2 Bath Road, Hounslow, TW3 3HJ.' },
          { question: 'Does Chelmark Staffing work with employers and candidates?', answer: 'Yes, Chelmark Staffing works with both employers seeking qualified staff and candidates looking for employment across our specialist sectors.' },
        ]}
      />
      <Header />

      {/* Hero Section */}
      <section className="pt-40 pb-16 md:pt-48 md:pb-24 bg-gradient-to-br from-[#0A1F44] to-[#1A1A1A] text-white">
        <div className="container text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Get in Touch</h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Contact Chelmark Staffing for recruitment solutions across Care, Education, Facilities Management, Security, Hospitality, and Technology.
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

                  {/* Sector */}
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
                      <option value="">Select a sector...</option>
                      <option value="Care">Chelmark Care</option>
                      <option value="Education">Chelmark Education</option>
                      <option value="FM">Chelmark FM</option>
                      <option value="Security">Chelmark Security</option>
                      <option value="Hospitality">Chelmark Hospitality</option>
                      <option value="Technology">Chelmark Technology</option>
                    </select>
                  </div>

                  {/* Company (Employer only) */}
                  {contactType === 'employer' && (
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
                  )}
                </div>

                {/* CV Upload (Candidate only - optional) */}
                {contactType === 'candidate' && (
                  <div className="mb-6">
                    <label className="block text-sm font-semibold text-[#0A1F44] mb-2">
                      Upload Your CV/Resume (Optional)
                    </label>
                    <div className="border-2 border-dashed border-gray-300 rounded-sm p-6 text-center hover:border-[#C1121F] transition-colors">
                      <input
                        type="file"
                        id="cvUpload"
                        accept=".pdf,.doc,.docx,.txt"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            if (file.size > 5 * 1024 * 1024) {
                              toast.error('File size must be less than 5MB');
                              e.target.value = '';
                              return;
                            }
                            setCvFile(file);
                            toast.success(`CV uploaded: ${file.name}`);
                          }
                        }}
                        className="hidden"
                      />
                      <label htmlFor="cvUpload" className="cursor-pointer">
                        <div className="flex flex-col items-center gap-2">
                          {cvFile ? (
                            <>
                              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                                <svg className="w-6 h-6 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                </svg>
                              </div>
                              <p className="text-sm font-medium text-green-600">{cvFile.name}</p>
                              <p className="text-xs text-gray-500">Click to change</p>
                            </>
                          ) : (
                            <>
                              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                                <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                                </svg>
                              </div>
                              <p className="text-sm font-medium text-gray-700">Click to upload or drag and drop</p>
                              <p className="text-xs text-gray-500">PDF, Word, or TXT (Max 5MB)</p>
                            </>
                          )}
                        </div>
                      </label>
                      {cvFile && (
                        <button
                          type="button"
                          onClick={() => {
                            setCvFile(null);
                            const input = document.getElementById('cvUpload') as HTMLInputElement;
                            if (input) input.value = '';
                            toast.info('CV removed');
                          }}
                          className="mt-3 text-sm text-red-600 hover:text-red-700 font-medium"
                        >
                          Remove
                        </button>
                      )}
                    </div>
                  </div>
                )}

                {/* Message */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold text-[#0A1F44] mb-2">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us more about your inquiry..."
                    rows={5}
                    className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:outline-none focus:border-[#C1121F] focus:ring-2 focus:ring-red-100 resize-none"
                    required
                  />
                </div>

                {/* Email Routing Info */}
                <div className="mb-6 p-4 bg-blue-50 border-l-4 border-blue-500 rounded">
                  <p className="text-sm text-blue-800">
                    <strong>Email Routing:</strong> Your {contactType === 'candidate' ? 'application' : 'inquiry'} will be sent to <strong>info@chelmark.co.uk</strong> with subject line clearly marked as <strong>[{contactType === 'candidate' ? 'CANDIDATE INQUIRY' : 'EMPLOYER INQUIRY'}]</strong> for proper prioritization.
                  </p>
                </div>

                {/* CAPTCHA */}
                <div className="mb-6 flex items-center gap-3 p-4 bg-gray-50 border border-gray-300 rounded-sm">
                  <input
                    type="checkbox"
                    id="captcha"
                    checked={formData.captchaChecked}
                    onChange={handleCaptchaChange}
                    className="w-5 h-5 cursor-pointer"
                  />
                  <label htmlFor="captcha" className="text-sm text-gray-700 cursor-pointer">
                    I'm not a robot
                  </label>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-[#C1121F] text-white py-3 rounded-sm font-semibold hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isLoading ? (
                    <>
                      <Loader2 size={20} className="animate-spin" />
                      Sending...
                    </>
                  ) : (
                    'Send Inquiry'
                  )}
                </button>
              </form>
            </div>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
}
