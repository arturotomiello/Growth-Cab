import React from 'react';
import { Send, BarChart2, PenTool } from 'lucide-react';
import Button from '../ui/Button';

const ThreeWays: React.FC = () => {
  const items = [
    {
      icon: <Send className="w-6 h-6 text-accent" />,
      title: "Outbound",
      desc: "We run personalized prospecting campaigns that flood your calendar with qualified leads.",
      img: "https://picsum.photos/400/300?random=1"
    },
    {
      icon: <BarChart2 className="w-6 h-6 text-accent" />,
      title: "LinkedIn Ads",
      desc: "We run ABM campaigns that turn cold accounts into sales-ready opportunities.",
      img: "https://picsum.photos/400/300?random=2"
    },
    {
      icon: <PenTool className="w-6 h-6 text-accent" />,
      title: "LinkedIn Content",
      desc: "We publish high-performing content pieces that educate your target on your offering.",
      img: "https://picsum.photos/400/300?random=3"
    }
  ];

  return (
    <section className="py-24 relative overflow-hidden">
       {/* Background Elements */}
       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-900/10 via-background to-background -z-10"></div>
       <div className="absolute top-20 right-0 w-96 h-96 bg-accent/10 rounded-full blur-[100px] animate-blob -z-10"></div>
       <div className="absolute bottom-20 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-[100px] animate-blob -z-10" style={{animationDelay: '3s'}}></div>

      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-16 relative z-10">
          <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4 drop-shadow-xl">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-purple-400 italic">3 ways we help you grow</span>
            <br />
            content, ads & outbound
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 relative z-10">
          {items.map((item, idx) => (
            <div key={idx} className="group glass-card rounded-3xl p-6 hover:bg-white/5 transition-all duration-500 hover:-translate-y-2">
              <div className="mb-6">
                <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors border border-white/5 shadow-inner">
                  {item.icon}
                </div>
                <h3 className="text-xl font-heading font-bold mb-2 text-white">{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
              <div className="rounded-2xl overflow-hidden h-48 bg-black/50 border border-white/5 relative">
                <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-50 z-10"></div>
                <img src={item.img} alt={item.title} className="w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center relative z-10">
            <form className="relative flex items-center max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="Enter your work email" 
              className="w-full bg-white/5 border border-white/10 backdrop-blur-md rounded-full py-4 pl-6 pr-40 text-white placeholder-gray-400 focus:outline-none focus:border-accent focus:bg-white/10 transition-all shadow-lg"
            />
            <div className="absolute right-1.5 top-1.5 bottom-1.5">
              <Button type="submit" variant="primary" className="h-full rounded-full text-sm px-6 shadow-lg shadow-accent/20">
                BOOK A CALL
              </Button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ThreeWays;