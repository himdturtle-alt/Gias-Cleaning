import React from 'react';
import { Sparkles, Droplets, Home, HardHat, ArrowRight } from 'lucide-react';

export function Services() {
  const services = [
    {
      title: 'Regular Cleaning',
      description: 'Keep your home consistently fresh with weekly, bi-weekly, or monthly maintenance cleaning.',
      icon: <Sparkles className="w-8 h-8 text-brand-teal" />,
      image: 'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?q=80&w=1974&auto=format&fit=crop',
    },
    {
      title: 'Deep Cleaning',
      description: 'A thorough top-to-bottom clean, perfect for spring cleaning or preparing for special events.',
      icon: <Droplets className="w-8 h-8 text-brand-teal" />,
      image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=2070&auto=format&fit=crop',
    },
    {
      title: 'Move-in / Move-out',
      description: 'Ensure you get your deposit back or step into a spotless new home with our detailed turnover service.',
      icon: <Home className="w-8 h-8 text-brand-teal" />,
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop',
    },
    {
      title: 'Post-Construction',
      description: 'We remove the dust and debris after your renovation so you can enjoy your newly updated space.',
      icon: <HardHat className="w-8 h-8 text-brand-teal" />,
      image: 'https://images.unsplash.com/photo-1504307651254-35680f356f58?q=80&w=2070&auto=format&fit=crop',
    },
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-brand-teal font-bold tracking-wider uppercase text-sm mb-3">Our Services</h2>
          <h3 className="text-3xl md:text-4xl font-heading font-bold text-gray-900 mb-6">
            Professional Cleaning for Every Need
          </h3>
          <p className="text-lg text-gray-600">
            From routine upkeep to deep cleaning transformations, we use eco-friendly products and proven techniques to make your home shine.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 group border border-gray-100">
              <div className="h-48 overflow-hidden relative">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 to-transparent"></div>
                <div className="absolute bottom-4 left-4 bg-white p-2 rounded-lg shadow-md">
                  {service.icon}
                </div>
              </div>
              <div className="p-6">
                <h4 className="text-xl font-heading font-bold text-gray-900 mb-3">{service.title}</h4>
                <p className="text-gray-600 mb-6 line-clamp-3">{service.description}</p>
                <a href="#quote" className="inline-flex items-center gap-2 text-brand-teal font-semibold hover:text-brand-teal-dark transition-colors">
                  Get Pricing <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
