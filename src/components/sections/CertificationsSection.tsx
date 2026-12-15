"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award, ShieldCheck } from "lucide-react";
import { portfolioConfig } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";
import {
  ExplodeCardStage,
  MotionSectionStage,
} from "@/components/ui/MotionSectionStage";

export function CertificationsSection() {
  return (
    <MotionSectionStage
      id="certifications"
      className="py-14 sm:py-20 lg:flex lg:min-h-[calc(100vh-4rem)] lg:flex-col lg:justify-center lg:py-16"
    >
      <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-8 lg:px-12 xl:px-16">
        <SectionHeader
          eyebrow="06 // Certifications"
          title="Verified Credentials &amp; Certifications"
          subtitle="Academic honors, industry certifications, internship credentials, and national hackathon participation."
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6">
          {portfolioConfig.certifications.map((cert, idx) => (
            <ExplodeCardStage
              key={cert.id}
              index={idx}
              variant="flip-scatter"
            >
              <motion.div
                whileHover={{ y: -6, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 280, damping: 22 }}
                className="glass-panel glass-panel-hover group flex h-full flex-col justify-between rounded-3xl p-5 sm:p-7 lg:p-8"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/35 bg-[#211710]/85 px-3 py-1 font-mono text-[10px] tracking-wider text-[#E8D5A3] uppercase">
                      <ShieldCheck className="h-3.5 w-3.5 text-[#D4AF37]" />
                      {cert.category}
                    </span>
                    {cert.badge && (
                      <span className="rounded-full border border-[#D4AF37]/50 bg-[#D4AF37]/15 px-3 py-1 font-mono text-[10px] font-semibold text-[#E8D5A3]">
                        {cert.badge}
                      </span>
                    )}
                  </div>

                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#D4AF37]/35 bg-[#211710]/85 text-[#D4AF37] shadow-[0_0_18px_rgba(212,175,55,0.16)] transition-colors group-hover:border-[#D4AF37]">
                    <Award className="h-5 w-5" />
                  </div>
                </div>

                <div className="mt-6 border-t border-[#D4AF37]/15 pt-5">
                  <h3 className="font-[family-name:var(--font-space)] text-lg font-bold text-[#F5EFE3] transition-colors group-hover:text-[#E8D5A3] sm:text-xl lg:text-2xl">
                    {cert.title}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-[#D4AF37]">
                    {cert.issuer}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#BDB09C] sm:text-sm">
                    {cert.subtitle}
                  </p>
                </div>
              </motion.div>
            </ExplodeCardStage>
          ))}
        </div>
      </div>
    </MotionSectionStage>
  );
}
