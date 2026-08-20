"use client";

import { useMemo, useState, useEffect, useRef } from "react";

interface Particle {
  id: number;
  size: number;
  color: "accent" | "teal";
  maxOpacity: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  originalX: number;
  originalY: number;
}

const PARTICLE_COUNT = 60;

export default function Particles() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const particlesRef = useRef<Particle[]>([]);
  const animationFrameRef = useRef<number>();
  const mousePosRef = useRef({ x: 0, y: 0 });
  const isHoveringRef = useRef(false);
  const windowSizeRef = useRef({ width: 0, height: 0 });

  const particles = useMemo<Particle[]>(() => {
    return Array.from({ length: PARTICLE_COUNT }, (_, i) => {
      const x = Math.random() * 100;
      const y = Math.random() * 100;
      return {
        id: i,
        size: 2 + Math.random() * 3,
        color: Math.random() > 0.5 ? "accent" : "teal",
        maxOpacity: 0.25 + Math.random() * 0.25,
        x,
        y,
        originalX: x,
        originalY: y,
        vx: (Math.random() - 0.5) * 0.15,
        vy: (Math.random() - 0.5) * 0.15,
      };
    });
  }, []);

  particlesRef.current = particles;

  useEffect(() => {
    setIsMounted(true);
    windowSizeRef.current = { width: window.innerWidth, height: window.innerHeight };

    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
      mousePosRef.current = { x: e.clientX, y: e.clientY };
      setIsHovering(true);
      isHoveringRef.current = true;
    };

    const handleMouseLeave = () => {
      setIsHovering(false);
      isHoveringRef.current = false;
    };

    const handleResize = () => {
      windowSizeRef.current = { width: window.innerWidth, height: window.innerHeight };
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Animation loop
  useEffect(() => {
    const animate = () => {
      particlesRef.current = particlesRef.current.map(p => {
        let newX = p.x + p.vx;
        let newY = p.y + p.vy;

        // Mouse interaction - gentle attraction
        if (isHoveringRef.current && mousePosRef.current.x !== 0 && mousePosRef.current.y !== 0) {
          const particleX = (p.x / 100) * windowSizeRef.current.width;
          const particleY = (p.y / 100) * windowSizeRef.current.height;
          const dx = mousePosRef.current.x - particleX;
          const dy = mousePosRef.current.y - particleY;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 200) {
            const influence = (1 - distance / 200) * 0.05;
            newX += (dx / distance) * influence;
            newY += (dy / distance) * influence;
          }
        }

        // Gentle return to original position
        const returnForce = 0.002;
        newX += (p.originalX - newX) * returnForce;
        newY += (p.originalY - newY) * returnForce;

        // Keep within bounds
        if (newX < 0) newX = 0;
        if (newX > 100) newX = 100;
        if (newY < 0) newY = 0;
        if (newY > 100) newY = 100;

        return { ...p, x: newX, y: newY };
      });

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animationFrameRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  return (
    <div className="absolute inset-0 z-[1] overflow-hidden pointer-events-none">
      {isMounted && particlesRef.current.map((p) => {
        // Calculate distance from mouse to particle
        const particleX = (p.x / 100) * windowSizeRef.current.width;
        const particleY = (p.y / 100) * windowSizeRef.current.height;
        const dx = mousePosRef.current.x - particleX;
        const dy = mousePosRef.current.y - particleY;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        // Mouse interaction effect
        let opacity = p.maxOpacity;
        let scale = 1;
        
        if (isHoveringRef.current && distance < 250) {
          const influence = 1 - distance / 250;
          opacity = p.maxOpacity + influence * 0.5;
          scale = 1 + influence * 0.5;
        }
        
        return (
          <div
            key={p.id}
            className={`absolute rounded-full ${p.color === "accent" ? "bg-accent" : "bg-teal"}`}
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: p.size,
              height: p.size,
              opacity,
              transform: `scale(${scale})`,
              transition: 'opacity 0.1s ease, transform 0.1s ease',
            }}
          />
        );
      })}
    </div>
  );
}
