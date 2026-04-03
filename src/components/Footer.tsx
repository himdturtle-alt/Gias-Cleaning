import React from 'react';
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-16 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-brand-teal rounded-lg flex items-center justify-center text-white font-heading font-bold text-xl">
                G
              </div>
              <span className="font-heading font-bold text-2xl text-white tracking-tight">
                Gia's <span className="text-brand-teal">Cleaning</span>
              </span>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Holly Springs' most trusted residential cleaning service. We bring sparkle and peace of mind to your home.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-brand-teal hover:text-white transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-brand-teal hover:text-white transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-brand-teal hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-heading font-bold text-lg mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-teal shrink-0 mt-0.5" />
                <span>123 Main St, Suite 100<br />Holly Springs, NC 27540</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-brand-teal shrink-0" />
                <a href="tel:+19195550123" className="hover:text-brand-teal transition-colors">(919) 555-0123</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-brand-teal shrink-0" />
                <a href="mailto:hello@giascleaning.com" className="hover:text-brand-teal transition-colors">hello@giascleaning.com</a>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-heading font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#services" className="hover:text-brand-teal transition-colors">Our Services</a></li>
              <li><a href="#how-it-works" className="hover:text-brand-teal transition-colors">How It Works</a></li>
              <li><a href="#reviews" className="hover:text-brand-teal transition-colors">Client Reviews</a></li>
              <li><a href="#faq" className="hover:text-brand-teal transition-colors">FAQ</a></li>
              <li><a href="#quote" className="hover:text-brand-teal transition-colors">Get a Quote</a></li>
            </ul>
          </div>

          {/* Service Area */}
          <div>
            <h4 className="text-white font-heading font-bold text-lg mb-6">Service Area</h4>
            <ul className="space-y-3">
              <li>Holly Springs, NC</li>
              <li>Fuquay-Varina, NC</li>
              <li>Apex, NC</li>
              <li>Cary, NC</li>
              <li>South Raleigh, NC</li>
            </ul>
            <div className="mt-6">
              <a href="#" className="inline-flex items-center gap-2 text-brand-teal font-medium hover:text-white transition-colors">
                View Google Business Profile &rarr;
              </a>
            </div>
          </div>

        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Gia's Cleaning Services. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
