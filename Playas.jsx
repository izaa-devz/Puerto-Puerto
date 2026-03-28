import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const playas = [
  {
    name: "Playa Dorada",
    desc: "Arenas doradas y aguas cristalinas, el complejo perfecto.",
    img: "https://images.unsplash.com/photo-1548574505-12caf0050b5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Sosúa",
    desc: "Refugio ideal para snorkel y buceo en sus arrecifes coralinos.",
    img: "https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Cabarete",
    desc: "La capital caribeña del kitesurf y los deportes extremos.",
    img: "https://images.unsplash.com/photo-1536640712-4d4c36ef0ee9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Punta Rucia",
    desc: "La puerta de entrada a la paradisíaca Cayo Arena.",
    img: "https://images.unsplash.com/photo-1519046904884-53103b34b206?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  }
];

const Playas = () => {
  const containerRef = useRef(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    let scrollWidth = scrollRef.current.scrollWidth - scrollRef.current.clientWidth;
    
    gsap.to(scrollRef.current, {
      x: -scrollWidth,
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        pin: true,
        scrub: 1,
        end: () => "+=" + scrollWidth,
      }
    });
  }, []);

  return (
    <section ref={containerRef} className="h-screen w-full bg-sand flex flex-col justify-center overflow-hidden">
      <div className="px-8 md:px-24 mb-16">
        <h2 className="text-5xl md:text-7xl font-bold tracking-tight text-ocean-dark">
          Costas sin fin.
        </h2>
        <p className="text-xl text-tropical mt-4 font-medium">Cada ola cuenta una historia.</p>
      </div>

      <div ref={scrollRef} className="flex gap-8 px-8 md:px-24 w-max h-[50vh]">
        {playas.map((playa, i) => (
          <div key={i} className="group relative w-[300px] md:w-[450px] h-full rounded-3xl overflow-hidden shadow-xl cursor-none">
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500 z-10" />
            <img 
              src={playa.img} 
              alt={playa.name} 
              className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute bottom-0 left-0 p-8 z-20 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 text-left">
              <h3 className="text-3xl font-bold mb-2">{playa.name}</h3>
              <p className="font-light opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">{playa.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Playas;
