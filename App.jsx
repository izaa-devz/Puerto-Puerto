import React, { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import CustomCursor from './components/CustomCursor';
import Hero from './components/Hero';
import Experience3D from './components/Experience3D';
import Teleferico from './components/Teleferico';
import Playas from './components/Playas';
import Cultura from './components/Cultura';
import Galeria from './components/Galeria';
import CTA from './components/CTA';

gsap.registerPlugin(ScrollTrigger);

function App() {
  
  useEffect(() => {
    // Basic smooth scroll setup could go here. For simplicity and performance, native scroll with GSAP ScrollTrigger is used.
    ScrollTrigger.refresh();
  }, []);

  return (
    <div className="bg-white min-h-screen">
      <CustomCursor />
      
      <main>
        <Hero />
        <Experience3D />
        <Teleferico />
        <Playas />
        <Cultura />
        <Galeria />
        <CTA />
      </main>
    </div>
  );
}

export default App;
