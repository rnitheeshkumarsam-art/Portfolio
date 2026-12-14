"use client";

import React from "react";
import { motion } from "framer-motion";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "left",
}: SectionHeaderProps) {
  const isCenter = align === "center";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-9 sm:mb-12 lg:mb-14 ${
        isCenter ? "mx-auto max-w-3xl text-center" : "max-w-3xl"
      }`}
    >
      <div
        className={`mb-4 inline-flex items-center gap-2.5 rounded-full border border-[#D4AF37]/30 bg-[#302116]/80 px-3.5 py-1 font-mono text-xs tracking-[0.2em] text-[#E8D5A3] uppercase ${
          isCenter ? "mx-auto" : ""
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37] shadow-[0_0_8px_#D4AF37]" />
        {eyebrow}
      </div>

      <h2 className="font-[family-name:var(--font-space)] text-[clamp(1.65rem,3.6vw,3rem)] leading-[1.15] font-bold tracking-tight text-[#F5EFE3]">
        <span className="text-gradient-ai">{title}</span>
      </h2>

      {subtitle && (
        <p className="mt-3.5 text-[clamp(0.92rem,1.25vw,1.125rem)] leading-relaxed text-[#BDB09C]">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
