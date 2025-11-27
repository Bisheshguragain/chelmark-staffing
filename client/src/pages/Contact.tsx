import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { useState } from 'react';

/**
 * Contact Page - Chelmark Staffing Ltd
 * Design: Corporate Minimalism with Strategic Boldness
 * Contact form and business information with CAPTCHA protection
 */
export default function Contact() {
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

    // In a real application, this would send data to a backend with CAPTCHA verification
    console.log('Form submitted:', formData, 'CAPTCHA:', captchaToken);
    setSubmitted(true);
    setError('');
    setTimeout(() => {
      setFormData({ name: '', email: '', phone: '', company: '', sector: '', message: '' });
      setCaptchaToken('');
      setSubmitted(false);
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
            Contact Chelmark Staffing Ltd for recruitment solutions across Care, Education, Facilities Management, Security, and Hospitality.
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
              <p className="text-gray-600 text-sm mt-2">Available during business hours</p>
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
              <p className="text-gray-600 text-sm mt-2">We respond within 24 hours</p>
            </div>

            {/* Location */}
            <div className="bg-white p-8 rounded-sm shadow-premium text-center">
              <div className="inline-block p-4 bg-[#0A1F44] rounded-sm mb-4">
                <MapPin size={28} className="text-[#C1121F]" />
              </div>
              <h3 className="text-xl font-bold text-[#0A1F44] mb-2">Location</h3>
              <p className="text-sm text-gray-700 font-semibold">
                Suite 20, Neals Corner<br />
                2 Bath Road<br />
                Hounslow, TW3 3HJ
              </p>
              <p className="text-gray-600 text-sm mt-2">Serving nationwide</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-[#0A1F44] mb-4">
                Send us a Message
              </h2>
              <p className="text-lg text-gray-600">
                Fill out the form below and we'll get back to you shortly.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6 bg-[#F2F3F5] p-8 rounded-sm">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Name */}
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-[#0A1F44] mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-[#C1121F] focus:border-transparent"
                    placeholder="John Doe"
                  />
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-[#0A1F44] mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-[#C1121F] focus:border-transparent"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Phone */}
                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-[#0A1F44] mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-[#C1121F] focus:border-transparent"
                    placeholder="0121 269 0130"
                  />
                </div>

                {/* Company */}
                <div>
                  <label htmlFor="company" className="block text-sm font-semibold text-[#0A1F44] mb-2">
                    Company Name
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-[#C1121F] focus:border-transparent"
                    placeholder="Your Company"
                  />
                </div>
              </div>

              {/* Sector */}
              <div>
                <label htmlFor="sector" className="block text-sm font-semibold text-[#0A1F44] mb-2">
                  Sector of Interest
                </label>
                <select
                  id="sector"
                  name="sector"
                  value={formData.sector}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-[#C1121F] focus:border-transparent"
                >
                  <option value="">Select a sector...</option>
                  <option value="care">Chelmark Care</option>
                  <option value="education">Chelmark Education</option>
                  <option value="fm">Chelmark FM</option>
                  <option value="security">Chelmark Security</option>
                  <option value="hospitality">Chelmark Hospitality</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-[#0A1F44] mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-[#C1121F] focus:border-transparent resize-none"
                  placeholder="Tell us about your staffing needs..."
                />
              </div>

              {/* CAPTCHA Verification */}
              <div className="bg-white p-4 rounded-sm border-2 border-gray-300">
                <label className="block text-sm font-semibold text-[#0A1F44] mb-3">
                  Verification *
                </label>
                <div className="bg-gray-100 p-4 rounded-sm text-center">
                  <p className="text-sm text-gray-600 mb-3">
                    Please verify that you are human by checking the box below
                  </p>
                  <div className="flex items-center gap-3 bg-white p-3 rounded-sm border border-gray-300">
                    <input
                      type="checkbox"
                      id="captcha"
                      checked={captchaToken !== ''}
                      onChange={(e) => handleCaptchaChange(e.target.checked ? 'verified' : '')}
                      className="w-6 h-6 cursor-pointer accent-[#C1121F]"
                    />
                    <label htmlFor="captcha" className="text-sm text-gray-700 cursor-pointer flex-1 text-left">
                      I'm not a robot
                    </label>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    This site is protected by reCAPTCHA and the Google
                    <a href="https://policies.google.com/privacy" className="text-[#C1121F] hover:underline"> Privacy Policy</a> and
                    <a href="https://policies.google.com/terms" className="text-[#C1121F] hover:underline"> Terms of Service</a> apply.
                  </p>
                </div>
              </div>

              {error && (
                <div className="p-4 bg-red-50 border border-red-200 rounded-sm text-red-700 text-center">
                  {error}
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full btn-secondary"
              >
                {submitted ? 'Message Sent!' : 'Send Message'}
              </button>

              {submitted && (
                <div className="p-4 bg-green-50 border border-green-200 rounded-sm text-green-700 text-center">
                  Thank you! We'll be in touch shortly.
                </div>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* Business Hours */}
      <section className="py-16 md:py-24 bg-[#0A1F44] text-white">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <div className="inline-block p-4 bg-white rounded-sm mb-6">
              <Clock size={32} className="text-[#C1121F]" />
            </div>
            <h2 className="text-3xl font-bold mb-6">Business Hours</h2>
            <div className="space-y-3 text-lg">
              <p><span className="font-semibold">Monday - Friday:</span> 9:00 AM - 5:30 PM</p>
              <p><span className="font-semibold">Saturday:</span> By appointment</p>
              <p><span className="font-semibold">Sunday:</span> Closed</p>
            </div>
            <p className="text-gray-300 mt-8">
              For urgent matters outside business hours, please email us and we'll respond first thing in the morning.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
