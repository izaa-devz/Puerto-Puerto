import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const textRef = useRef(null);
  const subtitleRef = useRef(null);

  useEffect(() => {
    // Parallax effect on video
    gsap.to(videoRef.current, {
      yPercent: 30,
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true
      }
    });

    // Fade and scale in on load
    gsap.fromTo(textRef.current, 
      { opacity: 0, scale: 0.8, y: 50 },
      { opacity: 1, scale: 1, y: 0, duration: 1.5, ease: "power3.out", delay: 0.2 }
    );

    gsap.fromTo(subtitleRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1.5, ease: "power3.out", delay: 0.6 }
    );

  }, []);

  return (
    <section ref={containerRef} className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-black">
      <div className="absolute inset-0 z-0">
        <video 
          ref={videoRef}
          autoPlay 
          muted 
          loop 
          playsInline
          className="w-full h-[120%] object-cover opacity-60"
          src="https://cdn.pixabay.com/video/2021/08/04/83866-584742466_large.mp4" 
        />
        {/* Note: In a real project you'd use a high quality video of Puerto Plata beaches */}
      </div>
      
      <div className="relative z-10 flex flex-col items-center text-center px-4">
        <h1 ref={textRef} className="text-6xl md:text-8xl lg:text-9xl font-bold text-white tracking-tighter mix-blend-overlay">
          Puerto Plata
        </h1>
        <p ref={subtitleRef} className="mt-6 text-xl md:text-3xl text-gray-200 font-light tracking-wide">
          Donde el paraíso cobra vida
        </p>
      </div>

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-white animate-bounce flex flex-col items-center">
        <span className="text-sm font-light uppercase tracking-widest mb-2">Explorar</span>
        <div className="w-[1px] h-12 bg-white/50" />
      </div>
    </section>
  );
};

export default Hero;
