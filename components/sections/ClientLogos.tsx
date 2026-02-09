import React from 'react';

const ClientLogos: React.FC = () => {
  const logos = [
    { name: 'Expandi', color: 'bg-white' },
    { name: 'Grin', color: 'bg-gray-200' },
    { name: 'Keragon', color: 'bg-gray-300' },
    { name: 'Qwirl', color: 'bg-gray-100' },
    { name: 'AirOps', color: 'bg-white' },
    { name: 'Pacaso', color: 'bg-gray-200' },
    { name: 'Aircall', color: 'bg-gray-300' },
    { name: 'Hemlane', color: 'bg-gray-100' },
    { name: 'Teikametrics', color: 'bg-white' },
    { name: 'Tango', color: 'bg-gray-200' },
  ];

  return (
    <section className="py-12 border-y border-white/5 bg-background/50 overflow-hidden">
      <div className="container mx-auto px-6 mb-8 text-center">
        <p className="text-sm font-medium text-gray-500 uppercase tracking-widest">GTM Teams that trust ColdIQ to grow their Pipelines</p>
      </div>
      
      {/* Row 1 - Right to Left */}
      <div className="relative flex overflow-hidden group mb-8">
        <div className="flex animate-marquee whitespace-nowrap gap-16 items-center">
          {[...logos, ...logos].map((logo, i) => (
            <div key={i} className="flex items-center gap-2 grayscale opacity-50 hover:opacity-100 hover:grayscale-0 transition-all duration-300 cursor-pointer">
              {/* Placeholder for Logo */}
              <div className="w-32 h-10 bg-white/10 rounded flex items-center justify-center">
                 <span className="text-xs text-gray-400 font-bold">{logo.name}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

       {/* Row 2 - Left to Right */}
       <div className="relative flex overflow-hidden group">
        <div className="flex animate-marquee-reverse whitespace-nowrap gap-16 items-center">
          {[...logos.reverse(), ...logos].map((logo, i) => (
            <div key={i} className="flex items-center gap-2 grayscale opacity-50 hover:opacity-100 hover:grayscale-0 transition-all duration-300 cursor-pointer">
              {/* Placeholder for Logo */}
               <div className="w-32 h-10 bg-white/10 rounded flex items-center justify-center">
                 <span className="text-xs text-gray-400 font-bold">{logo.name}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClientLogos;