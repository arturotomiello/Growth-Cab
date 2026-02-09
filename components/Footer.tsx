import React from 'react';
import { Mail, Linkedin, Youtube, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0A0A0A] border-t border-white/5 py-16 text-sm">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-1">
             <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center mb-6">
                <span className="text-white font-bold text-xl">C</span>
             </div>
             <p className="text-gray-500 mb-6 max-w-xs">
               All there is to know about the latest prospecting techniques
             </p>
             <div className="bg-[#151515] p-1.5 rounded-full inline-flex">
                <input type="email" placeholder="Get tips in your Inbox" className="bg-transparent pl-4 pr-2 text-white text-xs focus:outline-none w-40" />
                <button className="bg-accent text-white px-4 py-2 rounded-full text-xs font-bold hover:bg-blue-600 transition-colors">SUBSCRIBE</button>
             </div>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4">Growth</h4>
            <div className="flex flex-col gap-3 text-gray-500">
              <a href="#" className="hover:text-accent transition-colors">Agency</a>
              <a href="#" className="hover:text-accent transition-colors">Accelerator Program</a>
              <a href="#" className="hover:text-accent transition-colors">Inboxes</a>
              <a href="#" className="hover:text-accent transition-colors">Grow your revenue</a>
            </div>
            <h4 className="font-bold text-white mt-8 mb-4">Resources</h4>
             <div className="flex flex-col gap-3 text-gray-500">
              <a href="#" className="hover:text-accent transition-colors">Tech Stack</a>
              <a href="#" className="hover:text-accent transition-colors">Case Studies</a>
              <a href="#" className="hover:text-accent transition-colors">Blog</a>
            </div>
          </div>

          <div>
             <h4 className="font-bold text-white mb-4">GTM Tools</h4>
            <div className="flex flex-col gap-3 text-gray-500">
              <a href="#" className="hover:text-accent transition-colors">Free Tools</a>
              <a href="#" className="hover:text-accent transition-colors">Exclusive Deals</a>
              <a href="#" className="hover:text-accent transition-colors">AI Sales Tools</a>
              <a href="#" className="hover:text-accent transition-colors">LinkedIn Tools</a>
              <a href="#" className="hover:text-accent transition-colors">Data Sources</a>
            </div>
          </div>

           <div>
             <h4 className="font-bold text-white mb-4">Get In Touch</h4>
            <div className="flex flex-col gap-4">
              <a href="mailto:michel@coldiq.com" className="flex items-center gap-3 text-gray-500 hover:text-white group">
                <Mail className="w-5 h-5 group-hover:text-accent transition-colors" />
                michel@coldiq.com
              </a>
               <a href="#" className="flex items-center gap-3 text-gray-500 hover:text-white group">
                <Youtube className="w-5 h-5 group-hover:text-accent transition-colors" />
                @MichLieben
              </a>
               <a href="#" className="flex items-center gap-3 text-gray-500 hover:text-white group">
                <Linkedin className="w-5 h-5 group-hover:text-accent transition-colors" />
                Michel Lieben
              </a>
               <a href="#" className="flex items-center gap-3 text-gray-500 hover:text-white group">
                <Twitter className="w-5 h-5 group-hover:text-accent transition-colors" />
                @MichLieben
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-600 gap-4">
          <p>Copyright 2026 © ColdIQ LLC. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;