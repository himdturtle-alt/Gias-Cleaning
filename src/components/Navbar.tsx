import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, CalendarCheck } from 'lucide-react';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'How It Works', href: '#how-it-works' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'FAQ', href: '#faq' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md py-3' : 'bg-white/95 backdrop-blur-sm py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <a href="#" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-brand-teal rounded-lg flex items-center justify-center text-white font-heading font-bold text-xl">
                G
              </div>
              <span className="font-heading font-bold text-2xl text-gray-900 tracking-tight">
                Gia's <span className="text-brand-teal">Cleaning</span>
              </span>
            </a>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-gray-600 hover:text-brand-teal font-medium transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <a href="tel:+19195550123" className="flex items-center gap-2 text-gray-700 font-medium hover:text-brand-teal transition-colors">
              <Phone className="w-5 h-5 text-brand-teal" />
              (919) 555-0123
            </a>
            <a
              href="#quote"
              className="bg-brand-teal hover:bg-brand-teal-dark text-white px-6 py-2.5 rounded-full font-medium transition-colors shadow-sm flex items-center gap-2"
            >
              <CalendarCheck className="w-4 h-4" />
              Get My Free Quote
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-4">
            <a
              href="#quote"
              className="bg-brand-teal text-white px-4 py-2 rounded-full text-sm font-medium"
            >
              Book Now
            </a>
            <button
              type="button"
              className="text-gray-600 hover:text-gray-900 p-1"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <span className="sr-only">Open main menu</span>
              {mobileMenuOpen ? (
                <X className="block h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="block h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-lg">
          <div className="px-4 pt-2 pb-6 space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="block px-3 py-3 text-base font-medium text-gray-700 hover:text-brand-teal hover:bg-gray-50 rounded-md"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <div className="mt-4 pt-4 border-t border-gray-100 flex flex-col gap-3 px-3">
              <a href="tel:+19195550123" className="flex items-center gap-2 text-gray-700 font-medium py-2">
                <Phone className="w-5 h-5 text-brand-teal" />
                Call (919) 555-0123
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
