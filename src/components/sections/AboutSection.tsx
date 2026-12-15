"use client";

import React from "react";
import { motion } from "framer-motion";
import { BrainCircuit, Layers, Sparkles, Compass, Download } from "lucide-react";
import { portfolioConfig } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { MagneticWrapper } from "@/components/ui/MagneticButton";
import { ExplodeCardStage, MotionSectionStage } from "@/components/ui/MotionSectionStage";

const STAT_ICONS = [Layers, Sparkles, BrainCircuit, Compass];

export function AboutSection() {
  const { about, identity } = portfolioConfig;

  return (
    <MotionSectionStage
      id="about"
      className="py-14 sm:py-20 lg:flex lg:min-h-[calc(100vh-4rem)] lg:flex-col lg:justify-center lg:py-16"
    >
      <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-8 lg:px-12 xl:px-16">
        <SectionHeader
          eyebrow="01 // About Me"
          title={about.heading}
          subtitle="Engineering practical artificial intelligence systems grounded in strong computer science fundamentals."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-10">
          {/* Narrative Block */}
          <ExplodeCardStage index={0} variant="lateral-alternate" className="lg:col-span-7">
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              className="glass-panel glass-panel-hover flex h-full flex-col justify-between rounded-3xl p-5 sm:p-7 lg:p-9"
            >
            <div className="space-y-4 text-sm leading-relaxed sm:text-base lg:text-[1.0625rem]">
              {about.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className={
                    index === 0
                      ? "font-medium text-[#F5EFE3]"
                      : "text-[#BDB09C]"
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-7">
              <div className="flex flex-wrap gap-2.5 border-t border-[#D4AF37]/20 pt-5">
                {[
                  "Machine Learning",
                  "Deep Learning",
                  "Computer Vision",
                  "AI Automation",
                  "Intelligent Software",
                ].map((interest) => (
                  <motion.span
                    key={interest}
                    whileHover={{ scale: 1.07, y: -2 }}
                    whileTap={{ scale: 0.94 }}
                    className="rounded-full border border-[#D4AF37]/30 bg-[#211710]/80 px-3.5 py-1.5 text-xs font-medium text-[#E8D5A3] transition-colors hover:border-[#FFD700]/70 hover:text-[#F5EFE3]"
                  >
                    {interest}
                  </motion.span>
                ))}
              </div>

              {identity.resumeAvailable && (
                <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-[#D4AF37]/15 pt-5">
                  <MagneticWrapper className="w-full sm:w-auto">
                    <a
                      href={identity.resumePath}
                      download={identity.resumeDownloadName}
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2.5 rounded-full border border-[#D4AF37]/45 bg-[#211710]/85 px-6 py-3 text-sm font-medium text-[#F5EFE3] transition-all duration-300 hover:border-[#D4AF37] hover:bg-[#302116] hover:shadow-[0_0_24px_rgba(212,175,55,0.22)] sm:w-auto"
                    >
                      <Download className="h-4 w-4 text-[#D4AF37]" />
                      Download CV
                    </a>
                  </MagneticWrapper>
                </div>
              )}
            </div>
            </motion.div>
          </ExplodeCardStage>

          {/* Animated Statistics Bento Grid */}
          <div className="grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 lg:col-span-5">
            {about.stats.map((stat, idx) => {
              const Icon = STAT_ICONS[idx % STAT_ICONS.length];
              return (
                <ExplodeCardStage
                  key={stat.label}
                  index={idx}
                  variant="diagonal-explode"
                >
                  <motion.div
                    whileHover={{ y: -6, scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className="glass-panel glass-panel-hover group relative h-full overflow-hidden rounded-2xl p-6"
                  >
                    <div className="pointer-events-none absolute -top-10 -right-10 h-28 w-28 rounded-full bg-[#D4AF37]/10 blur-2xl transition-opacity group-hover:opacity-100" />
                    <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl border border-[#D4AF37]/35 bg-[#211710]/85 text-[#D4AF37]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="font-[family-name:var(--font-space)] text-3xl font-bold tracking-tight text-[#F5EFE3] sm:text-4xl">
                      <span className="text-gradient-ai">{stat.value}</span>
                    </div>
                    <h3 className="mt-2 text-sm font-semibold text-[#F5EFE3]">
                      {stat.label}
                    </h3>
                    <p className="mt-1 text-xs text-[#BDB09C]">{stat.detail}</p>
                  </motion.div>
                </ExplodeCardStage>
              );
            })}
          </div>
        </div>
      </div>
    </MotionSectionStage>
  );
}
