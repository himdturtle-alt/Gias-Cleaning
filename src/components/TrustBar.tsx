import React from 'react';

export function TrustBar() {
  const stats = [
    { label: 'Years in Business', value: '5+' },
    { label: 'Homes Cleaned', value: '2,500+' },
    { label: 'Google Rating', value: '5.0' },
    { label: 'Background Checked', value: '100%' },
  ];

  return (
    <section className="bg-brand-teal text-white py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-white/20">
          {stats.map((stat, index) => (
            <div key={index} className="flex flex-col items-center justify-center">
              <span className="text-3xl md:text-4xl font-heading font-bold mb-2">
                {stat.value}
              </span>
              <span className="text-sm md:text-base text-teal-50 font-medium uppercase tracking-wider">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
