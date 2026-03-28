import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Galeria = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    // Parallax or fade on videos
    gsap.fromTo(".gallery-video",
      { opacity: 0, scale: 0.9 },
      { 
        opacity: 1, scale: 1, duration: 1, stagger: 0.3, ease: "power2.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 60%",
        }
      }
    );
  }, []);

  return (
    <section ref={containerRef} className="py-24 bg-black w-full overflow-hidden">
      <div className="text-center mb-16 px-4">
        <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tight mb-4">
          Una mirada de cerca.
        </h2>
        <p className="text-gray-400 font-light text-xl">Instantes inolvidables, grabados para siempre.</p>
      </div>

      <div className="flex flex-wrap md:flex-nowrap gap-4 px-4 h-[60vh]">
        <div className="gallery-video w-full md:w-1/3 h-full rounded-2xl overflow-hidden relative">
          <video autoPlay muted loop playsInline className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity duration-500">
            <source src="https://assets.mixkit.co/videos/preview/mixkit-waves-coming-to-the-beach-5016-large.mp4" type="video/mp4" />
          </video>
        </div>
        <div className="gallery-video w-full md:w-1/3 h-full rounded-2xl overflow-hidden relative mt-0 md:-mt-8">
          <video autoPlay muted loop playsInline className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity duration-500">
            <source src="https://assets.mixkit.co/videos/preview/mixkit-palm-tree-in-front-of-the-sun-119-large.mp4" type="video/mp4" />
          </video>
        </div>
        <div className="gallery-video w-full md:w-1/3 h-full rounded-2xl overflow-hidden relative mt-0 md:mt-8">
          <video autoPlay muted loop playsInline className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity duration-500">
            <source src="https://assets.mixkit.co/videos/preview/mixkit-people-surfing-on-the-beach-4148-large.mp4" type="video/mp4" />
          </video>
        </div>
      </div>
    </section>
  );
};

export default Galeria;
