"use client";

import { useEffect, useRef, useState } from "react";

import { motion } from "framer-motion";

import Image from "next/image";

import ParticleCanvas from "./ParticleCanvas";

import Countdown from "./Countdown";

export default function HeroSection() {

  const videoRef = useRef<HTMLVideoElement>(null);

  const [videoLoaded, setVideoLoaded] = useState(false);

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {

    // Detect mobile device

    const checkMobile = () => {

      setIsMobile(window.innerWidth < 768);

    };

    

    checkMobile();

    window.addEventListener('resize', checkMobile);

    

    return () => window.removeEventListener('resize', checkMobile);

  }, []);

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

      style={{ padding: 0, margin: 0 }}

    >

      {/* Video Background */}

      <div className="absolute inset-0 z-0" style={{ width: '100vw', height: '100vh', left: 0, top: 0, right: 0, bottom: 0 }}>

        <video

          ref={videoRef}

          src={isMobile ? "/video/hero_bg_mobile.mp4" : "/video/hero_bg.mp4"}

          autoPlay

          loop

          muted

          playsInline

          preload="auto"

          className="w-full h-full object-cover"

          style={{

            width: '100%',

            height: '100%',

            objectFit: 'cover',

          }}

        />

        

        {/* Dark gradient overlay */}

        <div className="absolute inset-0 bg-gradient-to-b from-[#100C2E]/70 via-[#100C2E]/50 to-[#100C2E]/90" />

        

        {/* Mist layer - Desktop only */}

        {!isMobile && (

          <div className="absolute inset-0 bg-gradient-to-t from-[#241A5A]/40 via-transparent to-transparent opacity-60 animate-pulse" style={{ animationDuration: "8s" }} />

        )}

      </div>

      {/* Floating particles */}

      {!isMobile && <ParticleCanvas />}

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

        <div className="flex flex-row items-center justify-center gap-4 md:gap-12">

          {/* AAGAAZ Logo */}

          <motion.div

            initial={{ opacity: 0, y: 20 }}

            animate={{ opacity: 1, y: 0 }}

            transition={{ delay: 0.7, duration: 0.6 }}

            className="relative"

          >

            <Image

              src="/images/aagaaz-logo-white.png"

              alt="AAGAAZ"

              width={280}

              height={112}

              className="w-[140px] md:w-[280px] h-auto"

              priority

            />

          </motion.div>

          {/* Divider - Vertical line for both mobile and desktop */}

          <motion.div

            initial={{ opacity: 0, scaleY: 0 }}

            animate={{ opacity: 1, scaleY: 1 }}

            transition={{ delay: 0.9, duration: 0.6 }}

            className="w-[2px] h-20 md:h-32 bg-gradient-to-b from-transparent via-[#F2C66D] to-transparent"

          />

          {/* MAYANAGARI Logo */}

          <motion.div

            initial={{ opacity: 0, y: 20 }}

            animate={{ opacity: 1, y: 0 }}

            transition={{ delay: 0.9, duration: 0.6 }}

            className="relative"

          >

            <Image

              src="/images/mayanagari-logo.png"

              alt="MAYANAGARI - A World Beyond Imagination"

              width={320}

              height={128}

              className="w-[160px] md:w-[320px] h-auto"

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

          style={{ marginTop: '4rem', marginBottom: '3.125rem' }}

        >

          <p className="text-xl md:text-3xl font-[family-name:var(--font-heading)] font-bold tracking-wide text-[#F2C66D]">

            30<sup className="text-sm md:text-lg">th</sup> &amp; 31<sup className="text-sm md:text-lg">st</sup> January 2027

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

        @keyframes gradient {

          0%, 100% {

            background-position: 0% 50%;

          }

          50% {

            background-position: 100% 50%;

          }

        }

      `}</style>

    </section>

  );

}
