import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const FAQItem: React.FC<{ question: string, answer: string }> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-white/10 last:border-0">
      <button 
        className="w-full py-6 flex items-center justify-between text-left hover:text-accent transition-colors group"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="text-lg font-bold pr-8 text-white group-hover:text-accent transition-colors">{question}</span>
        {isOpen ? <ChevronUp className="text-accent drop-shadow-[0_0_8px_rgba(0,75,221,0.8)]" /> : <ChevronDown className="text-gray-500 group-hover:text-white" />}
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-96 pb-6 opacity-100' : 'max-h-0 opacity-0'}`}>
        <p className="text-gray-400 leading-relaxed pl-2 border-l-2 border-accent/30">
          {answer}
        </p>
      </div>
    </div>
  );
};

const FAQ: React.FC = () => {
  const faqs = [
    { question: "How quickly can you launch a campaign?", answer: "From contract signing, count 2 weeks before first campaign live. Weeks 1-2 for infrastructure, warming up, and list building." },
    { question: "How do you protect my domain reputation?", answer: "We create secondary domains that redirect to yours. We never use your primary domain for cold outreach." },
    { question: "What visibility do I have on the process?", answer: "You approve all drafts and prospect lists before we send anything." },
    { question: "What is the pricing model?", answer: "Monthly retainer. Initial 3-month commitment, then month-to-month." },
    { question: "Are there any hidden costs?", answer: "No hidden costs. We provide full access to a client portal with all metrics." },
  ];

  return (
    <section className="py-24 relative overflow-hidden">
       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/5 rounded-full blur-[100px] -z-10 pointer-events-none"></div>

      <div className="container mx-auto px-6 max-w-3xl relative z-10">
        <h2 className="font-heading text-4xl font-bold text-center mb-16 drop-shadow-lg">
          Frequently asked <span className="text-accent">questions</span>
        </h2>
        <div className="glass-card rounded-3xl p-8">
          {faqs.map((f, i) => (
            <FAQItem key={i} {...f} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;