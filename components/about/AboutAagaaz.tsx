"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function AboutAagaaz() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="about"
      ref={ref}
      className="relative section-padding overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, var(--color-purple) 0%, rgba(75, 42, 123, 0.95) 50%, var(--color-purple) 100%)',
        paddingLeft: '20px',
        paddingRight: '20px',
      }}
    >
      {/* Ambient glows */}
      <div
        className="absolute top-20 right-10 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(242, 198, 109, 0.06), transparent)', filter: 'blur(100px)' }}
      />
      <div
        className="absolute bottom-20 left-10 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(127, 231, 240, 0.06), transparent)', filter: 'blur(100px)' }}
      />

      {/* Bulletproof Centering Wrapper */}
      <div className="w-full flex flex-col items-center justify-center relative z-10">
        
        {/* Inner Constraints */}
        <div className="w-full max-w-5xl mx-auto flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="w-full mb-16"
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#F2C66D] font-[family-name:var(--font-heading)] mb-6 text-center md:whitespace-nowrap">
              <span className="block md:inline">Mayanagari: </span><span className="block md:inline">A Magical World</span>
            </h2>
            <p className="text-[#7FE7F0] text-sm md:text-base tracking-[0.3em] uppercase mb-2 text-center">
              Where imagination meets reality
            </p>
            <div className="flex justify-center w-full">
              <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#F2C66D] to-transparent" />
            </div>
          </motion.div>

          <div 
            className="w-full grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 lg:gap-14"
            style={{ marginTop: '4rem' }}
          >
            {/* About AAGAAZ */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="glass-card overflow-hidden w-full group relative flex flex-col h-full"
            >
              {/* Animated top accent */}
              <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-transparent via-[#F2C66D] to-transparent opacity-70 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Subtle background glow */}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#F2C66D]/10 via-[#241A5A]/20 to-transparent pointer-events-none opacity-50 group-hover:opacity-100 transition-opacity duration-700" />
              
              <div className="flex flex-col flex-grow relative z-10 box-border" style={{ padding: '3rem' }}>
                <div className="flex flex-row items-center gap-4" style={{ marginBottom: '2.5rem' }}>
                  <div 
                    className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg transform group-hover:scale-105 transition-transform duration-500 flex-shrink-0"
                    style={{ background: 'linear-gradient(135deg, rgba(242, 198, 109, 0.15), rgba(242, 198, 109, 0.05))', border: '1px solid rgba(242, 198, 109, 0.25)' }}
                  >
                    <span className="text-3xl">🎭</span>
                  </div>
                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl gradient-text-gold font-bold tracking-wide mb-1">
                      The Festival
                    </h3>
                    <p className="text-[#F2C66D]/80 text-xs tracking-[0.2em] uppercase font-bold">
                      AAGAAZ
                    </p>
                  </div>
                </div>
                <div className="text-[#F6F1FF]/90 leading-[1.8] text-[0.95rem] sm:text-base text-left font-light flex-grow space-y-6">
                  <p>
                    <span className="text-[#F2C66D] font-bold text-xl md:text-2xl font-[family-name:var(--font-heading)]">
                      "AAGAAZ"
                    </span>{" "}
                    is a two-day inter-collegiate fest designed to celebrate and promote
                    the diverse talents of students. The fest features a wide range of
                    events and competitions spanning creativity, art, literature, sports,
                    and performing arts.
                  </p>
                  <p>
                    Students from over{" "}
                    <span className="text-[#7FE7F0] font-semibold">80+ colleges</span>{" "}
                    across Mumbai come together to showcase their skills, enthusiasm, and
                    versatility. Aagaaz encompasses literary arts, performing arts, fine
                    arts, indoor sports, and e-sports, providing participants with
                    opportunities to compete in debates, quizzes, and other exciting
                    contests.
                  </p>
                  <p>
                    Beyond entertainment, Aagaaz serves as a platform for talent,
                    learning, and recognition, offering participants the chance to shine
                    and win thrilling prizes. With its vibrant energy and dynamic
                    competitions, Aagaaz promises an unforgettable experience, creating
                    memories that will last a lifetime.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* About MAYANAGARI Theme */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="glass-card overflow-hidden w-full group relative flex flex-col h-full"
            >
              {/* Animated top accent */}
              <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-transparent via-[#7FE7F0] to-transparent opacity-70 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Subtle background glow */}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#7FE7F0]/10 via-[#241A5A]/20 to-transparent pointer-events-none opacity-50 group-hover:opacity-100 transition-opacity duration-700" />
              
              <div className="flex flex-col flex-grow relative z-10 box-border" style={{ padding: '3rem' }}>
                <div className="flex flex-row items-center gap-4" style={{ marginBottom: '2.5rem' }}>
                  <div 
                    className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg transform group-hover:scale-105 transition-transform duration-500 flex-shrink-0"
                    style={{ background: 'linear-gradient(135deg, rgba(127, 231, 240, 0.15), rgba(127, 231, 240, 0.05))', border: '1px solid rgba(127, 231, 240, 0.25)' }}
                  >
                    <span className="text-3xl">🌃</span>
                  </div>
                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl gradient-text-gold font-bold tracking-wide mb-1">
                      The Theme
                    </h3>
                    <p className="text-[#7FE7F0]/80 text-xs tracking-[0.2em] uppercase font-bold">
                      MAYANAGARI
                    </p>
                  </div>
                </div>
                <div className="text-[#F6F1FF]/90 leading-[1.8] text-[0.95rem] sm:text-base text-left font-light flex-grow space-y-6">
                  <p className="text-[#F2C66D] text-xl md:text-2xl font-bold text-left italic font-[family-name:var(--font-subheading)]">
                    WHAT IF REALITY WAS JUST THE BEGINNING?
                  </p>

                  <p>
                    Welcome to{" "}
                    <span className="text-[#7FE7F0] font-bold text-xl md:text-2xl font-[family-name:var(--font-heading)]">
                      MAYANAGARI - A WORLD BEYOND IMAGINATION
                    </span>
                    , where the extraordinary becomes possible and imagination knows no
                    boundaries.
                  </p>

                  <p>
                    A mystical universe of surreal dimensions, magical possibilities, and
                    ever-changing realities, Mayanagari is a place where identities
                    transform, creativity takes flight, and the impossible comes alive.
                  </p>

                  <p>
                    Across Literary Arts, Fine Arts, Performing Arts, Sports and E-sports,
                    every participant becomes a creator of their own story, pushing
                    boundaries, and discovering possibilities beyond the ordinary.
                  </p>

                  <p className="text-[#F2C66D] text-lg md:text-xl font-semibold text-left italic font-[family-name:var(--font-subheading)]">
                    Different realms. Endless possibilities. One extraordinary world -
                    MAYANAGARI.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
