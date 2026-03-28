import React, { useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, OrbitControls, Float, MeshDistortMaterial, Sphere } from '@react-three/drei';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const AbstractIsland = () => {
  const meshRef = useRef();

  useFrame((state) => {
    meshRef.current.rotation.y += 0.002;
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <Sphere ref={meshRef} args={[1.5, 64, 64]}>
        <MeshDistortMaterial 
          color="#006994" 
          attach="material" 
          distort={0.4} 
          speed={1.5} 
          roughness={0.2}
          metalness={0.8}
        />
      </Sphere>
    </Float>
  );
};

const Experience3D = () => {
  const containerRef = useRef(null);
  const canvasWrapperRef = useRef(null);

  useEffect(() => {
    // Zoom in on scroll
    gsap.to(canvasWrapperRef.current, {
      scale: 1.5,
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      }
    });
  }, []);

  return (
    <section ref={containerRef} className="relative w-full h-screen bg-white flex items-center justify-center overflow-hidden">
      <div className="absolute top-1/4 left-10 md:left-24 z-10 max-w-sm">
        <h2 className="text-4xl md:text-6xl font-semibold tracking-tight text-gray-900 mb-4">
          Una isla de posibilidades.
        </h2>
        <p className="text-lg text-gray-500 font-light">
          Descubre los rincones más mágicos de la costa atlántica en un entorno interactivo y vibrante.
        </p>
      </div>

      <div ref={canvasWrapperRef} className="w-full h-full absolute inset-0 z-0 opacity-80 pointer-events-none">
        <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 5]} intensity={1} />
          <AbstractIsland />
          <Environment preset="city" />
        </Canvas>
      </div>
    </section>
  );
};

export default Experience3D;
