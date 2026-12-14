"use client";

import React from "react";
import { motion } from "framer-motion";
import { Languages } from "lucide-react";
import { portfolioConfig } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function LanguagesSection() {
  return (
    <section id="languages" className="relative py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="08 // Languages"
          title="Communication Proficiency"
          subtitle="Bilingual technical and collaborative communication across regional and global engineering teams."
        />

        <div className="grid grid-cols-1 gap-6 min-[481px]:grid-cols-2">
          {portfolioConfig.languages.map((lang, idx) => (
            <motion.div
              key={lang.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -4 }}
              className="glass-panel glass-panel-hover flex items-center justify-between rounded-3xl p-6 sm:p-8"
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
          ))}
        </div>
      </div>
    </section>
  );
}
