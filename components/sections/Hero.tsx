import React from 'react';
import Button from '../ui/Button';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden selection:bg-accent/30">
      {/* Dynamic Background Blobs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[128px] animate-blob"></div>
        <div className="absolute top-[20%] right-[-10%] w-[400px] h-[400px] bg-accent/20 rounded-full blur-[128px] animate-blob" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-[-10%] left-[20%] w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[128px] animate-blob" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="container mx-auto px-6 max-w-7xl text-center relative z-10">
        
        {/* Top Notification Element */}
        <div className="flex flex-col items-center gap-4 mb-8 animate-float">
            <a href="#" className="group inline-flex items-center gap-2 bg-[#1a1a1a]/80 backdrop-blur-md border border-white/10 rounded-full pr-4 pl-1 py-1 transition-all hover:scale-105 hover:border-accent/50 shadow-lg">
                <span className="bg-accent text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full shadow-[0_0_10px_rgba(0,75,221,0.5)]">New</span>
                <span className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors">Log in &gt;</span>
            </a>
            <p className="text-gray-400 font-medium tracking-wider uppercase text-xs md:text-sm drop-shadow-md">
                #1 BDR outsourcing & sales advisory company in US & EU
            </p>
        </div>

        {/* Headline */}
        <h1 className="font-heading font-extrabold text-5xl md:text-7xl lg:text-[90px] leading-[1.05] mb-8 tracking-tight drop-shadow-2xl">
          Convert cold audience <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-400">to consistent revenue</span>
        </h1>

        {/* Subhead */}
        <p className="text-lg md:text-2xl text-gray-300 mb-12 max-w-2xl mx-auto font-light leading-relaxed drop-shadow-lg">
          Get sales calls on demand & max new deals with advanced sales processes.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-5 mb-16">
            <Button variant="primary" size="lg" className="!rounded-full px-10 py-4 text-lg font-semibold shadow-[0_0_25px_rgba(0,75,221,0.4)] hover:shadow-[0_0_40px_rgba(0,75,221,0.6)] hover:-translate-y-1 w-full md:w-auto">
                Apply to GC
            </Button>
            <Button variant="secondary" size="lg" className="!rounded-full px-10 py-4 text-lg font-semibold bg-[#232323]/80 backdrop-blur-md border border-white/5 hover:bg-[#2a2a2a] w-full md:w-auto">
                Learn more
            </Button>
        </div>

        {/* Social Proof / Avatars */}
        <div className="flex flex-col items-center gap-4 animate-float" style={{ animationDelay: '1.5s' }}>
            <div className="flex -space-x-4 hover:space-x-1 transition-all duration-300">
                {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="w-12 h-12 rounded-full border-2 border-[#0A0A0A] overflow-hidden shadow-lg transform transition-transform hover:scale-110 hover:z-10">
                        <img src={`https://picsum.photos/100/100?random=${i + 80}`} alt="User" className="w-full h-full object-cover" />
                    </div>
                ))}
            </div>
            <p className="text-sm text-gray-400 font-medium">Join 100+ B2B companies</p>
        </div>
      </div>
    </section>
  );
};

export default Hero;