"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { teamMembers } from "@/data/team";
import DepartmentRow from "./DepartmentRow";

export default function TeamSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  // Group members by department
  const groupedByDepartment: Record<string, typeof teamMembers> = {};
  teamMembers.forEach((member) => {
    if (!groupedByDepartment[member.department]) {
      groupedByDepartment[member.department] = [];
    }
    groupedByDepartment[member.department].push(member);
  });

  return (
    <section
      id="team"
      ref={ref}
      className="relative section-padding overflow-hidden"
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

      <div className="w-full flex flex-col items-center justify-center relative z-10 px-4 sm:px-6">
        <div className="w-full max-w-7xl flex flex-col items-center">
          {/* Header */}
          <div data-reveal className="w-full" style={{ marginBottom: '5rem' }}>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="w-full mb-12"
            >
              <h2 className="text-3xl md:text-5xl font-bold text-[#F2C66D] font-[family-name:var(--font-heading)] mb-4 text-center">
                Our Team
              </h2>
              <p className="text-[#7FE7F0] text-sm md:text-base tracking-[0.3em] uppercase mb-2 text-center">
                Meet the organizing committee
              </p>
              <div className="flex justify-center w-full">
                <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#F2C66D] to-transparent" />
              </div>
            </motion.div>
          </div>

          {/* Department Categories */}
          <div className="space-y-32 md:space-y-40 relative z-10 w-full">
            {Object.entries(groupedByDepartment).map(([dept, members]) => (
              <div key={dept} data-reveal>
                <DepartmentRow department={dept} members={members} />
              </div>
            ))}
          </div>

          {/* Yellow Divider Line */}
          <div className="w-full flex justify-center" style={{ marginTop: '6rem' }}>
            <div 
              className="w-full max-w-6xl h-1"
              style={{
                background: 'linear-gradient(90deg, transparent 0%, #F2C66D 20%, #F2C66D 80%, transparent 100%)',
                boxShadow: '0 0 20px rgba(242, 198, 109, 0.6)',
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
