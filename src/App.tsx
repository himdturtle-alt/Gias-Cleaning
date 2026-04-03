import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TrustBar } from './components/TrustBar';
import { Services } from './components/Services';
import { HowItWorks } from './components/HowItWorks';
import { BeforeAfterGallery } from './components/BeforeAfterGallery';
import { Testimonials } from './components/Testimonials';
import { MapSection } from './components/MapSection';
import { FAQ } from './components/FAQ';
import { ContactForm } from './components/ContactForm';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <Services />
        <HowItWorks />
        <BeforeAfterGallery />
        <Testimonials />
        <MapSection />
        <FAQ />
        <ContactForm />
      </main>
      <Footer />
      
      {/* Sticky Mobile CTA */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-200 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] z-50 flex gap-3">
        <a 
          href="tel:+19195550123" 
          className="flex-1 bg-gray-100 text-gray-800 font-bold py-3 px-4 rounded-lg text-center flex items-center justify-center gap-2"
        >
          Call Now
        </a>
        <a 
          href="#quote" 
          className="flex-1 bg-brand-teal text-white font-bold py-3 px-4 rounded-lg text-center flex items-center justify-center gap-2"
        >
          Book Now
        </a>
      </div>
    </div>
  );
}
