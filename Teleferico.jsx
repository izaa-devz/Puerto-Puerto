import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Teleferico = () => {
  const sectionRef = useRef(null);
  const textRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top center",
        end: "bottom center",
        scrub: 1,
      }
    });

    tl.fromTo(imageRef.current, 
      { y: 200, scale: 0.9 }, 
      { y: -100, scale: 1.1, ease: "power1.inOut" }
    );

    gsap.fromTo(textRef.current.children, 
      { opacity: 0, y: 50 },
      { 
        opacity: 1, 
        y: 0, 
        stagger: 0.2, 
        duration: 1, 
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 60%",
        }
      }
    );
  }, []);

  return (
    <section ref={sectionRef} className="relative w-full py-32 bg-gray-50 overflow-hidden flex flex-col md:flex-row items-center">
      <div className="w-full md:w-1/2 px-8 md:px-24 z-10">
        <div ref={textRef} className="max-w-xl">
          <h2 className="text-5xl md:text-7xl font-bold tracking-tight text-gray-900 mb-6">
            Sube a <br/>lo más alto.
          </h2>
          <p className="text-2xl text-ocean-dark font-medium mb-4">
            Loma Isabel de Torres
          </p>
          <p className="text-lg text-gray-600 font-light leading-relaxed">
            Siente la brisa fresca y disfruta de una vista panorámica inigualable desde el único teleférico del Caribe. La estatua del Cristo Redentor te espera en la cima, rodeada de un frondoso jardín botánico y un mar de nubes.
          </p>
        </div>
      </div>
      
      <div className="w-full md:w-1/2 h-[600px] mt-16 md:mt-0 relative px-4">
        <div 
          ref={imageRef}
          className="w-full h-full rounded-3xl overflow-hidden shadow-2xl relative"
        >
          <div className="absolute inset-0 bg-ocean mix-blend-multiply opacity-20 z-10"></div>
          <img 
            src="https://images.unsplash.com/photo-1699905230919-61b6c73af4d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
            alt="Teleférico Puerto Plata" 
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default Teleferico;
