import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Cultura = () => {
  const containerRef = useRef(null);
  const textRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    // Fade and slide reveals
    gsap.fromTo(textRef.current.children, 
      { opacity: 0, x: -50 },
      { 
        opacity: 1, x: 0, stagger: 0.2, duration: 1, ease: "power2.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 70%",
        }
      }
    );

    gsap.fromTo(imageRef.current,
      { opacity: 0, x: 50, scale: 0.95 },
      {
        opacity: 1, x: 0, scale: 1, duration: 1.5, ease: "power2.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 70%",
        }
      }
    );
  }, []);

  return (
    <section ref={containerRef} className="py-32 px-8 md:px-24 bg-white flex flex-col md:flex-row items-center justify-between gap-16 overflow-hidden">
      <div ref={textRef} className="w-full md:w-1/2 max-w-lg">
        <h2 className="text-sm font-semibold tracking-widest text-tropical uppercase mb-4">
          Patrimonio
        </h2>
        <h3 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
          Donde empezó <br/>todo.
        </h3>
        <p className="text-lg text-gray-500 font-light mb-6">
          Fundada en los inicios del siglo XVI, Puerto Plata guarda entre sus calles victorianas la esencia de una época dorada. Desde la Fortaleza de San Felipe hasta sus pintorescas glorietas.
        </p>
        <div className="w-12 h-1 bg-gradient-to-r from-ocean to-tropical rounded-full"></div>
      </div>
      
      <div ref={imageRef} className="w-full md:w-1/2">
        <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl relative group">
          <div className="absolute inset-0 bg-transparent group-hover:bg-ocean/10 transition-colors duration-500 z-10" />
          <img 
            src="https://images.unsplash.com/photo-1549416878-b9ca95e17fd5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
            alt="Arquitectura Victoriana Puerto Plata" 
            className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-700"
          />
        </div>
      </div>
    </section>
  );
};

export default Cultura;
