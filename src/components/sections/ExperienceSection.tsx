"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Briefcase,
  MapPin,
  Calendar,
  Pencil,
  Check,
  RotateCcw,
  Plus,
  Trash2,
} from "lucide-react";
import { portfolioConfig } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { MotionSectionStage } from "@/components/ui/MotionSectionStage";

const EXP_STORAGE_KEY = "rnk_portfolio_experience_v1";

interface EditableExperienceState {
  duration: string;
  responsibilities: string[];
}

export function ExperienceSection() {
  const baseExp = portfolioConfig.experience[0];

  const [isEditing, setIsEditing] = useState(false);
  const [duration, setDuration] = useState(baseExp.duration);
  const [responsibilities, setResponsibilities] = useState<string[]>(
    baseExp.responsibilities
  );
  const [draftDuration, setDraftDuration] = useState(baseExp.duration);
  const [draftResponsibilities, setDraftResponsibilities] = useState<string[]>(
    baseExp.responsibilities
  );

  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      try {
        const saved = localStorage.getItem(EXP_STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved) as EditableExperienceState;
          if (parsed.duration) {
            setDuration(parsed.duration);
            setDraftDuration(parsed.duration);
          }
          if (
            Array.isArray(parsed.responsibilities) &&
            parsed.responsibilities.length > 0
          ) {
            setResponsibilities(parsed.responsibilities);
            setDraftResponsibilities(parsed.responsibilities);
          }
        }
      } catch {
        // Ignore storage errors
      }
    });
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handleSave = () => {
    const cleanedDuration = draftDuration.trim() || baseExp.duration;
    const cleanedResp = draftResponsibilities
      .map((r) => r.trim())
      .filter(Boolean);
    const finalResp =
      cleanedResp.length > 0 ? cleanedResp : baseExp.responsibilities;

    setDuration(cleanedDuration);
    setResponsibilities(finalResp);
    setDraftDuration(cleanedDuration);
    setDraftResponsibilities(finalResp);
    setIsEditing(false);

    try {
      localStorage.setItem(
        EXP_STORAGE_KEY,
        JSON.stringify({
          duration: cleanedDuration,
          responsibilities: finalResp,
        })
      );
    } catch {
      // Ignore
    }
  };

  const handleReset = () => {
    setDuration(baseExp.duration);
    setResponsibilities(baseExp.responsibilities);
    setDraftDuration(baseExp.duration);
    setDraftResponsibilities(baseExp.responsibilities);
    setIsEditing(false);
    try {
      localStorage.removeItem(EXP_STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  return (
    <MotionSectionStage
      id="experience"
      className="py-14 sm:py-20 lg:flex lg:min-h-[calc(100vh-4rem)] lg:flex-col lg:justify-center lg:py-16"
    >
      <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-8 lg:px-12 xl:px-16">
        <SectionHeader
          eyebrow="05 // Experience"
          title="Industry Experience"
          subtitle="Applied machine learning industry exposure with editable duration and responsibility fields ready for your verified details."
        />

        <motion.div
          whileHover={{ y: -4, scale: 1.008 }}
          transition={{ type: "spring", stiffness: 260, damping: 22 }}
          className="glass-panel glass-panel-hover rounded-3xl p-5 sm:p-8 lg:p-10"
        >
          <div className="flex flex-col justify-between gap-6 border-b border-[#D4AF37]/20 pb-7 lg:flex-row lg:items-center">
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#D4AF37]/40 bg-[#211710]/85 text-[#D4AF37] shadow-[0_0_22px_rgba(212,175,55,0.18)]">
                <Briefcase className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-[family-name:var(--font-space)] text-2xl font-bold text-[#F5EFE3] sm:text-3xl">
                  {baseExp.role}
                </h3>
                <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#BDB09C]">
                  <span className="font-semibold text-[#E8D5A3]">
                    {baseExp.organization}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[#BDB09C]">
                    <MapPin className="h-4 w-4 text-[#D4AF37]" />
                    {baseExp.location}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/35 bg-[#211710]/85 px-4 py-2 font-mono text-xs text-[#E8D5A3]">
                <Calendar className="h-3.5 w-3.5 text-[#D4AF37]" />
                <span>{duration}</span>
              </div>

              <button
                type="button"
                onClick={() => setIsEditing((prev) => !prev)}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#D4AF37]/30 bg-[#211710]/70 px-3.5 py-2 text-xs font-medium text-[#E8D5A3] transition hover:border-[#D4AF37] hover:text-[#F5EFE3] lg:min-h-0"
              >
                <Pencil className="h-3.5 w-3.5 text-[#D4AF37]" />
                {isEditing ? "Cancel Edit" : "Edit Details"}
              </button>
            </div>
          </div>

          {!isEditing ? (
            <div className="mt-7">
              <h4 className="font-mono text-xs tracking-widest text-[#D4AF37] uppercase">
                Responsibilities &amp; Contributions
              </h4>
              <ul className="mt-4 space-y-3">
                {responsibilities.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 rounded-2xl border border-[#D4AF37]/20 bg-[#211710]/75 px-4 py-3.5 text-sm leading-relaxed text-[#BDB09C]"
                  >
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#D4AF37] shadow-[0_0_8px_#D4AF37]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <div className="mt-7 space-y-5">
              <div>
                <label className="block font-mono text-xs tracking-widest text-[#D4AF37] uppercase">
                  Internship Duration (Editable)
                </label>
                <input
                  type="text"
                  value={draftDuration}
                  onChange={(e) => setDraftDuration(e.target.value)}
                  placeholder="e.g., May 2025 – June 2025"
                  className="mt-2 w-full rounded-xl border border-[#D4AF37]/35 bg-[#211710]/90 px-4 py-2.5 text-sm text-[#F5EFE3] outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="font-mono text-xs tracking-widest text-[#D4AF37] uppercase">
                    Responsibilities (Editable)
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setDraftResponsibilities((prev) => [...prev, ""])
                    }
                    className="inline-flex items-center gap-1 rounded-lg border border-[#D4AF37]/35 bg-[#D4AF37]/12 px-2.5 py-1 text-xs font-medium text-[#E8D5A3] hover:bg-[#D4AF37]/20"
                  >
                    <Plus className="h-3.5 w-3.5" /> Add Bullet
                  </button>
                </div>

                <div className="mt-2.5 space-y-2.5">
                  {draftResponsibilities.map((resp, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <input
                        type="text"
                        value={resp}
                        onChange={(e) => {
                          const next = [...draftResponsibilities];
                          next[idx] = e.target.value;
                          setDraftResponsibilities(next);
                        }}
                        placeholder="Describe a verified internship responsibility..."
                        className="w-full rounded-xl border border-[#D4AF37]/35 bg-[#211710]/90 px-4 py-2.5 text-sm text-[#F5EFE3] outline-none focus:border-[#D4AF37]"
                      />
                      {draftResponsibilities.length > 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            setDraftResponsibilities((prev) =>
                              prev.filter((_, i) => i !== idx)
                            )
                          }
                          aria-label="Remove responsibility"
                          className="rounded-xl border border-[#D4AF37]/25 p-2.5 text-[#BDB09C] hover:border-red-400/50 hover:text-red-300"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleSave}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#D4AF37] px-5 py-2.5 text-xs font-semibold text-[#211710] shadow-[0_0_18px_rgba(212,175,55,0.3)] hover:bg-[#E8D5A3] lg:min-h-0"
                >
                  <Check className="h-4 w-4" /> Save Changes
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#D4AF37]/30 bg-[#211710]/70 px-4 py-2.5 text-xs font-medium text-[#BDB09C] hover:text-[#F5EFE3] lg:min-h-0"
                >
                  <RotateCcw className="h-3.5 w-3.5" /> Reset Default
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </MotionSectionStage>
  );
}
