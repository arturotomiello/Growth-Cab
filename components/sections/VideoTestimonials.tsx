import React from 'react';
import { Play } from 'lucide-react';

const TestimonialCard: React.FC<{ name: string, role: string, quote: string, img: string }> = ({ name, role, quote, img }) => (
  <div className="flex flex-col gap-4">
    <div className="aspect-video bg-[#1a1a1a] rounded-2xl border border-white/10 relative group overflow-hidden cursor-pointer">
      <img src={img} alt={name} className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity" />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
          <Play fill="white" className="text-white w-5 h-5 ml-1" />
        </div>
      </div>
    </div>
    <div>
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-full bg-gray-700 flex-shrink-0"></div>
        <div>
          <h4 className="font-bold text-sm leading-tight">{name}</h4>
          <p className="text-xs text-gray-500">{role}</p>
        </div>
      </div>
      <p className="text-sm text-gray-400 italic">"{quote}"</p>
    </div>
  </div>
);

const VideoTestimonials: React.FC = () => {
  const testimonials = [
    { name: 'Yee Lin Loke', role: 'Director @ Lyl Marketing', quote: "We got so many leads our client couldn't handle them!", img: "https://picsum.photos/400/225?random=10" },
    { name: 'Joe DeWulf', role: 'Co-Founder @ Novel', quote: "Consistently getting 5-8 leads per day.", img: "https://picsum.photos/400/225?random=11" },
    { name: 'Max Gowing', role: 'CEO @ Field Day', quote: "ColdIQ's knowledge of platforms is incredible.", img: "https://picsum.photos/400/225?random=12" },
    { name: 'Brian Ragone', role: 'CEO @ Puzzle', quote: "Zero to 77 leads a month.", img: "https://picsum.photos/400/225?random=13" },
    { name: 'Austin Evans', role: 'VP Sales @ Peoplelogic', quote: "Like having an in-house demand-gen team.", img: "https://picsum.photos/400/225?random=14" },
    { name: 'Jessie Litwin', role: 'Sales Consultant @ Hemlane', quote: "Connection rates above expectations.", img: "https://picsum.photos/400/225?random=15" },
  ];

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl md:text-5xl font-bold">
            <span className="text-gray-500 block text-2xl mb-2 font-normal">Don't take our word for it</span>
            Hear it from them
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {testimonials.map((t, i) => (
             <TestimonialCard key={i} {...t} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default VideoTestimonials;