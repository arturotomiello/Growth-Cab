import React from 'react';

const ReviewCard: React.FC<{ name: string, role: string, text: string }> = ({ name, role, text }) => (
  <div className="glass-card p-6 rounded-2xl text-sm hover:bg-white/5 transition-colors break-inside-avoid mb-6 hover:shadow-[0_0_20px_rgba(0,0,0,0.2)]">
    <div className="flex items-center gap-3 mb-4">
      <div className="w-8 h-8 bg-gradient-to-br from-gray-700 to-gray-800 rounded-full border border-white/10"></div>
      <div>
        <p className="font-bold text-white">{name}</p>
        <p className="text-xs text-gray-500">{role}</p>
      </div>
    </div>
    <p className="text-gray-300 leading-relaxed italic">"{text}"</p>
  </div>
);

const AroundTheWorld: React.FC = () => {
  const reviews = [
    { name: "Yee Lin Loke", role: "Director at Lyl Marketing", text: "It's been the best collaboration. 80+ positive leads over a month." },
    { name: "Endri E.", role: "Founder at Deeta", text: "Always satisfied with the results. Looking forward to working together again!" },
    { name: "Alexandre Cosmao", role: "Founder at Recruitiv", text: "Practical, simple, and effective approach. Results arrived quickly." },
    { name: "Romain Warnotte", role: "Founder at Emotionless", text: "I wish I reached out earlier. Time and money would have been saved." },
    { name: "Brian Ragone", role: "CEO at Puzzle", text: "Went from zero foundations to driving about 77 leads." },
    { name: "Austin Evans", role: "VP Sales at Peoplelogic", text: "Generated 100 leads per month with strong response-to-meeting conversion." },
    { name: "Shaazia Ebrahim", role: "Head of Marketing", text: "Very useful to dig deep into our target ICP. Bringing in about 4 leads a week." },
    { name: "Alexy Joven", role: "Co-Founder at Modjo", text: "ColdIQ taught me B2B lead gen. It's a skillset for life." },
    { name: "Ben Rey", role: "CRO at Teikametrics", text: "Closed around 360k of annualized contract in the first 90 days." },
  ];

  return (
    <section className="py-24 bg-transparent relative">
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_bottom,_var(--tw-gradient-stops))] from-blue-900/10 to-transparent -z-10"></div>
      
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {reviews.map((r, i) => (
            <ReviewCard key={i} {...r} />
          ))}
        </div>
        
        <div className="text-center mt-12">
           <button className="glass px-8 py-4 rounded-full font-bold hover:bg-white/10 transition-all hover:scale-105 shadow-lg">
             EXPLORE SUCCESS STORIES
           </button>
        </div>
      </div>
    </section>
  );
};

export default AroundTheWorld;