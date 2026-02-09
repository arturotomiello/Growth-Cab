import React from 'react';

const TimelineStep = ({ step, title, desc, align = 'left' }: { step: string, title: string, desc: string, align?: 'left' | 'right' }) => (
  <div className={`relative flex items-center justify-between md:justify-center group ${align === 'left' ? 'flex-row-reverse' : ''}`}>
    
    {/* Center Line Dot */}
    <div className="absolute left-0 md:left-1/2 -translate-x-1/2 w-4 h-4 bg-background border-2 border-accent rounded-full z-10 group-hover:scale-125 transition-transform duration-300 shadow-[0_0_10px_rgba(0,75,221,0.8)]"></div>
    
    {/* Spacer for desktop alignment */}
    <div className="hidden md:block w-1/2"></div>
    
    {/* Content Card */}
    <div className={`w-full md:w-5/12 pl-8 md:pl-0 ${align === 'left' ? 'md:pr-12 md:text-right' : 'md:pl-12 md:text-left'}`}>
      <div className="glass-card p-6 rounded-2xl hover:bg-white/5 hover:border-accent/30 transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,75,221,0.15)] group-hover:-translate-y-1">
        <span className="text-accent font-bold text-sm tracking-widest uppercase mb-2 block drop-shadow-md">{step}</span>
        <h3 className="text-xl font-bold font-heading mb-3 text-white">{title}</h3>
        <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
      </div>
    </div>
  </div>
);

const Timeline: React.FC = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-px h-full bg-gradient-to-b from-transparent via-accent/50 to-transparent blur-md"></div>

      <div className="container mx-auto px-6 max-w-5xl relative z-10">
        <div className="text-center mb-20">
           <h2 className="font-heading text-4xl md:text-5xl font-bold">
            <span className="text-accent block text-2xl mb-2 italic drop-shadow-[0_0_10px_rgba(0,75,221,0.3)]">Your results timeline</span>
            what happens after onboarding
          </h2>
        </div>

        <div className="relative space-y-12 md:space-y-24">
           {/* Center Line */}
           <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/20 to-transparent -translate-x-1/2"></div>

           <TimelineStep 
             step="Week 1 & 2"
             title="Define & Setup"
             desc="We align on your ICP, map your accounts, build your messaging, and connect the tools. By the end of Week 2, every core system is live."
             align="left"
           />
           <TimelineStep 
             step="Weeks 3 & 4"
             title="Create & Launch"
             desc="We publish your first content sprint, launch ABM ads, and send the first outbound sequences to warm ICP contacts."
             align="right"
           />
           <TimelineStep 
             step="Month 2"
             title="Amplify & Convert"
             desc="Double down on winners. We scale the best content and ads, expand your target lists, and create automations."
             align="left"
           />
           <TimelineStep 
             step="Month 3"
             title="Learn & Scale"
             desc="Focus shifts to repeatability. We promote winning content into BOF ads and document everything into a playbook."
             align="right"
           />
           <TimelineStep 
             step="After Day 90"
             title="What Happens Next"
             desc="Flywheel Performance Review. If results are strong, we move into a 6-month strategic partnership to scale what works."
             align="left"
           />
        </div>
      </div>
    </section>
  );
};

export default Timeline;