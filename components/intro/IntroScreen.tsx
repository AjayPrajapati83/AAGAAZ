"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function IntroScreen({ onComplete }: { onComplete: () => void }) {
  const [isVisible, setIsVisible] = useState<boolean>(true);
  const videoRef = useRef<HTMLVideoElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout | undefined>(undefined);
  const [isMobile, setIsMobile] = useState<boolean>(false);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
  }, []);

  useEffect(() => {
    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      onComplete();
      return;
    }

    // Lock scroll
    document.body.style.overflow = "hidden";

    // Safety timeout: skip to hero if video hasn't started in 3s
    timeoutRef.current = setTimeout(() => {
      if (videoRef.current && videoRef.current.paused) {
        handleComplete();
      }
    }, 3000);

    return () => {
      document.body.style.overflow = "";
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [onComplete]);

  const handleComplete = () => {
    setIsVisible(false);
    
    setTimeout(() => {
      document.body.style.overflow = "";
      onComplete();
    }, 300);
  };

  const handleVideoEnd = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    handleComplete();
  };

  const handleVideoError = () => {
    console.error("Video failed to load");
    handleComplete();
  };

  const handleSkip = () => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
    handleComplete();
  };

  if (!isVisible) return null;

  const videoSrc = isMobile
    ? "/video/aagaaz_intro_mobile.mp4"
    : "/video/aagaaz_intro_desktop.mp4";

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[100] bg-black flex items-center justify-center"
        >
          <video
            ref={videoRef}
            src={videoSrc}
            autoPlay
            muted
            playsInline
            preload="auto"
            onEnded={handleVideoEnd}
            onError={handleVideoError}
            className="w-full h-full object-cover"
            aria-label="AAGAAZ introduction video"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
