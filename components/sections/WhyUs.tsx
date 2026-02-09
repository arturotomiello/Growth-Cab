import React from 'react';
import { Layers, Database, Zap, Layout, Target, PieChart } from 'lucide-react';

const FeatureItem: React.FC<{ icon: any, title: string, desc: string }> = ({ icon: Icon, title, desc }) => (
  <div className="p-8 border-l border-white/5 hover:bg-white/5 transition-colors duration-300 first:border-l-0 md:[&:nth-child(3n+1)]:border-l-0 relative group">
    <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
    <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mb-6 border border-accent/20 shadow-[0_0_15px_rgba(0,75,221,0.1)] group-hover:scale-110 transition-transform duration-300">
      <Icon className="w-6 h-6 text-accent group-hover:text-blue-300 transition-colors" />
    </div>
    <h3 className="text-xl font-heading font-bold mb-3 text-white group-hover:text-accent transition-colors">{title}</h3>
    <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
  </div>
);

const WhyUs: React.FC = () => {
  const features = [
    { icon: Layers, title: "GTM Flywheel Integration", desc: "30M+ organic LinkedIn views. Millions spent profitably on ads & 10,000s prospecting meetings booked." },
    { icon: Layout, title: "Clay Implementation", desc: "We're only 1 of 4 Elite Studio Clay Experts. This is the highest tier within Clay's partner program." },
    { icon: Zap, title: "Cutting-Edge Tech Stack", desc: "We're constantly monitoring the best GTM Technology. With ColdIQ you're always using the most advanced software." },
    { icon: Target, title: "Speed-to-Market", desc: "No need to wait 6 weeks to launch. Your first campaign is ready to go 2 weeks after signing." },
    { icon: Database, title: "Precise Data", desc: "We believe in tight ICP definition, accurate sourcing & clean data enrichment. So we use 10+ software just for this." },
    { icon: PieChart, title: "Full-Transparency Reporting", desc: "You get weekly live dashboards with granular metrics: deliverability, engagement, pipeline, infrastructure health & more." },
  ];

  return (
    <section className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0F0F0F] to-background pointer-events-none -z-10"></div>
      
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl md:text-5xl font-bold">
            <span className="text-gray-500 block text-2xl mb-2 font-normal">Where we shine and helped</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">500+ GTM teams with</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 glass-card rounded-3xl overflow-hidden">
          {features.map((f, i) => (
            <FeatureItem key={i} {...f} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyUs;