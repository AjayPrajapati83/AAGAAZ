"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function AboutCollege() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="relative section-padding overflow-hidden w-full px-8 sm:px-6 lg:px-8"
      style={{
        background: 'linear-gradient(180deg, var(--color-purple) 0%, rgba(16, 12, 46, 0.95) 30%, var(--color-purple) 100%)',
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
      <div className="mx-auto w-full max-w-6xl relative z-10">
        
        {/* Inner Constraints */}
        <div className="w-full flex flex-col items-center">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="w-full mb-16"
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#F2C66D] font-[family-name:var(--font-heading)] mb-6 text-center">
              About College
            </h2>
            <p className="text-[#7FE7F0] text-sm md:text-base tracking-[0.3em] uppercase mb-2 text-center">
              Lords Universal College
            </p>
            <div className="flex justify-center w-full">
              <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#F2C66D] to-transparent" />
            </div>
          </motion.div>

          <div 
            className="w-full grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-14"
            style={{ marginTop: '4rem' }}
          >
            {/* Vision */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="glass-card overflow-hidden w-full max-w-xl mx-auto group relative flex flex-col h-full"
            >
              {/* Animated top accent */}
              <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-transparent via-[#7FE7F0] to-transparent opacity-70 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Subtle background glow */}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#7FE7F0]/10 via-[#241A5A]/20 to-transparent pointer-events-none opacity-50 group-hover:opacity-100 transition-opacity duration-700" />

              <div className="flex flex-col flex-grow relative z-10 box-border" style={{ padding: '3rem' }}>
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5" style={{ marginBottom: '2.5rem' }}>
                  <div 
                    className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg transform group-hover:scale-105 transition-transform duration-500 flex-shrink-0"
                    style={{ background: 'linear-gradient(135deg, rgba(127, 231, 240, 0.15), rgba(127, 231, 240, 0.05))', border: '1px solid rgba(127, 231, 240, 0.25)' }}
                  >
                    <span className="text-3xl">🎯</span>
                  </div>
                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl gradient-text-gold font-bold tracking-wide mb-1">
                      Vision
                    </h3>
                  </div>
                </div>
                <p className="text-[#F6F1FF]/90 leading-[1.8] text-[0.95rem] sm:text-base text-justify font-light flex-grow">
                  To develop holistic, future-ready learners by fostering academic
                  excellence, innovation, and integrity, supported by experiential
                  learning and inclusive practices, enabling students to emerge as
                  responsible professionals and contributing citizens in a dynamic
                  global society.
                </p>
              </div>
            </motion.div>

            {/* Mission */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="glass-card overflow-hidden w-full max-w-xl mx-auto group relative flex flex-col h-full"
            >
              {/* Animated top accent */}
              <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-transparent via-[#F2C66D] to-transparent opacity-70 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Subtle background glow */}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#F2C66D]/10 via-[#241A5A]/20 to-transparent pointer-events-none opacity-50 group-hover:opacity-100 transition-opacity duration-700" />

              <div className="flex flex-col flex-grow relative z-10 box-border" style={{ padding: '3rem' }}>
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5" style={{ marginBottom: '2.5rem' }}>
                  <div 
                    className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg transform group-hover:scale-105 transition-transform duration-500 flex-shrink-0"
                    style={{ background: 'linear-gradient(135deg, rgba(242, 198, 109, 0.15), rgba(242, 198, 109, 0.05))', border: '1px solid rgba(242, 198, 109, 0.25)' }}
                  >
                    <span className="text-3xl">🚀</span>
                  </div>
                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl gradient-text-gold font-bold tracking-wide mb-1">
                      Mission
                    </h3>
                  </div>
                </div>
                <p className="text-[#F6F1FF]/90 leading-[1.8] text-[0.95rem] sm:text-base text-justify font-light flex-grow">
                  Lords Universal Degree College is committed to providing quality,
                  learner-centric education that integrates academic excellence with
                  practical exposure and emerging technologies. The College fosters
                  critical thinking, effective communication, ethical values, and
                  lifelong learning within an inclusive and supportive environment,
                  enabling students to become competent professionals and responsible
                  citizens.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
