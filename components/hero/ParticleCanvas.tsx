"use client";

import { useEffect, useRef, useState } from "react";

interface Particle {

  x: number;

  y: number;

  size: number;

  speedX: number;

  speedY: number;

  opacity: number;

}

export default function ParticleCanvas() {

  const canvasRef = useRef<HTMLCanvasElement>(null);

  const particlesRef = useRef<Particle[]>([]);

  const animationRef = useRef<number | undefined>(undefined);

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {

    // Detect mobile device

    setIsMobile(window.innerWidth < 768);

  }, []);

  useEffect(() => {

    const canvas = canvasRef.current;

    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });

    if (!ctx) return;

    // Set canvas size

    const resizeCanvas = () => {

      canvas.width = window.innerWidth;

      canvas.height = window.innerHeight;

      setIsMobile(window.innerWidth < 768);

    };

    resizeCanvas();

    window.addEventListener("resize", resizeCanvas);

    // Initialize particles - reduce count on mobile

    const initParticles = () => {

      const particleCount = isMobile 

        ? Math.min(20, Math.floor((canvas.width * canvas.height) / 30000)) 

        : Math.min(50, Math.floor((canvas.width * canvas.height) / 15000));

      particlesRef.current = [];

      for (let i = 0; i < particleCount; i++) {

        particlesRef.current.push({

          x: Math.random() * canvas.width,

          y: Math.random() * canvas.height,

          size: Math.random() * 2 + 1,

          speedX: (Math.random() - 0.5) * 0.3,

          speedY: (Math.random() - 0.5) * 0.3,

          opacity: Math.random() * 0.5 + 0.2,

        });

      }

    };

    initParticles();

    // Animation loop with performance optimization

    let lastTime = 0;

    const targetFPS = isMobile ? 30 : 60;

    const frameDelay = 1000 / targetFPS;

    const animate = (currentTime: number) => {

      const deltaTime = currentTime - lastTime;

      if (deltaTime >= frameDelay) {

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particlesRef.current.forEach((particle) => {

          // Update position

          particle.x += particle.speedX;

          particle.y += particle.speedY;

          // Wrap around edges

          if (particle.x < 0) particle.x = canvas.width;

          if (particle.x > canvas.width) particle.x = 0;

          if (particle.y < 0) particle.y = canvas.height;

          if (particle.y > canvas.height) particle.y = 0;

          // Draw particle

          ctx.beginPath();

          ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);

          ctx.fillStyle = `rgba(242, 198, 109, ${particle.opacity})`;

          ctx.fill();

          // Add glow effect only on desktop

          if (!isMobile) {

            ctx.shadowBlur = 10;

            ctx.shadowColor = "rgba(242, 198, 109, 0.5)";

          }

        });

        lastTime = currentTime;

      }

      animationRef.current = requestAnimationFrame(animate);

    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {

      window.removeEventListener("resize", resizeCanvas);

      if (animationRef.current) {

        cancelAnimationFrame(animationRef.current);

      }

    };

  }, [isMobile]);

  return (

    <canvas

      ref={canvasRef}

      className="absolute inset-0 z-[1] pointer-events-none"

      aria-hidden="true"

      style={{ willChange: "auto" }}

    />

  );

}
