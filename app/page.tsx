"use client";

import { useState } from "react";
import IntroScreen from "@/components/intro/IntroScreen";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/hero/HeroSection";
import AboutCollege from "@/components/about/AboutCollege";
import AboutAagaaz from "@/components/about/AboutAagaaz";
import EventsSection from "@/components/events/EventsSection";
import ScheduleSection from "@/components/schedule/ScheduleSection";
import TeamSection from "@/components/team/TeamSection";
import Footer from "@/components/footer/Footer";

export default function HomePage() {
  const [showIntro, setShowIntro] = useState(true);
  const [introComplete, setIntroComplete] = useState(false);

  const handleIntroComplete = () => {
    setShowIntro(false);
    setIntroComplete(true);
  };

  return (
    <>
      {showIntro && <IntroScreen onComplete={handleIntroComplete} />}
      
      {introComplete && (
        <main className="relative">
          <Navbar />
          <HeroSection />
          <AboutCollege />
          <AboutAagaaz />
          <EventsSection />
          <ScheduleSection />
          <TeamSection />
          <Footer />
        </main>
      )}
    </>
  );
}
