import React from 'react';
import Button from '../ui/Button';

const CTAFooter: React.FC = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-5xl relative z-10">
        <div className="glass-card rounded-[3rem] p-12 md:p-24 text-center relative overflow-hidden shadow-2xl">
          {/* Decorative Gradient Blob */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] bg-[conic-gradient(at_top_right,_var(--tw-gradient-stops))] from-accent/10 via-purple-900/10 to-transparent blur-3xl rounded-full pointer-events-none animate-spin-slow"></div>
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent to-background/50 pointer-events-none"></div>

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/20 backdrop-blur-md rounded-full px-4 py-1.5 mb-8">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_10px_#22c55e]"></div>
              <span className="text-xs font-bold text-green-500 uppercase tracking-wider">Available to Hire</span>
            </div>

            <div className="flex justify-center -space-x-4 mb-8">
              {[1,2,3,4,5].map((i) => (
                <div key={i} className="w-16 h-16 rounded-full border-4 border-[#151515] overflow-hidden bg-gray-800 shadow-lg transform transition-transform hover:translate-y-[-5px] hover:z-20">
                  <img src={`https://picsum.photos/100/100?random=${i+20}`} alt="Team Member" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>

            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6 drop-shadow-xl">
              Let's <span className="text-accent drop-shadow-[0_0_15px_rgba(0,75,221,0.5)]">Get Started!</span>
            </h2>
            
            <p className="text-gray-300 max-w-xl mx-auto mb-10 text-lg leading-relaxed">
              Schedule a 30-minute call with ColdIQ leadership to learn how our outbound strategy helps generate qualified leads.
            </p>

            <form className="max-w-md mx-auto">
              <div className="flex flex-col gap-4">
                  <input 
                    type="email" 
                    placeholder="Enter your work email" 
                    className="w-full bg-black/20 border border-white/10 backdrop-blur-md rounded-xl py-4 px-6 text-white placeholder-gray-400 focus:outline-none focus:border-accent focus:bg-white/5 text-center transition-all shadow-inner"
                  />
                  <Button variant="primary" className="w-full rounded-xl py-4 text-lg shadow-[0_0_20px_rgba(0,75,221,0.3)] hover:shadow-[0_0_30px_rgba(0,75,221,0.5)]">
                    RECEIVE COLDIQ'S GTM PLAYBOOK
                  </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTAFooter;