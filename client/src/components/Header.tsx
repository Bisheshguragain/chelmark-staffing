import { useState } from 'react';
import { Menu, X, Phone, Mail, MapPin } from 'lucide-react';

/**
 * Header Component - Chelmark Staffing Ltd
 * Design: Corporate Minimalism with Strategic Boldness
 * Two-tier header: top info bar with contact details (responsive), bottom with logo and navigation
 */
export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Sectors', href: '/sectors' },
    { label: 'About', href: '/about' },
    { label: 'Jobs', href: '/jobs' },
    { label: 'Contact', href: '/contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 bg-[#0A1F44] text-white shadow-premium z-50">
      {/* Top Info Bar - Responsive for all devices */}
      <div className="bg-[#0A1F44] border-b border-white/10">
        <div className="container">
          {/* Desktop Layout - Full width info bar */}
          <div className="hidden sm:flex items-center justify-between py-3 text-xs sm:text-sm gap-4 flex-wrap">
            <div className="flex items-center gap-4 sm:gap-8 flex-wrap">
              <a href="tel:01212690130" className="flex items-center gap-2 text-gray-200 hover:text-[#C1121F] transition-colors whitespace-nowrap">
                <Phone size={16} className="text-[#C1121F] flex-shrink-0" />
                <span className="font-semibold">0121 269 0130</span>
              </a>
              <a href="mailto:info@chelmark.co.uk" className="flex items-center gap-2 text-gray-200 hover:text-[#C1121F] transition-colors whitespace-nowrap">
                <Mail size={16} className="text-[#C1121F] flex-shrink-0" />
                <span className="font-semibold">info@chelmark.co.uk</span>
              </a>
            </div>
            <div className="flex items-center gap-2 text-gray-200 w-full sm:w-auto">
              <MapPin size={16} className="text-[#C1121F] flex-shrink-0" />
              <span className="font-semibold text-xs sm:text-sm">Suite 20, Neals Corner, 2 Bath Road, Hounslow, TW3 3HJ</span>
            </div>
          </div>

          {/* Mobile Layout - Compact info bar */}
          <div className="sm:hidden py-2 flex items-center justify-between gap-2 flex-wrap">
            <a href="tel:01212690130" className="flex items-center gap-1 text-gray-200 hover:text-[#C1121F] transition-colors text-xs">
              <Phone size={14} className="text-[#C1121F]" />
              <span className="font-semibold">0121 269 0130</span>
            </a>
            <a href="mailto:info@chelmark.co.uk" className="flex items-center gap-1 text-gray-200 hover:text-[#C1121F] transition-colors text-xs">
              <Mail size={14} className="text-[#C1121F]" />
              <span className="font-semibold">info@chelmark.co.uk</span>
            </a>
            <div className="flex items-center gap-1 text-gray-200 text-xs w-full">
              <MapPin size={14} className="text-[#C1121F] flex-shrink-0" />
              <span className="font-semibold text-xs truncate">Suite 20, Hounslow, TW3 3HJ</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="container flex items-center justify-between py-4 md:py-5">
        {/* Logo */}
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="w-10 h-10 bg-white rounded-sm flex items-center justify-center font-bold text-[#0A1F44] text-lg relative overflow-hidden flex-shrink-0">
            <span className="absolute w-full h-full flex items-center justify-center">C</span>
            <span className="absolute right-0 top-0 w-2 h-full bg-[#C1121F]"></span>
          </div>
          <div className="hidden sm:block">
            <h1 className="text-lg sm:text-xl font-bold leading-none">Chelmark</h1>
            <p className="text-xs text-gray-300">Staffing Ltd</p>
          </div>
          <div className="sm:hidden">
            <h1 className="text-base font-bold leading-none">Chelmark</h1>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium transition-colors duration-300 hover:text-[#C1121F]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA Button */}
        <a href="/contact" className="hidden md:block px-6 py-2 bg-[#C1121F] text-white font-semibold rounded-sm transition-all duration-300 hover:bg-white hover:text-[#C1121F] text-center text-sm">
          Get Started
        </a>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden p-2 hover:bg-white/10 rounded-sm transition-colors"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <nav className="md:hidden bg-[#0A1F44] border-t border-white/10 py-4">
          <div className="container flex flex-col gap-4">
            {/* Navigation Links */}
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium py-2 transition-colors duration-300 hover:text-[#C1121F]"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a href="/contact" className="w-full px-6 py-2 bg-[#C1121F] text-white font-semibold rounded-sm transition-all duration-300 hover:bg-white hover:text-[#C1121F] mt-2 block text-center text-sm">
              Get Started
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
