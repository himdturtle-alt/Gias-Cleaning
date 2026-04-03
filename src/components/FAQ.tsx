import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export function FAQ() {
  const faqs = [
    {
      question: "Do I need to be home during the cleaning?",
      answer: "No, you do not need to be home. Many of our clients provide us with a spare key, garage code, or door code. We are fully insured and bonded for your peace of mind."
    },
    {
      question: "What cleaning products do you use?",
      answer: "We use high-quality, eco-friendly cleaning products that are safe for your family and pets. If you have specific product preferences or allergies, please let us know and we can accommodate."
    },
    {
      question: "How do I pay for the service?",
      answer: "We accept all major credit cards, Zelle, and Venmo. Payment is typically processed on the day of your cleaning service."
    },
    {
      question: "What is your cancellation policy?",
      answer: "We require a 48-hour notice for cancellations or rescheduling. Cancellations made with less than 48 hours notice may be subject to a cancellation fee."
    },
    {
      question: "Do I need to provide cleaning supplies or equipment?",
      answer: "No, our team arrives fully equipped with all necessary cleaning supplies, vacuums, and mops. However, if you prefer we use your specific vacuum or a certain product, we are happy to do so."
    }
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-brand-teal font-bold tracking-wider uppercase text-sm mb-3">Questions?</h2>
          <h3 className="text-3xl md:text-4xl font-heading font-bold text-gray-900">
            Frequently Asked Questions
          </h3>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className={`bg-white rounded-xl border transition-all duration-200 ${
                openIndex === index ? 'border-brand-teal shadow-md' : 'border-gray-200 hover:border-brand-teal/50'
              }`}
            >
              <button
                className="w-full px-6 py-5 text-left flex justify-between items-center focus:outline-none"
                onClick={() => toggleFaq(index)}
                aria-expanded={openIndex === index}
              >
                <span className="font-heading font-semibold text-gray-900 pr-8">{faq.question}</span>
                {openIndex === index ? (
                  <ChevronUp className="w-5 h-5 text-brand-teal flex-shrink-0" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
                )}
              </button>
              
              <div 
                className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === index ? 'max-h-48 pb-5 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
