"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { scheduleDay1, scheduleDay2 } from "@/data/schedule";
import { VENUES } from "@/data/links";
import { MapPin, ExternalLink } from "lucide-react";
import ScheduleRow from "./ScheduleRow";

export default function ScheduleSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedDay, setSelectedDay] = useState<1 | 2>(1);

  const schedule = selectedDay === 1 ? scheduleDay1 : scheduleDay2;
  const venue = selectedDay === 1 ? VENUES.day1 : VENUES.day2;

  return (
    <section
      id="schedule"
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

      <div className="mx-auto w-full max-w-4xl relative z-10">
        <div className="w-full flex flex-col items-center">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="w-full mb-12"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-[#F2C66D] font-[family-name:var(--font-heading)] mb-4 text-center">
              Schedule
            </h2>
            <p className="text-[#7FE7F0] text-sm md:text-base tracking-[0.3em] uppercase mb-2 text-center">
              Two days of epic competitions
            </p>
            <div className="flex justify-center w-full">
              <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#F2C66D] to-transparent" />
            </div>
          </motion.div>

          {/* Day tabs - bigger, bolder */}
          <div className="flex justify-center gap-3 md:gap-4 w-full" style={{ marginTop: '3rem', marginBottom: '3rem' }}>
            {[
              { id: 1, label: 'Day 1', date: 'Sat, 30 Jan 2027', count: scheduleDay1.length },
              { id: 2, label: 'Day 2', date: 'Sun, 31 Jan 2027', count: scheduleDay2.length }
            ].map((day) => {
              const isActive = selectedDay === day.id;
              return (
                <button
                  key={day.id}
                  onClick={() => setSelectedDay(day.id as 1 | 2)}
                  className="cursor-pointer transition-all duration-300 rounded-2xl text-center flex-1 max-w-[160px] sm:max-w-none"
                  style={{
                    padding: '0.875rem 1.5rem',
                    fontFamily: 'var(--font-heading)',
                    background: isActive
                      ? 'linear-gradient(135deg, #F2C66D, #B0568F)'
                      : 'rgba(17, 24, 39, 0.6)',
                    color: isActive ? 'var(--color-night)' : '#94a3b8',
                    border: isActive
                      ? '1px solid #F2C66D'
                      : '1px solid rgba(148,163,184,0.15)',
                    boxShadow: isActive
                      ? '0 4px 25px rgba(242,198,109,0.3)'
                      : 'none',
                    transform: isActive ? 'scale(1.05)' : 'scale(1)',
                  }}
                >
                  <span className="block text-base sm:text-lg font-bold">{day.label}</span>
                  <span className="block text-[10px] sm:text-xs mt-1" style={{ opacity: 0.7 }}>
                    {day.date} · {day.count} Events
                  </span>
                </button>
              );
            })}
          </div>

          {/* Venue Info Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="w-full max-w-3xl mx-auto glass-card overflow-hidden group relative mb-8"
            style={{ padding: '1.5rem' }}
          >
            <div className="flex items-start gap-3 mb-3">
              <MapPin className="w-5 h-5 text-[#F2C66D] flex-shrink-0 mt-1" />
              <div className="flex-1">
                <h3 className="text-xl font-bold text-[#7FE7F0] font-[family-name:var(--font-subheading)] mb-1">
                  {venue.name}
                </h3>
                <p className="text-[#F6F1FF]/80 text-sm">{venue.address}</p>
              </div>
            </div>
            <a
              href={venue.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[#F2C66D] hover:text-[#7FE7F0] transition-colors text-sm font-medium"
            >
              <ExternalLink className="w-4 h-4" />
              View on Google Maps
            </a>
          </motion.div>

          {/* Schedule list */}
          <div className="w-full" style={{ marginTop: '4rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {schedule.map((item, index) => (
              <div key={index} data-reveal>
                <ScheduleRow item={item} />
              </div>
            ))}
          </div>

          {/* Note */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="text-center text-[#F6F1FF]/60 text-sm mt-8 italic"
          >
            * Exact timings will be announced soon
          </motion.p>
        </div>
      </div>
    </section>
  );
}
