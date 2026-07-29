import { Phone, Mail, MapPin, Linkedin, Twitter } from 'lucide-react';

/**
 * Footer Component - Chelmark Staffing
 * Design: Navy background with platinum accents, red highlights
 */
export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0A1F44] text-white py-12 md:py-16">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-12">
          {/* Company Info */}
          <div>
            <a href="/" className="inline-block mb-4 hover:opacity-80 transition-opacity">
              <img src="/chelmark-logo.png" alt="Chelmark Staffing" className="h-16 w-auto object-contain select-none pointer-events-none opacity-90 brightness-110" onContextMenu={(e) => e.preventDefault()} draggable="false" />
            </a>
            <p className="text-gray-300 text-base mb-4">
              Premier UK recruitment agency specializing in six key sectors: Care, Education, Facilities Management, Security, Hospitality, and Technology.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2 text-base">
              <li><a href="/" className="text-gray-300 hover:text-[#C1121F] transition-colors">Home</a></li>
              <li><a href="/sectors" className="text-gray-300 hover:text-[#C1121F] transition-colors">Our Sectors</a></li>
              <li><a href="/about" className="text-gray-300 hover:text-[#C1121F] transition-colors">About Us</a></li>
              <li><a href="/jobs" className="text-gray-300 hover:text-[#C1121F] transition-colors">Job Listings</a></li>
              <li><a href="/contact" className="text-gray-300 hover:text-[#C1121F] transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Sectors */}
          <div>
            <h4 className="font-bold text-lg mb-4">Our Sectors</h4>
            <ul className="space-y-2 text-base">
              <li><a href="/sectors/care" className="text-gray-300 hover:text-[#C1121F] transition-colors">Chelmark Care</a></li>
              <li><a href="/sectors/education" className="text-gray-300 hover:text-[#C1121F] transition-colors">Chelmark Education</a></li>
              <li><a href="/sectors/fm" className="text-gray-300 hover:text-[#C1121F] transition-colors">Chelmark FM</a></li>
              <li><a href="/sectors/security" className="text-gray-300 hover:text-[#C1121F] transition-colors">Chelmark Security</a></li>
              <li><a href="/sectors/hospitality" className="text-gray-300 hover:text-[#C1121F] transition-colors">Chelmark Hospitality</a></li>
              <li><a href="/sectors/technology" className="text-gray-300 hover:text-[#C1121F] transition-colors">Chelmark Technology</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-bold text-lg mb-4">Legal</h4>
            <ul className="space-y-2 text-base">
              <li><a href="/privacy" className="text-gray-300 hover:text-[#C1121F] transition-colors">Privacy Policy</a></li>
              <li><a href="/cookie-policy" className="text-gray-300 hover:text-[#C1121F] transition-colors">Cookie Policy</a></li>
              <li><a href="/terms" className="text-gray-300 hover:text-[#C1121F] transition-colors">Terms of Business</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold text-lg mb-4">Contact Us</h4>
            <div className="space-y-3 text-base">
              <div className="flex items-start gap-2">
                <Phone size={18} className="text-[#C1121F] flex-shrink-0 mt-0.5" />
                <a href="tel:01212690130" className="text-gray-300 hover:text-[#C1121F] transition-colors">
                  0121 269 0130
                </a>
              </div>
              <div className="flex items-start gap-2">
                <Mail size={18} className="text-[#C1121F] flex-shrink-0 mt-0.5" />
                <a href="mailto:info@chelmark.co.uk" className="text-gray-300 hover:text-[#C1121F] transition-colors">
                  info@chelmark.co.uk
                </a>
              </div>
              <div className="flex items-start gap-2">
                <MapPin size={18} className="text-[#C1121F] flex-shrink-0 mt-0.5" />
                <span className="text-gray-300 text-base">
                  Suite 20, Neals Corner<br />
                  2 Bath Road<br />
                  Hounslow, TW3 3HJ<br />
                  <span className="text-gray-400 mt-2 block">Serving nationwide</span>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-8 mb-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-400 text-base">
              &copy; {currentYear} Chelmark Staffing. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <a href="https://www.linkedin.com/company/chelmark-staffing/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#C1121F] transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-[#C1121F] transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Compliance Notice */}
        <div className="text-sm text-gray-400 text-center">
          <p>Chelmark Staffing is committed to compliance and professional standards in recruitment.</p>
        </div>
      </div>
    </footer>
  );
}
