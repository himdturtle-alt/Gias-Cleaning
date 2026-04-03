import React, { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

export function Testimonials() {
  const reviews = [
    {
      id: 1,
      name: 'Sarah M.',
      location: 'Holly Springs, NC',
      text: "Gia's Cleaning Services is phenomenal! They did a deep clean on our new home before we moved in, and it sparkled. The team was professional, on time, and very thorough. Highly recommend to anyone in the area.",
    },
    {
      id: 2,
      name: 'David L.',
      location: 'Fuquay-Varina, NC',
      text: "We've been using them for bi-weekly cleanings for over a year now. It's such a relief to come home to a clean house on Fridays. They are trustworthy and always do a fantastic job with our dog's hair!",
    },
    {
      id: 3,
      name: 'Emily R.',
      location: 'Apex, NC',
      text: "I hired Gia's team for a post-construction clean after our kitchen remodel. There was dust everywhere! They managed to get every speck of dust out of the house. Incredible attention to detail.",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextReview = () => {
    setCurrentIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
  };

  const prevReview = () => {
    setCurrentIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  return (
    <section id="reviews" className="py-20 bg-brand-teal text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-teal-100 font-bold tracking-wider uppercase text-sm mb-3">Client Reviews</h2>
          <h3 className="text-3xl md:text-4xl font-heading font-bold mb-6">
            Loved by Wake County Homeowners
          </h3>
        </div>

        <div className="max-w-4xl mx-auto relative">
          <Quote className="absolute -top-10 -left-6 w-24 h-24 text-teal-700/30 rotate-180 z-0" />
          
          <div className="relative z-10 bg-white text-gray-900 rounded-2xl p-8 md:p-12 shadow-xl">
            <div className="flex text-yellow-400 mb-6">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-current" />
              ))}
            </div>
            
            <p className="text-xl md:text-2xl font-medium leading-relaxed mb-8 text-gray-800">
              "{reviews[currentIndex].text}"
            </p>
            
            <div className="flex items-center justify-between">
              <div>
                <p className="font-heading font-bold text-lg">{reviews[currentIndex].name}</p>
                <p className="text-gray-500">{reviews[currentIndex].location}</p>
              </div>
              
              <div className="flex gap-2">
                <button 
                  onClick={prevReview}
                  className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-brand-teal hover:text-white transition-colors"
                  aria-label="Previous review"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button 
                  onClick={nextReview}
                  className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-brand-teal hover:text-white transition-colors"
                  aria-label="Next review"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>
            </div>
          </div>
          
          <div className="flex justify-center gap-2 mt-8">
            {reviews.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentIndex ? 'bg-white' : 'bg-teal-700'
                }`}
                aria-label={`Go to review ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
