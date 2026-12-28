"use client";

import { Event } from "@/types";
import { X } from "lucide-react";
import { REGISTRATION_FORM_URL } from "@/data/links";
import { useEffect, useRef, useState } from "react";

interface EventModalProps {
  event: Event;
  isOpen: boolean;
  onClose: () => void;
  isDesktop: boolean;
}

const categoryColors: Record<string, string> = {
  "LITERARY ARTS": "#B0568F",
  "FINE ARTS": "#F2C66D",
  "INDOOR SPORTS": "#7FE7F0",
  "E-SPORTS": "#7FE7F0",
  "PERFORMING ARTS": "#F2C66D",
  "INFORMALS": "#F6F1FF",
};

const levelBadges: Record<string, { icon: string; color: string }> = {
  I: { icon: "✦", color: "#CD7F32" },
  II: { icon: "🔥", color: "#FFA500" },
  FLAGSHIP: { icon: "⚡", color: "#FFD700" },
};

export default function EventModal({ event, isOpen, onClose, isDesktop }: EventModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const scrollPositionRef = useRef(0);
  const contentRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  const categoryColor = categoryColors[event.category] || categoryColors["LITERARY ARTS"];
  const levelBadge = levelBadges[event.level];
  const registrationUrl = event.formUrl || REGISTRATION_FORM_URL;
  const isRegistrationOpen = !!registrationUrl;

  // Body scroll lock - EXACT MATCH TO REFERENCE
  useEffect(() => {
    if (isOpen) {
      scrollPositionRef.current = window.pageYOffset || document.documentElement.scrollTop;
      
      const scrollY = scrollPositionRef.current;
      document.body.style.position = 'fixed';
      document.body.style.top = `-${scrollY}px`;
      document.body.style.left = '0';
      document.body.style.right = '0';
      document.body.style.overflow = 'hidden';
      document.body.style.width = '100%';
      
      // Push history state when modal opens
      window.history.pushState({ modalOpen: true }, '');
      
      // Trigger animation
      setTimeout(() => setIsVisible(true), 10);
      
      return () => {
        document.body.style.position = '';
        document.body.style.top = '';
        document.body.style.left = '';
        document.body.style.right = '';
        document.body.style.overflow = '';
        document.body.style.width = '';
        window.scrollTo(0, scrollPositionRef.current);
      };
    }
  }, [isOpen]);

  // Handle browser back button - EXACT MATCH TO REFERENCE
  useEffect(() => {
    if (!isOpen) return;
    
    const handlePopState = () => {
      // Close modal when back button is pressed
      handleClose();
    };

    window.addEventListener('popstate', handlePopState);
    
    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, [isOpen]);

  // Enable wheel scrolling on modal content - FROM REFERENCE
  useEffect(() => {
    const contentElement = contentRef.current;
    if (!contentElement) return;

    const handleWheel = (e: WheelEvent) => {
      e.stopPropagation();
      // Allow default wheel behavior on the content
    };

    contentElement.addEventListener('wheel', handleWheel, { passive: true });
    
    return () => {
      contentElement.removeEventListener('wheel', handleWheel);
    };
  }, [isOpen]);

  // Close on Escape
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleClose();
      }
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKey);
      return () => window.removeEventListener('keydown', handleKey);
    }
  }, [isOpen]);

  // EXACT handleClose FROM REFERENCE
  const handleClose = () => {
    setIsVisible(false);
    setTimeout(() => onClose(), 200);
  };

  const handleRegister = () => {
    if (registrationUrl) {
      window.open(registrationUrl, "_blank", "noopener,noreferrer");
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[9999]"
      style={{
        backgroundColor: `rgba(0, 0, 0, ${isVisible ? '0.85' : '0'})`,
        transition: 'background-color 0.3s ease',
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          handleClose();
        }
      }}
    >
      {/* Desktop: Centered Modal | Mobile: Bottom Sheet */}
      <div
        className="fixed md:inset-0 md:flex md:items-center md:justify-center md:p-4"
        style={{
          bottom: 0,
          left: 0,
          right: 0,
          top: 'auto',
        }}
      >
        <div
          ref={modalRef}
          className="relative w-full md:max-w-3xl md:my-6"
          style={{
            transform: isVisible 
              ? 'translateY(0)' 
              : 'translateY(100%)',
            transition: 'transform 0.3s cubic-bezier(0.32, 0.72, 0, 1)',
            maxHeight: '90vh',
          }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Modal Content */}
          <div
            ref={contentRef}
            className="rounded-t-3xl md:rounded-2xl overflow-hidden"
            style={{
              background: 'linear-gradient(180deg, #2D1B5E 0%, #1a0f3d 100%)',
              border: '2px solid rgba(242, 198, 109, 0.3)',
              borderBottom: 'none',
              boxShadow: '0 -10px 50px -12px rgba(0, 0, 0, 0.8)',
              maxHeight: '90vh',
              overflowY: 'auto',
              overflowX: 'hidden',
              scrollBehavior: 'smooth',
              WebkitOverflowScrolling: 'touch',
            }}
          >
            {/* Drag Handle (Mobile only) */}
            <div 
              className="md:hidden flex justify-center pt-3 pb-1"
              style={{
                background: 'linear-gradient(180deg, #2D1B5E 0%, rgba(45, 27, 94, 0.95) 100%)',
              }}
            >
              <div 
                style={{
                  width: '40px',
                  height: '4px',
                  borderRadius: '2px',
                  backgroundColor: 'rgba(255, 255, 255, 0.3)',
                }}
              />
            </div>

            {/* Close Button (Desktop) */}
            <button
              onClick={handleClose}
              className="hidden md:flex absolute top-4 right-4 w-10 h-10 rounded-full items-center justify-center text-white hover:scale-110 transition-transform z-50 shadow-lg"
              style={{
                background: '#E81919',
                border: '2px solid rgba(255, 255, 255, 0.2)',
              }}
              aria-label="Close dialog"
            >
              <X className="w-5 h-5" strokeWidth={3} />
            </button>

            {/* Header Section */}
            <div
              style={{
                background: 'linear-gradient(135deg, rgba(242, 198, 109, 0.08), rgba(242, 198, 109, 0.03))',
                borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
                padding: '20px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px' }}>
                {/* Icon */}
                <div 
                  style={{ 
                    fontSize: '48px', 
                    lineHeight: 1, 
                    flexShrink: 0,
                    filter: 'drop-shadow(0 2px 8px rgba(242, 198, 109, 0.3))',
                  }}
                >
                  {event.icon}
                </div>
                
                {/* Title Content */}
                <div style={{ flex: 1, paddingRight: '8px' }}>
                  {/* Event Name */}
                  <h2 
                    className="font-[family-name:var(--font-heading)]"
                    style={{
                      fontSize: '22px',
                      fontWeight: 700,
                      color: '#ffffff',
                      marginBottom: '6px',
                      lineHeight: 1.3,
                      letterSpacing: '-0.01em',
                    }}
                  >
                    {event.name}
                  </h2>
                  
                  {/* Themed Name */}
                  <p 
                    style={{
                      fontSize: '14px',
                      fontWeight: 500,
                      fontStyle: 'italic',
                      color: '#7FE7F0',
                      marginBottom: '12px',
                      lineHeight: 1.4,
                    }}
                  >
                    {event.themeName}
                  </p>
                  
                  {/* Badges */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    <span
                      style={{
                        fontSize: '10px',
                        fontWeight: 700,
                        padding: '6px 10px',
                        borderRadius: '6px',
                        backgroundColor: categoryColor,
                        color: '#1a0f3d',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                      }}
                    >
                      {event.category}
                    </span>
                    <span 
                      style={{
                        fontSize: '10px',
                        fontWeight: 600,
                        padding: '6px 10px',
                        borderRadius: '6px',
                        backgroundColor: 'rgba(255, 255, 255, 0.05)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        color: 'rgba(255, 255, 255, 0.8)',
                      }}
                    >
                      📅 Day {event.day}
                    </span>
                    <span 
                      style={{
                        fontSize: '10px',
                        fontWeight: 600,
                        padding: '6px 10px',
                        borderRadius: '6px',
                        backgroundColor: 'rgba(255, 255, 255, 0.05)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        color: levelBadge.color,
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                      }}
                    >
                      <span>{levelBadge.icon}</span>
                      Level {event.level === "FLAGSHIP" ? "Flagship" : event.level}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Body Section */}
            <div style={{ padding: '20px 20px 24px' }}>
              {/* Registration Fee Card */}
              <div style={{ marginBottom: '16px' }}>
                <h3 
                  style={{
                    fontSize: '12px',
                    fontWeight: 700,
                    color: 'rgba(255, 255, 255, 0.6)',
                    marginBottom: '10px',
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  💰 REGISTRATION FEE
                </h3>
                <div 
                  style={{
                    padding: '16px 18px',
                    borderRadius: '12px',
                    backgroundColor: 'rgba(242, 198, 109, 0.08)',
                    border: '1px solid rgba(242, 198, 109, 0.2)',
                  }}
                >
                  <p 
                    className="font-[family-name:var(--font-heading)]"
                    style={{
                      fontSize: '32px',
                      fontWeight: 700,
                      color: '#F2C66D',
                      margin: 0,
                      lineHeight: 1,
                    }}
                  >
                    ₹{event.fee}/-
                  </p>
                </div>
              </div>

              {/* Description Card */}
              <div style={{ marginBottom: '16px' }}>
                <h3 
                  style={{
                    fontSize: '12px',
                    fontWeight: 700,
                    color: 'rgba(255, 255, 255, 0.6)',
                    marginBottom: '10px',
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  📝 DESCRIPTION
                </h3>
                <div 
                  style={{
                    padding: '16px 18px',
                    borderRadius: '12px',
                    backgroundColor: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                  }}
                >
                  <p 
                    style={{
                      fontSize: '14px',
                      color: 'rgba(255, 255, 255, 0.85)',
                      lineHeight: 1.7,
                      margin: 0,
                    }}
                  >
                    {event.description}
                  </p>
                </div>
              </div>

              {/* Rules Section */}
              <div>
                <h3 
                  style={{
                    fontSize: '12px',
                    fontWeight: 700,
                    color: 'rgba(255, 255, 255, 0.6)',
                    marginBottom: '10px',
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  📋 RULES & GUIDELINES
                </h3>
                <div 
                  style={{
                    padding: '16px 18px',
                    borderRadius: '12px',
                    backgroundColor: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                  }}
                >
                  {/* Participants Info */}
                  <div 
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      marginBottom: '16px',
                      padding: '10px 12px',
                      borderRadius: '8px',
                      backgroundColor: 'rgba(127, 231, 240, 0.08)',
                      border: '1px solid rgba(127, 231, 240, 0.15)',
                    }}
                  >
                    <span style={{ fontSize: '18px' }}>👥</span>
                    <span style={{ fontSize: '13px', color: 'rgba(255, 255, 255, 0.8)' }}>
                      <strong style={{ color: '#7FE7F0' }}>Participants:</strong> {event.participants}
                    </span>
                  </div>

                  {/* Rules List */}
                  <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {event.rules.map((rule, index) => (
                      <li 
                        key={index} 
                        style={{
                          fontSize: '13px',
                          color: 'rgba(255, 255, 255, 0.8)',
                          lineHeight: 1.6,
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: '10px',
                        }}
                      >
                        <span 
                          style={{ 
                            fontSize: '16px', 
                            fontWeight: 700, 
                            color: '#F2C66D', 
                            flexShrink: 0,
                            marginTop: '1px',
                          }}
                        >
                          •
                        </span>
                        <span style={{ flex: 1 }}>{rule}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Footer - Registration Button */}
            <div 
              style={{
                padding: '16px 20px 20px',
                borderTop: '1px solid rgba(255, 255, 255, 0.06)',
                background: 'rgba(0, 0, 0, 0.15)',
              }}
            >
              {/* Close button for mobile */}
              <button
                onClick={handleClose}
                className="md:hidden w-full"
                style={{
                  padding: '13px 20px',
                  borderRadius: '10px',
                  fontWeight: 600,
                  fontSize: '15px',
                  textAlign: 'center',
                  color: 'rgba(255, 255, 255, 0.7)',
                  backgroundColor: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  marginBottom: '8px',
                }}
              >
                Close
              </button>

              {/* Register button */}
              <button
                onClick={handleRegister}
                disabled={!isRegistrationOpen}
                className="w-full font-[family-name:var(--font-subheading)]"
                style={{
                  padding: '15px 20px',
                  borderRadius: '10px',
                  fontWeight: 700,
                  fontSize: '15px',
                  textAlign: 'center',
                  color: '#ffffff',
                  background: isRegistrationOpen 
                    ? 'linear-gradient(135deg, #F2C66D, #B0568F)' 
                    : 'rgba(255, 255, 255, 0.1)',
                  boxShadow: isRegistrationOpen 
                    ? '0 4px 16px -2px rgba(242, 198, 109, 0.4)' 
                    : 'none',
                  transition: 'all 0.2s ease',
                  cursor: isRegistrationOpen ? 'pointer' : 'not-allowed',
                  opacity: isRegistrationOpen ? 1 : 0.5,
                }}
              >
                {isRegistrationOpen ? '🎮 Register Now' : 'Registration Opens Soon'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
