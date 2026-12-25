"use client";

import { Event } from "@/types";
import { motion } from "framer-motion";

interface EventCardProps {
  event: Event;
  onClick: () => void;
}

const categoryColors: Record<string, string> = {
  "LITERARY ARTS": "bg-[#B0568F]/20 text-[#B0568F] border-[#B0568F]/30",
  "FINE ARTS": "bg-[#F2C66D]/20 text-[#F2C66D] border-[#F2C66D]/30",
  "INDOOR SPORTS": "bg-[#7FE7F0]/20 text-[#7FE7F0] border-[#7FE7F0]/30",
  "E-SPORTS": "bg-[#4B2A7B]/40 text-[#7FE7F0] border-[#7FE7F0]/30",
  "PERFORMING ARTS": "bg-[#B0568F]/20 text-[#F2C66D] border-[#F2C66D]/30",
  "INFORMALS": "bg-[#F2C66D]/20 text-[#F6F1FF] border-[#F6F1FF]/30",
};

const levelBadges: Record<string, { icon: string; color: string }> = {
  I: { icon: "🗝️", color: "text-[#CD7F32]" }, // Bronze
  II: { icon: "🗝️", color: "text-[#C0C0C0]" }, // Silver
  FLAGSHIP: { icon: "🗝️", color: "text-[#FFD700]" }, // Gold
};

export default function EventCard({ event, onClick }: EventCardProps) {
  const categoryColorClass = categoryColors[event.category] || categoryColors["LITERARY ARTS"];
  const levelBadge = levelBadges[event.level];

  const handleRegisterClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onClick();
  };

  return (
    <div
      onClick={onClick}
      className="flex flex-col h-full transition-all duration-300 hover:-translate-y-1 cursor-pointer max-w-md mx-auto"
      style={{ 
        backgroundColor: 'rgba(36, 26, 90, 0.4)',
        backdropFilter: 'blur(12px)',
        borderRadius: '1.5rem',
        border: '1px solid rgba(255,255,255,0.08)',
        padding: '1.25rem',
      }}
    >
      {/* Top Header Row */}
      <div className="flex justify-between items-start mb-6">
        <div className="flex items-center gap-3">
          {/* Bare Icon */}
          <div className="text-3xl sm:text-4xl">
            {event.icon}
          </div>
          {/* Category Badge */}
          <div
            className="inline-flex items-center justify-center font-bold uppercase rounded-full"
            style={{ 
              fontSize: '0.65rem',
              letterSpacing: '0.05em',
              padding: '0.35rem 0.85rem',
              backgroundColor: 'rgba(242, 198, 109, 0.15)', 
              color: '#F2C66D' 
            }}
          >
            <span>{event.category.split(' ')[0]}</span>
          </div>
        </div>
      </div>

      {/* Event Title */}
      <h3
        className="text-2xl font-bold text-white mb-1 tracking-wide"
        style={{ fontFamily: 'var(--font-heading)' }}
      >
        {event.name}
      </h3>

      {/* Theme Subtitle */}
      <p className="text-[0.85rem] italic font-medium mb-5" style={{ color: '#7FE7F0' }}>
        {event.themeName}
      </p>

      {/* Description */}
      <div style={{ marginBottom: '1.5rem' }}>
        <p className="text-[0.85rem] font-normal text-slate-300 leading-relaxed line-clamp-3">
          {event.description}
        </p>
      </div>

      {/* Meta Pills (Day, Level) */}
      <div 
        className="flex flex-wrap gap-2.5" 
        style={{ marginTop: 'auto', marginBottom: '2rem' }}
      >
        <div 
          className="inline-flex items-center justify-center gap-1.5 font-medium rounded-full"
          style={{ 
            fontSize: '0.75rem',
            padding: '0.4rem 0.85rem',
            backgroundColor: 'rgba(51, 65, 85, 0.6)', 
            color: '#e2e8f0' 
          }}
        >
          <span>📅</span>
          <span>Day {event.day}</span>
        </div>
        <div 
          className="inline-flex items-center justify-center gap-1.5 font-medium rounded-full capitalize"
          style={{ 
            fontSize: '0.75rem',
            padding: '0.4rem 0.85rem',
            backgroundColor: 'rgba(51, 65, 85, 0.6)', 
            color: '#e2e8f0' 
          }}
        >
          <span className={levelBadge.color}>{levelBadge.icon}</span>
          <span>{event.level === "FLAGSHIP" ? "Flagship" : `Level ${event.level}`}</span>
        </div>
      </div>

      {/* Full-width CTA Button */}
      <button
        onClick={handleRegisterClick}
        className="w-full py-6 rounded-2xl text-white font-extrabold text-xl tracking-wide hover:opacity-90 transition-opacity active:scale-[0.98]"
        style={{ backgroundColor: '#F2C66D', color: '#100C2E' }}
      >
        Register Now
      </button>
    </div>
  );
}
