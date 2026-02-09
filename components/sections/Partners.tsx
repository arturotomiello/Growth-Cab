import React from 'react';

const Partners: React.FC = () => {
  return (
    <section className="py-20 bg-background border-t border-white/5">
      <div className="container mx-auto px-6 max-w-7xl text-center">
        <h2 className="text-2xl font-heading font-bold mb-12">
          Official partners of <span className="text-accent">ColdIQ</span>
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 opacity-50">
          {[1,2,3,4,5,6,7,8,9,10,11,12].map((i) => (
             <div key={i} className="h-12 bg-white/10 rounded-lg flex items-center justify-center">
               <span className="text-xs font-bold text-gray-500">PARTNER {i}</span>
             </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Partners;