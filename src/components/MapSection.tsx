import React from 'react';
import { MapPin } from 'lucide-react';

export function MapSection() {
  const areas = ['Holly Springs', 'Fuquay-Varina', 'Apex', 'Cary', 'South Raleigh'];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-brand-teal font-bold tracking-wider uppercase text-sm mb-3">Service Area</h2>
            <h3 className="text-3xl md:text-4xl font-heading font-bold text-gray-900 mb-6">
              Proudly Serving Wake County
            </h3>
            <p className="text-lg text-gray-600 mb-8">
              Based right here in Holly Springs, NC, we provide top-tier cleaning services to our neighbors and surrounding communities. We're local, reliable, and always nearby when you need us.
            </p>
            
            <div className="grid grid-cols-2 gap-4 mb-8">
              {areas.map((area, index) => (
                <div key={index} className="flex items-center gap-2 text-gray-700 font-medium">
                  <MapPin className="w-5 h-5 text-brand-teal" />
                  {area}
                </div>
              ))}
            </div>
            
            <div className="bg-brand-teal/5 border border-brand-teal/20 rounded-xl p-6">
              <h4 className="font-heading font-bold text-gray-900 mb-2">Not sure if we cover your area?</h4>
              <p className="text-gray-600 mb-4">Give us a call and we'll let you know if we can help!</p>
              <a href="tel:+19195550123" className="text-brand-teal font-bold hover:underline">
                (919) 555-0123
              </a>
            </div>
          </div>
          
          <div className="h-[400px] rounded-2xl overflow-hidden shadow-lg border border-gray-100 relative bg-gray-100 flex items-center justify-center">
            {/* Placeholder for actual Google Map iframe */}
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2074&auto=format&fit=crop')] bg-cover bg-center opacity-40 mix-blend-luminosity"></div>
            <div className="relative z-10 text-center p-6 bg-white/90 backdrop-blur-sm rounded-xl shadow-md border border-white/50">
              <MapPin className="w-12 h-12 text-brand-teal mx-auto mb-3" />
              <h4 className="font-heading font-bold text-xl text-gray-900 mb-1">Holly Springs, NC</h4>
              <p className="text-gray-600">And surrounding areas</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
