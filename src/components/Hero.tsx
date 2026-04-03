import React from 'react';
import { Star, ShieldCheck, Clock, Sparkles } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=2070&auto=format&fit=crop"
          alt="Clean, bright living room in Holly Springs"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/80 to-white/30 md:to-transparent"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-teal/10 text-brand-teal-dark font-medium text-sm mb-6 border border-brand-teal/20">
            <Sparkles className="w-4 h-4" />
            <span>Serving Holly Springs & Wake County</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-gray-900 leading-tight mb-6">
            Holly Springs' Most <span className="text-brand-teal">Trusted</span> Cleaners
          </h1>
          
          <p className="text-lg md:text-xl text-gray-700 mb-8 leading-relaxed">
            Come home to a spotless house. We provide reliable, thorough, and eco-friendly cleaning services tailored to your busy lifestyle.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 mb-10">
            <a
              href="#quote"
              className="bg-brand-teal hover:bg-brand-teal-dark text-white px-8 py-4 rounded-full font-medium text-lg transition-colors shadow-lg shadow-brand-teal/30 text-center flex items-center justify-center gap-2"
            >
              Get My Free Quote
            </a>
            <a
              href="tel:+19195550123"
              className="bg-white hover:bg-gray-50 text-gray-800 border border-gray-200 px-8 py-4 rounded-full font-medium text-lg transition-colors text-center flex items-center justify-center gap-2"
            >
              <Phone className="w-5 h-5 text-gray-500" />
              Call Gia Now
            </a>
          </div>

          {/* Trust Signals */}
          <div className="flex flex-wrap items-center gap-6 md:gap-8 text-sm font-medium text-gray-600">
            <div className="flex items-center gap-2">
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <span>5.0 Google Rating</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-brand-teal" />
              <span>Insured & Bonded</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-brand-teal" />
              <span>Flexible Scheduling</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Phone(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}
