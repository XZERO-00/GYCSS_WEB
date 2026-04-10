import React from 'react';
import Preloader from '../components/layout/Preloader';
import Hero from '../components/sections/Hero';
import About from '../components/sections/About';
import Features from '../components/sections/Features';
import InstallGuide from '../components/sections/InstallGuide';
import Footer from '../components/layout/Footer';

export default function Home() { 
  return (
    <main className="font-sans antialiased text-[#222222] bg-[#F5F5F5]">
      <Preloader />
      <Hero />
      <About />
      <Features />
      <InstallGuide />
      <Footer />
    </main>
  ); 
}
