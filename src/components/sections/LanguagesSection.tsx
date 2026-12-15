"use client";

import React from "react";
import { motion } from "framer-motion";
import { Languages } from "lucide-react";
import { portfolioConfig } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ExplodeCardStage, MotionSectionStage } from "@/components/ui/MotionSectionStage";

export function LanguagesSection() {
  return (
    <MotionSectionStage id="languages" className="py-12 sm:py-16 lg:py-20">
      <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-8 lg:px-12 xl:px-16">
        <SectionHeader
          eyebrow="08 // Languages"
          title="Communication Proficiency"
          subtitle="Bilingual technical and collaborative communication across regional and global engineering teams."
        />

        <div className="grid grid-cols-1 gap-6 min-[481px]:grid-cols-2">
          {portfolioConfig.languages.map((lang, idx) => (
            <ExplodeCardStage
              key={lang.name}
              index={idx}
              variant="wave-split"
            >
              <motion.div
                whileHover={{ y: -6, scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 280, damping: 22 }}
                className="glass-panel glass-panel-hover flex h-full items-center justify-between rounded-3xl p-6 sm:p-8"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#D4AF37]/35 bg-[#211710]/85 text-[#D4AF37]">
                    <Languages className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-[family-name:var(--font-space)] text-xl font-bold text-[#F5EFE3]">
                      {lang.name}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-[#E8D5A3]">
                      {lang.proficiency}
                    </p>
                  </div>
                </div>
                <span className="font-[family-name:var(--font-space)] text-2xl font-bold text-[#D4AF37]/45">
                  {lang.scriptSample}
                </span>
              </motion.div>
            </ExplodeCardStage>
          ))}
        </div>
      </div>
    </MotionSectionStage>
  );
}
