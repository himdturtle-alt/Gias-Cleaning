import React from 'react';
import { MousePointerClick, Sparkles, Coffee } from 'lucide-react';

export function HowItWorks() {
  const steps = [
    {
      title: 'Book Online',
      description: 'Fill out our quick form to get a free quote and choose a time that works for you.',
      icon: <MousePointerClick className="w-10 h-10 text-brand-teal" />,
    },
    {
      title: 'We Clean',
      description: 'Our vetted, insured professionals arrive on time with all necessary eco-friendly supplies.',
      icon: <Sparkles className="w-10 h-10 text-brand-teal" />,
    },
    {
      title: 'You Relax',
      description: 'Come home to a spotless, fresh-smelling house and enjoy your free time.',
      icon: <Coffee className="w-10 h-10 text-brand-teal" />,
    },
  ];

  return (
    <section id="how-it-works" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-brand-teal font-bold tracking-wider uppercase text-sm mb-3">Simple Process</h2>
          <h3 className="text-3xl md:text-4xl font-heading font-bold text-gray-900 mb-6">
            How It Works
          </h3>
          <p className="text-lg text-gray-600">
            Getting your home professionally cleaned shouldn't be a chore. We've made our process as simple and seamless as possible.
          </p>
        </div>

        <div className="relative">
          {/* Connecting line for desktop */}
          <div className="hidden md:block absolute top-1/2 left-[10%] right-[10%] h-0.5 bg-gray-100 -translate-y-1/2 z-0"></div>
          
          <div className="grid md:grid-cols-3 gap-12 relative z-10">
            {steps.map((step, index) => (
              <div key={index} className="flex flex-col items-center text-center">
                <div className="w-24 h-24 bg-teal-50 rounded-full flex items-center justify-center mb-6 shadow-sm border border-teal-100 relative">
                  {step.icon}
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-brand-teal text-white rounded-full flex items-center justify-center font-bold text-sm border-2 border-white">
                    {index + 1}
                  </div>
                </div>
                <h4 className="text-xl font-heading font-bold text-gray-900 mb-3">{step.title}</h4>
                <p className="text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 text-center">
          <a
            href="#quote"
            className="inline-block bg-brand-teal hover:bg-brand-teal-dark text-white px-8 py-4 rounded-full font-medium text-lg transition-colors shadow-md"
          >
            Book a Cleaning Today
          </a>
        </div>
      </div>
    </section>
  );
}
