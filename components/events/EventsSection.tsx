"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { events, levelCounts } from "@/data/events";
import { EventLevel, EventCategory } from "@/types";
import EventCard from "./EventCard";
import EventModal from "./EventModal";
import { useMediaQuery } from "@/hooks/useMediaQuery";

type LevelTab = "FLAGSHIP" | "II" | "I";

const categories: EventCategory[] = [
  "LITERARY ARTS",
  "FINE ARTS",
  "INDOOR SPORTS",
  "E-SPORTS",
  "PERFORMING ARTS",
  "INFORMALS",
];

export default function EventsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const isDesktop = useMediaQuery("(min-width: 768px)");

  const [selectedLevel, setSelectedLevel] = useState<LevelTab>("FLAGSHIP");
  const [openEventSlug, setOpenEventSlug] = useState<string | null>(null);

  const filteredEvents = useMemo(() => {
    return events.filter((event) => event.level === selectedLevel);
  }, [selectedLevel]);

  const selectedEvent = useMemo(
    () => events.find((e) => e.slug === openEventSlug),
    [openEventSlug]
  );

  const handleCardClick = (slug: string) => {
    setOpenEventSlug(slug);
    // Update URL
    const url = new URL(window.location.href);
    url.searchParams.set("event", slug);
    window.history.pushState({}, "", url);
  };

  const handleCloseModal = () => {
    setOpenEventSlug(null);
    // Clear URL param
    const url = new URL(window.location.href);
    url.searchParams.delete("event");
    window.history.pushState({}, "", url);
  };

  return (
    <section
      id="events"
      ref={ref}
      className="relative section-padding overflow-hidden w-full px-8 sm:px-6 lg:px-8"
      style={{
        background: 'linear-gradient(180deg, var(--color-purple) 0%, rgba(16, 12, 46, 0.95) 30%, var(--color-purple) 100%)',
      }}
    >
      {/* Ambient glows */}
      <div
        className="absolute top-20 right-10 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(232,25,26,0.06), transparent)', filter: 'blur(100px)' }}
      />
      <div
        className="absolute bottom-20 left-10 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(212,168,67,0.06), transparent)', filter: 'blur(100px)' }}
      />

      <div className="mx-auto w-full max-w-7xl relative z-10">
        <div className="w-full flex flex-col items-center">
          {/* Header */}
          <div className="w-full">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="w-full mb-12"
            >
              <h2 className="text-3xl md:text-5xl font-bold text-[#F2C66D] font-[family-name:var(--font-heading)] mb-4 text-center">
                Events
              </h2>
              <p className="text-[#7FE7F0] text-sm md:text-base tracking-[0.3em] uppercase mb-2 text-center">
                Showcase your talent across categories
              </p>
              <div className="flex justify-center w-full">
                <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#F2C66D] to-transparent" />
              </div>
            </motion.div>
          </div>

          {/* Level Tabs */}
          <div data-reveal className="w-full" style={{ marginTop: '6rem', marginBottom: '8rem' }}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex justify-center gap-3 md:gap-4 mb-12 flex-wrap"
            >
              {(["FLAGSHIP", "II", "I"] as LevelTab[]).map((level) => {
                const count = level === "FLAGSHIP" ? levelCounts.FLAGSHIP : level === "II" ? levelCounts["Level II"] : levelCounts["Level I"];
                const isActive = selectedLevel === level;
                const icons = { FLAGSHIP: '⚡', II: '🔥', I: '✦' };
                
                return (
                  <button
                    key={level}
                    onClick={() => setSelectedLevel(level)}
                    className="cursor-pointer transition-all duration-300 rounded-2xl whitespace-nowrap flex-shrink-0"
                    style={{
                      padding: '0.625rem 1.25rem',
                      fontWeight: 700,
                      fontSize: '0.8125rem',
                      fontFamily: 'var(--font-heading)',
                      letterSpacing: '0.03em',
                      background: isActive
                        ? 'linear-gradient(135deg, #F2C66D, #B0568F)'
                        : 'rgba(17, 24, 39, 0.6)',
                      color: isActive ? 'var(--color-night)' : '#94a3b8',
                      border: isActive
                        ? '1px solid #F2C66D'
                        : '1px solid rgba(148,163,184,0.15)',
                      boxShadow: isActive
                        ? '0 4px 20px rgba(242,198,109,0.3), inset 0 1px 0 rgba(255,255,255,0.2)'
                        : 'none',
                      transform: isActive ? 'scale(1.05)' : 'scale(1)',
                    }}
                  >
                    <span className="mr-1.5">{icons[level]}</span>
                    {level === "FLAGSHIP" ? "Flagship" : `Level ${level}`}
                  </button>
                );
              })}
            </motion.div>
          </div>

          {/* Event Grid */}
          {filteredEvents.length > 0 ? (
            <div
              className="w-full grid gap-4 sm:gap-6 lg:gap-8"
              style={{
                gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 320px), 1fr))',
              }}
            >
              {filteredEvents.map((event, index) => (
                <div key={event.slug} data-reveal>
                  <EventCard event={event} onClick={() => handleCardClick(event.slug)} />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-[#F6F1FF]/60 text-lg">
                No events found with the selected filters.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Modal/Drawer */}
      {selectedEvent && (
        <EventModal
          event={selectedEvent}
          isOpen={!!openEventSlug}
          onClose={handleCloseModal}
          isDesktop={isDesktop}
        />
      )}
    </section>
  );
}
