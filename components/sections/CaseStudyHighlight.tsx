import React from 'react';
import Button from '../ui/Button';

const CaseStudyHighlight: React.FC = () => {
  return (
    <section className="py-20 relative">
      <div className="absolute right-0 top-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[100px] animate-blob -z-10"></div>
      
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="font-heading text-3xl md:text-5xl font-bold">
            <span className="text-gray-500 block text-2xl md:text-3xl mb-2 font-normal">Find out for yourself how we generate</span>
            <span className="bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-400">demand across the entire funnel</span>
          </h2>
        </div>

        <div className="glass-card rounded-3xl overflow-hidden grid md:grid-cols-2 shadow-[0_0_50px_rgba(0,0,0,0.3)]">
          <div className="p-8 md:p-16 flex flex-col justify-center relative z-10">
            <div className="w-16 h-16 bg-white rounded-xl shadow-xl flex items-center justify-center mb-8 rotate-3 hover:rotate-0 transition-transform duration-300">
               <span className="text-black font-extrabold text-2xl">A</span>
            </div>
            <h3 className="text-2xl md:text-3xl font-heading font-bold leading-tight mb-8 text-white drop-shadow-lg">
              How ColdIQ + AirOps Built $7.83M in Qualified Pipeline (and $1.52M Closed-Won) with a Full ABM Motion
            </h3>
            <div>
               <Button variant="secondary" className="bg-white text-black hover:bg-gray-200 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">Read Detailed Case Study</Button>
            </div>
          </div>
          <div className="bg-gradient-to-br from-[#1a1a1a]/50 to-[#0d0d0d]/50 flex items-center justify-center p-8 relative overflow-hidden backdrop-blur-md">
             {/* Abstract Funnel Graphic */}
             <div className="absolute inset-0 bg-accent/10 mix-blend-overlay"></div>
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-accent/20 rounded-full blur-[60px] animate-pulse"></div>
             <img src="https://picsum.photos/600/600" alt="Funnel Visualization" className="relative z-10 rounded-xl shadow-2xl border border-white/10 transform rotate-[-2deg] hover:rotate-0 hover:scale-105 transition-all duration-700" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default CaseStudyHighlight;