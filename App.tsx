import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/sections/Hero';
import ClientLogos from './components/sections/ClientLogos';
import ThreeWays from './components/sections/ThreeWays';
import CaseStudyHighlight from './components/sections/CaseStudyHighlight';
import VideoTestimonials from './components/sections/VideoTestimonials';
import WhyUs from './components/sections/WhyUs';
import Timeline from './components/sections/Timeline';
import BigTestimonial from './components/sections/BigTestimonial';
import AroundTheWorld from './components/sections/AroundTheWorld';
import Partners from './components/sections/Partners';
import FAQ from './components/sections/FAQ';
import CTAFooter from './components/sections/CTAFooter';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="font-sans antialiased text-textPrimary bg-background min-h-screen selection:bg-accent selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <ClientLogos />
        <ThreeWays />
        <CaseStudyHighlight />
        <VideoTestimonials />
        <WhyUs />
        <Timeline />
        <BigTestimonial />
        <AroundTheWorld />
        <Partners />
        <FAQ />
        <CTAFooter />
      </main>
      <Footer />
    </div>
  );
};

export default App;