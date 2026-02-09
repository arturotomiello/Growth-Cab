import React from 'react';

const BigTestimonial: React.FC = () => {
  return (
    <section className="py-24 bg-[#0F0F0F]">
      <div className="container mx-auto px-6 max-w-4xl text-center">
        <h2 className="font-heading text-3xl md:text-5xl font-bold leading-tight mb-8">
          "ColdIQ became our <span className="text-accent">#1 outbound growth engine</span> outperforming every paid channel we tried."
        </h2>
        {/* Placeholder for Senja embed or similar */}
        <div className="w-full h-64 bg-[#151515] rounded-3xl border border-white/5 flex items-center justify-center">
           <span className="text-gray-600">Dynamic Testimonial Embed Widget Placeholder</span>
        </div>
      </div>
    </section>
  );
};

export default BigTestimonial;