import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const CTA = () => {
  const ctaRef = useRef(null);
  
  useEffect(() => {
    gsap.fromTo(ctaRef.current,
      { opacity: 0, y: 100 },
      {
        opacity: 1, y: 0, duration: 1.5, ease: "power3.out",
        scrollTrigger: {
          trigger: ctaRef.current,
          start: "top 80%",
        }
      }
    );
  }, []);

  return (
    <section className="py-40 bg-white flex flex-col items-center justify-center text-center px-4">
      <div ref={ctaRef} className="max-w-2xl">
        <h2 className="text-6xl md:text-8xl font-bold tracking-tighter text-gray-900 mb-8">
          Descubre Puerto Plata.
        </h2>
        
        <button className="group relative inline-flex items-center justify-center px-8 py-4 bg-ocean text-white font-medium rounded-full overflow-hidden transition-transform hover:scale-105 duration-300">
          <span className="relative z-10 transition-colors duration-300 group-hover:text-ocean-dark">Explorar Más</span>
          <div className="absolute inset-0 h-full w-full opacity-0 group-hover:opacity-100 bg-sand transition-opacity duration-300 ease-out"></div>
        </button>
      </div>

      <footer className="mt-32 text-gray-400 text-sm font-light">
        © 2026 Experiencia Puerto Plata. La novia del Atlántico.
      </footer>
    </section>
  );
};

export default CTA;
