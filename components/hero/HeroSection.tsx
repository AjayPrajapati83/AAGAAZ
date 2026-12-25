"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import ParticleCanvas from "./ParticleCanvas";
import Countdown from "./Countdown";

export default function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoLoaded, setVideoLoaded] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleCanPlay = () => setVideoLoaded(true);
    video.addEventListener("canplay", handleCanPlay);

    return () => video.removeEventListener("canplay", handleCanPlay);
  }, []);

  const scrollToEvents = () => {
    document.getElementById("events")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative h-[100svh] w-full overflow-hidden flex items-center justify-center"
    >
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video
          ref={videoRef}
          src="/video/hero_bg.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
          style={{
            animation: videoLoaded ? "slowZoom 30s ease-in-out infinite alternate" : "none",
          }}
        />
        
        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#100C2E]/70 via-[#100C2E]/50 to-[#100C2E]/90" />
        
        {/* Mist layer */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#241A5A]/40 via-transparent to-transparent opacity-60 animate-pulse" style={{ animationDuration: "8s" }} />
      </div>

      {/* Floating particles */}
      <ParticleCanvas />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-6xl mx-auto flex flex-col items-center">
        {/* "presents" text */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-[#F2C66D] text-xs md:text-sm tracking-[0.4em] uppercase mb-8 md:mb-12 font-[family-name:var(--font-subheading)] font-bold"
        >
          presents
        </motion.p>

        {/* Logos Container */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12 mb-12 md:mb-16">
          {/* AAGAAZ Logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, x: -20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="relative"
            style={{
              filter: "drop-shadow(0 0 40px rgba(242, 198, 109, 0.5))",
            }}
          >
            <Image
              src="/images/aagaaz-logo-white.png"
              alt="AAGAAZ"
              width={280}
              height={112}
              className="w-[180px] md:w-[280px] h-auto"
              priority
            />
          </motion.div>

          {/* Divider (desktop only) */}
          <motion.div
            initial={{ opacity: 0, scaleY: 0 }}
            animate={{ opacity: 1, scaleY: 1 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="hidden md:block w-[2px] h-32 bg-gradient-to-b from-transparent via-[#F2C66D] to-transparent"
          />

          {/* MAYANAGARI Logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="relative"
            style={{
              filter: "drop-shadow(0 0 40px rgba(127, 231, 240, 0.4))",
            }}
          >
            <Image
              src="/images/mayanagari-logo.png"
              alt="MAYANAGARI - A World Beyond Imagination"
              width={320}
              height={128}
              className="w-[200px] md:w-[320px] h-auto"
              priority
            />
          </motion.div>
        </div>

        {/* SEO-friendly hidden heading */}
        <h1 className="sr-only">
          AAGAAZ 2026-27 MAYANAGARI - A World Beyond Imagination
        </h1>

        {/* Date */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 }}
          style={{ marginBottom: '3.125rem' }}
        >
          <p className="text-xl md:text-3xl font-[family-name:var(--font-heading)] font-bold tracking-wide">
            <span 
              className="bg-gradient-to-r from-[#F2C66D] via-white to-[#7FE7F0] bg-clip-text text-transparent animate-gradient"
              style={{ 
                backgroundSize: '200% 200%',
                textShadow: '0 0 30px rgba(242, 198, 109, 0.6), 0 0 60px rgba(127, 231, 240, 0.4)'
              }}
            >
              30<sup className="text-sm md:text-lg">th</sup> &amp; 31<sup className="text-sm md:text-lg">st</sup> January 2027
            </span>
          </p>
        </motion.div>

        {/* Countdown */}
        <div style={{ marginBottom: '3.125rem' }}>
          <Countdown targetDate="2027-01-30T00:00:00+05:30" />
        </div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3 }}
          className="flex justify-center"
        >
          <button
            onClick={scrollToEvents}
            className="glass-effect rounded-full border border-[#F2C66D]/30 hover:border-[#F2C66D]/60 transition-all hover:scale-105 flex items-center justify-center"
            style={{ padding: '14px 32px' }}
          >
            <span className="text-[#F2C66D] text-sm md:text-base font-bold tracking-widest uppercase font-[family-name:var(--font-subheading)]">
              Explore Events
            </span>
          </button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hidden md:block"
      >
        <div className="w-6 h-10 border-2 border-[#F2C66D]/50 rounded-full flex justify-center pt-2">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1.5 h-1.5 bg-[#F2C66D] rounded-full"
          />
        </div>
      </motion.div>

      <style jsx>{`
        @keyframes slowZoom {
          0% {
            transform: scale(1);
          }
          100% {
            transform: scale(1.1);
          }
        }

        @keyframes gradient {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }

        .animate-gradient {
          animation: gradient 3s ease infinite;
        }
      `}</style>
    </section>
  );
}
