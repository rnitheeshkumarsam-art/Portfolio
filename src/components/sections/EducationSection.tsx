"use client";

import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, Calendar, Award, MapPin } from "lucide-react";
import { portfolioConfig } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ExplodeCardStage, MotionSectionStage } from "@/components/ui/MotionSectionStage";

export function EducationSection() {
  return (
    <MotionSectionStage
      id="education"
      className="py-14 sm:py-20 lg:flex lg:min-h-[calc(100vh-4rem)] lg:flex-col lg:justify-center lg:py-16"
    >
      <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-8 lg:px-12 xl:px-16">
        <SectionHeader
          eyebrow="02 // Education"
          title="Academic Foundation in AI &amp; ML"
          subtitle="Structured engineering specialization combining core computer science with modern machine intelligence."
        />

        <div className="relative pl-6 sm:pl-12">
          {/* Animated vertical gold timeline beam */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            style={{ originY: 0 }}
            className="absolute top-2 bottom-2 left-3 w-[2px] bg-gradient-to-b from-[#D4AF37] via-[#E8D5A3]/60 to-transparent sm:left-4"
          />

          {portfolioConfig.education.map((edu, idx) => (
            <ExplodeCardStage
              key={edu.id}
              index={idx}
              variant="wave-split"
              className="relative mb-10 last:mb-0"
            >
              {/* Glowing gold timeline node */}
              <div className="absolute top-6 -left-6 flex h-7 w-7 items-center justify-center sm:-left-11 sm:h-8 sm:w-8">
                <span className="absolute h-full w-full animate-ping rounded-full bg-[#D4AF37]/25" />
                <span className="relative flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#E8D5A3] bg-[#211710] shadow-[0_0_16px_#D4AF37]" />
              </div>

              <motion.div
                whileHover={{ y: -4, scale: 1.01 }}
                transition={{ type: "spring", stiffness: 260, damping: 22 }}
                className="glass-panel glass-panel-hover rounded-3xl p-5 sm:p-8 lg:p-10"
              >
                <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
                  <div>
                    <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/35 bg-[#211710]/85 px-3.5 py-1 font-mono text-xs text-[#E8D5A3]">
                      <Calendar className="h-3.5 w-3.5 text-[#D4AF37]" />
                      {edu.duration}
                    </div>

                    <h3 className="font-[family-name:var(--font-space)] text-xl font-bold text-[#F5EFE3] sm:text-2xl lg:text-3xl">
                      {edu.degree}
                    </h3>

                    <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#BDB09C] sm:text-base">
                      <span className="inline-flex items-center gap-2 font-medium text-[#E8D5A3]">
                        <GraduationCap className="h-4 w-4 text-[#D4AF37]" />
                        {edu.institution}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[#BDB09C]">
                        <MapPin className="h-4 w-4 text-[#D4AF37]" />
                        {edu.location}
                      </span>
                    </div>
                  </div>

                  {/* CGPA Pill */}
                  <div className="flex shrink-0 items-center gap-3 self-start rounded-2xl border border-[#D4AF37]/35 bg-[#211710]/90 px-5 py-3.5 shadow-[0_0_22px_rgba(212,175,55,0.16)]">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#D4AF37] to-[#E8D5A3] text-[#211710]">
                      <Award className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-mono text-[11px] tracking-widest text-[#BDB09C] uppercase">
                        Academic CGPA
                      </p>
                      <p className="font-[family-name:var(--font-space)] text-xl font-bold text-[#F5EFE3]">
                        {edu.cgpa}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap gap-2.5 border-t border-[#D4AF37]/20 pt-6">
                  {edu.focusAreas.map((area) => (
                    <motion.span
                      key={area}
                      whileHover={{ scale: 1.07, y: -2 }}
                      whileTap={{ scale: 0.94 }}
                      className="rounded-lg border border-[#D4AF37]/25 bg-[#211710]/75 px-3 py-1.5 text-xs font-medium text-[#E8D5A3] transition-colors hover:border-[#FFD700]/65"
                    >
                      {area}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            </ExplodeCardStage>
          ))}
        </div>
      </div>
    </MotionSectionStage>
  );
}
