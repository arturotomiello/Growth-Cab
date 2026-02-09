import React, { useState, useEffect } from 'react';
import Button from './ui/Button';
import { Menu, X, ChevronDown } from 'lucide-react';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'glass-strong py-4' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <a href="/" className="text-2xl font-heading font-bold tracking-tighter text-white flex items-center gap-2">
              <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(0,75,221,0.5)]">
                <span className="text-white text-lg font-bold">C</span>
              </div>
              ColdIQ
            </a>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#" className="text-sm font-medium text-gray-300 hover:text-white transition-colors hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]">Agency</a>
            
            <div className="relative group">
              <button className="flex items-center gap-1 text-sm font-medium text-gray-300 hover:text-white transition-colors py-2 hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]">
                Tools <ChevronDown size={14} />
              </button>
              <div className="absolute top-full left-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0">
                <div className="glass-card rounded-xl p-4 w-64 shadow-2xl">
                   <div className="flex flex-col gap-2">
                     {['Free GTM Tools', 'Tech Stacks', 'AI Sales Tools', 'Data Sources'].map((item) => (
                       <a key={item} href="#" className="block p-2 rounded-lg hover:bg-white/5 text-sm text-gray-300 hover:text-white transition-colors">{item}</a>
                     ))}
                   </div>
                </div>
              </div>
            </div>

            <div className="relative group">
              <button className="flex items-center gap-1 text-sm font-medium text-gray-300 hover:text-white transition-colors py-2 hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]">
                Education <ChevronDown size={14} />
              </button>
              <div className="absolute top-full left-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0">
                <div className="glass-card rounded-xl p-4 w-64 shadow-2xl">
                   <div className="flex flex-col gap-2">
                     {['Accelerator', 'Case Studies', 'Blog', 'Newsletter'].map((item) => (
                       <a key={item} href="#" className="block p-2 rounded-lg hover:bg-white/5 text-sm text-gray-300 hover:text-white transition-colors">{item}</a>
                     ))}
                   </div>
                </div>
              </div>
            </div>
          </div>

          <div className="hidden md:block">
            <Button variant="primary" size="sm" className="shadow-[0_0_15px_rgba(0,75,221,0.4)] hover:shadow-[0_0_25px_rgba(0,75,221,0.6)] transition-shadow duration-300">Get In Touch</Button>
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden">
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-white">
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 glass-strong border-b border-white/10 p-6 flex flex-col gap-4 shadow-2xl h-screen backdrop-blur-xl">
          <a href="#" className="text-lg font-medium text-gray-300">Agency</a>
          <a href="#" className="text-lg font-medium text-gray-300">Tools</a>
          <a href="#" className="text-lg font-medium text-gray-300">Education</a>
          <Button variant="primary" className="w-full mt-4">Get In Touch</Button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;