"use client";

import { useState, useEffect } from "react";

import { motion } from "framer-motion";

interface TimeLeft {

  days: number;

  hours: number;

  minutes: number;

  seconds: number;

}

export default function Countdown({ targetDate }: { targetDate: string }) {

  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {

    const calculateTimeLeft = (): TimeLeft => {

      const difference = +new Date(targetDate) - +new Date();

      

      if (difference > 0) {

        return {

          days: Math.floor(difference / (1000 * 60 * 60 * 24)),

          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),

          minutes: Math.floor((difference / 1000 / 60) % 60),

          seconds: Math.floor((difference / 1000) % 60),

        };

      }

      return { days: 0, hours: 0, minutes: 0, seconds: 0 };

    };

    // Initial calculation

    setTimeLeft(calculateTimeLeft());

    // Update every second

    const timer = setInterval(() => {

      setTimeLeft(calculateTimeLeft());

    }, 1000);

    return () => clearInterval(timer);

  }, [targetDate]);

  if (!timeLeft) {

    return (

      <div className="h-24 flex items-center justify-center">

        <div className="text-[#F2C66D]">Loading...</div>

      </div>

    );

  }

  const timeUnits = [

    { label: "Days", value: timeLeft.days },

    { label: "Hours", value: timeLeft.hours },

    { label: "Minutes", value: timeLeft.minutes },

    { label: "Seconds", value: timeLeft.seconds },

  ];

  return (

    <div className="flex gap-3 sm:gap-4 md:gap-8 justify-center items-center flex-wrap">

      {timeUnits.map((unit, index) => (

        <motion.div

          key={unit.label}

          initial={{ opacity: 0, y: 20 }}

          animate={{ opacity: 1, y: 0 }}

          transition={{ delay: 1.2 + index * 0.1 }}

          className="flex flex-col items-center"

        >

          <div className="relative">

            <div className="absolute inset-0 bg-[#F2C66D]/10 blur-xl rounded-2xl" style={{ willChange: "auto" }} />

            <div className="relative bg-[#241A5A]/60 backdrop-blur-sm border border-[#F2C66D]/30 rounded-2xl px-4 py-3 sm:px-5 sm:py-4 md:px-7 md:py-5 min-w-[70px] sm:min-w-[80px] md:min-w-[100px]">

              <span className="text-2xl sm:text-3xl md:text-5xl font-bold text-[#F2C66D] font-[family-name:var(--font-heading)] tabular-nums block">

                {String(unit.value).padStart(2, "0")}

              </span>

            </div>

          </div>

          <span className="text-xs sm:text-sm md:text-base text-[#7FE7F0] mt-3 uppercase tracking-wider font-[family-name:var(--font-body)]">

            {unit.label}

          </span>

        </motion.div>

      ))}

    </div>

  );

}
