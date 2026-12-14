"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Code2, Globe, BrainCircuit, Wrench, Sparkles } from "lucide-react";
import { portfolioConfig } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";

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
    <section id="skills" className="relative py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="03 // Technical Skills"
            title="Engineering &amp; AI Stack"
            subtitle="Interactive skill matrix spanning core programming, web systems, machine intelligence, and developer tooling."
          />

          {/* Interactive category filter */}
          <div className="mb-8 flex flex-wrap gap-2 lg:mb-14">
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className={`min-h-[44px] rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-all lg:min-h-0 ${
                selectedCategory === "all"
                  ? "border border-[#D4AF37] bg-[#D4AF37] text-[#211710] shadow-[0_0_18px_rgba(212,175,55,0.3)]"
                  : "border border-[#D4AF37]/25 bg-[#302116]/75 text-[#BDB09C] hover:border-[#D4AF37]/60 hover:text-[#F5EFE3]"
              }`}
            >
              All Domains
            </button>
            {portfolioConfig.skillCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`min-h-[44px] rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-all lg:min-h-0 ${
                  selectedCategory === cat.id
                    ? "border border-[#D4AF37] bg-[#D4AF37] text-[#211710] shadow-[0_0_18px_rgba(212,175,55,0.3)]"
                    : "border border-[#D4AF37]/25 bg-[#302116]/75 text-[#BDB09C] hover:border-[#D4AF37]/60 hover:text-[#F5EFE3]"
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="popLayout">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {visibleCategories.map((category, idx) => {
              const Icon = CATEGORY_ICONS[category.id] || Sparkles;
              return (
                <motion.div
                  key={category.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className="glass-panel glass-panel-hover rounded-3xl p-6 sm:p-8"
                >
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
                    <span className="rounded-full border border-[#D4AF37]/30 bg-[#211710]/85 px-2.5 py-1 font-mono text-[11px] text-[#E8D5A3]">
                      {category.skills.length} tools
                    </span>
                  </div>

                  <div className="mt-6 grid grid-cols-1 gap-3 min-[481px]:grid-cols-2">
                    {category.skills.map((skill) => (
                      <motion.div
                        key={skill.name}
                        whileHover={{ y: -3, scale: 1.01 }}
                        transition={{ type: "spring", stiffness: 320, damping: 22 }}
                        className="group relative overflow-hidden rounded-2xl border border-[#D4AF37]/20 bg-[#211710]/80 p-4 transition-colors hover:border-[#D4AF37]/60 hover:bg-[#211710]"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-[family-name:var(--font-space)] text-sm font-semibold text-[#F5EFE3] group-hover:text-[#E8D5A3]">
                            {skill.name}
                          </span>
                          <span className="h-2 w-2 rounded-full bg-[#D4AF37]/70 transition-all group-hover:bg-[#E8D5A3] group-hover:shadow-[0_0_10px_#D4AF37]" />
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#BDB09C]">
                          {skill.focus}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </AnimatePresence>
      </div>
    </section>
  );
}
