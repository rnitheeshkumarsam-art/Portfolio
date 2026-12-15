"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Code2, Globe, BrainCircuit, Wrench, Sparkles } from "lucide-react";
import { portfolioConfig } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ExplodeCardStage, MotionSectionStage } from "@/components/ui/MotionSectionStage";

const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  languages: Code2,
  web: Globe,
  aiml: BrainCircuit,
  tools: Wrench,
};

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const visibleCategories =
    selectedCategory === "all"
      ? portfolioConfig.skillCategories
      : portfolioConfig.skillCategories.filter((c) => c.id === selectedCategory);

  return (
    <MotionSectionStage
      id="skills"
      className="py-14 sm:py-20 lg:flex lg:min-h-[calc(100vh-4rem)] lg:flex-col lg:justify-center lg:py-16"
    >
      <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-8 lg:px-12 xl:px-16">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end lg:gap-8">
          <SectionHeader
            eyebrow="03 // Technical Skills"
            title="Engineering &amp; AI Stack"
            subtitle="Interactive skill matrix spanning core programming, web systems, machine intelligence, and developer tooling."
          />

          {/* Interactive category filter */}
          <div className="mb-7 flex flex-wrap gap-2 lg:mb-10 lg:justify-end">
            <motion.button
              type="button"
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.92 }}
              onClick={() => setSelectedCategory("all")}
              className={`min-h-[44px] rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-all lg:min-h-0 ${
                selectedCategory === "all"
                  ? "border border-[#D4AF37] bg-[#D4AF37] text-[#211710] shadow-[0_0_18px_rgba(212,175,55,0.3)]"
                  : "border border-[#D4AF37]/25 bg-[#302116]/75 text-[#BDB09C] hover:border-[#D4AF37]/60 hover:text-[#F5EFE3]"
              }`}
            >
              All Domains
            </motion.button>
            {portfolioConfig.skillCategories.map((cat) => (
              <motion.button
                key={cat.id}
                type="button"
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.92 }}
                onClick={() => setSelectedCategory(cat.id)}
                className={`min-h-[44px] rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-all lg:min-h-0 ${
                  selectedCategory === cat.id
                    ? "border border-[#D4AF37] bg-[#D4AF37] text-[#211710] shadow-[0_0_18px_rgba(212,175,55,0.3)]"
                    : "border border-[#D4AF37]/25 bg-[#302116]/75 text-[#BDB09C] hover:border-[#D4AF37]/60 hover:text-[#F5EFE3]"
                }`}
              >
                {cat.title}
              </motion.button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category, idx) => {
              const Icon = CATEGORY_ICONS[category.id] || Sparkles;
              return (
                <motion.div
                  key={category.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.78, rotate: idx % 2 === 0 ? -7 : 7 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full"
                >
                  <ExplodeCardStage
                    index={idx}
                    variant="diagonal-explode"
                    className="h-full"
                  >
                    <div className="glass-panel glass-panel-hover h-full rounded-3xl p-5 sm:p-6 lg:p-7">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-center gap-3.5">
                          <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#D4AF37]/35 bg-[#211710]/85 text-[#D4AF37] shadow-[0_0_18px_rgba(212,175,55,0.16)]">
                            <Icon className="h-5 w-5" />
                          </div>
                          <div>
                            <h3 className="font-[family-name:var(--font-space)] text-lg font-bold text-[#F5EFE3] sm:text-xl">
                              {category.title}
                            </h3>
                            <p className="text-xs text-[#BDB09C]">{category.tagline}</p>
                          </div>
                        </div>
                        <span className="shrink-0 rounded-full border border-[#D4AF37]/30 bg-[#211710]/85 px-2.5 py-1 font-mono text-[11px] text-[#E8D5A3]">
                          {category.skills.length} tools
                        </span>
                      </div>

                      <div className="mt-5 grid grid-cols-1 gap-2.5 min-[481px]:grid-cols-2 lg:grid-cols-3">
                        {category.skills.map((skill) => (
                          <motion.div
                            key={skill.name}
                            whileHover={{ y: -4, scale: 1.03 }}
                            whileTap={{ scale: 0.96 }}
                            transition={{ type: "spring", stiffness: 320, damping: 20 }}
                            className="group relative overflow-hidden rounded-2xl border border-[#D4AF37]/20 bg-[#211710]/80 p-3.5 transition-colors hover:border-[#FFD700]/75 hover:bg-[#211710] hover:shadow-[0_0_20px_rgba(212,175,55,0.2)]"
                          >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-[family-name:var(--font-space)] text-sm font-semibold text-[#F5EFE3] group-hover:text-[#E8D5A3]">
                              {skill.name}
                            </span>
                            <span className="h-2 w-2 rounded-full bg-[#D4AF37]/70 transition-all group-hover:scale-125 group-hover:bg-[#FFD700] group-hover:shadow-[0_0_12px_#FFD700]" />
                          </div>
                          <p className="mt-1.5 text-xs leading-relaxed text-[#BDB09C]">
                            {skill.focus}
                          </p>
                        </motion.div>
                      ))}
                    </div>
                    </div>
                  </ExplodeCardStage>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </MotionSectionStage>
  );
}
