"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  PanInfo,
} from "framer-motion";
import {
  Trophy,
  Handshake,
  Users,
  Medal,
  ChevronUp,
  ChevronDown,
  Sparkles,
} from "lucide-react";
import { portfolioConfig } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useSafeReducedMotion } from "@/hooks/useHydrationSafe";
import { MotionSectionStage } from "@/components/ui/MotionSectionStage";
import { createDeterministicShards } from "@/lib/motionOrchestrator";

const ACHIEVEMENT_ICONS = {
  hackathon: Trophy,
  industry: Handshake,
  leadership: Users,
  academic: Medal,
};

const AMBIENT_PARTICLES = [
  { top: "14%", left: "10%", size: 4, delay: 0, duration: 4.8 },
  { top: "24%", right: "14%", size: 5, delay: 0.7, duration: 5.4 },
  { bottom: "20%", left: "16%", size: 4, delay: 1.2, duration: 4.4 },
  { bottom: "16%", right: "18%", size: 6, delay: 0.4, duration: 5.8 },
  { top: "55%", left: "6%", size: 3, delay: 1.8, duration: 4.2 },
];

const SLIDE_BURST_SHARDS = createDeterministicShards(14, 0.9);

export function AchievementsSection() {
  const achievements = portfolioConfig.achievements;
  const total = achievements.length;

  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const prefersReducedMotion = useSafeReducedMotion();

  const stageRef = useRef<HTMLDivElement>(null);
  const wheelLockRef = useRef(false);
  const activeIndexRef = useRef(activeIndex);

  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  const goToIndex = useCallback(
    (nextIdx: number) => {
      const clamped = Math.max(0, Math.min(total - 1, nextIdx));
      if (clamped === activeIndexRef.current) return;
      setDirection(clamped > activeIndexRef.current ? 1 : -1);
      setActiveIndex(clamped);
    },
    [total]
  );

  const stepNext = useCallback(() => {
    goToIndex(activeIndexRef.current + 1);
  }, [goToIndex]);

  const stepPrev = useCallback(() => {
    goToIndex(activeIndexRef.current - 1);
  }, [goToIndex]);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const handleWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) < 16) return;

      const idx = activeIndexRef.current;
      const goingDown = e.deltaY > 0;
      const canAdvance = goingDown ? idx < total - 1 : idx > 0;

      if (!canAdvance) {
        return;
      }

      e.preventDefault();
      if (wheelLockRef.current) return;

      wheelLockRef.current = true;
      if (goingDown) {
        goToIndex(idx + 1);
      } else {
        goToIndex(idx - 1);
      }

      setTimeout(() => {
        wheelLockRef.current = false;
      }, 480);
    };

    el.addEventListener("wheel", handleWheel, { passive: false });
    return () => el.removeEventListener("wheel", handleWheel);
  }, [goToIndex, total]);

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.y < -42 || info.velocity.y < -280) {
      stepNext();
    } else if (info.offset.y > 42 || info.velocity.y > 280) {
      stepPrev();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowDown" || e.key === "PageDown") {
      e.preventDefault();
      stepNext();
    } else if (e.key === "ArrowUp" || e.key === "PageUp") {
      e.preventDefault();
      stepPrev();
    } else if (e.key === "Home") {
      e.preventDefault();
      goToIndex(0);
    } else if (e.key === "End") {
      e.preventDefault();
      goToIndex(total - 1);
    }
  };

  const current = achievements[activeIndex];
  const Icon = ACHIEVEMENT_ICONS[current.type];

  const slideVariants = {
    enter: (dir: 1 | -1) => ({
      y: prefersReducedMotion ? 0 : dir * 92,
      opacity: 0,
      scale: prefersReducedMotion ? 1 : 0.84,
      rotateX: prefersReducedMotion ? 0 : dir * 18,
    }),
    center: {
      y: 0,
      opacity: 1,
      scale: 1,
      rotateX: 0,
    },
    exit: (dir: 1 | -1) => ({
      y: prefersReducedMotion ? 0 : dir * -92,
      opacity: 0,
      scale: prefersReducedMotion ? 1 : 1.14,
      rotateX: prefersReducedMotion ? 0 : dir * -18,
    }),
  };

  return (
    <MotionSectionStage
      id="achievements"
      className="py-14 sm:py-20 lg:flex lg:min-h-[calc(100vh-4rem)] lg:flex-col lg:justify-center lg:py-16"
    >
      <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-8 lg:px-12 xl:px-16">
        <SectionHeader
          eyebrow="07 // Achievements & Leadership"
          title="Milestones, Recognition &amp; Leadership"
          subtitle="Interactive vertical showcase — swipe, scroll, or use arrow controls to explore key honors and leadership milestones."
        />

        {/* Interactive Vertical Presentation Stage */}
        <div className="relative">
          <div
            ref={stageRef}
            tabIndex={0}
            onKeyDown={handleKeyDown}
            role="region"
            aria-roledescription="vertical achievement showcase"
            aria-label="Achievements and Leadership Showcase. Use Up and Down arrow keys to navigate."
            className="glass-panel relative overflow-hidden rounded-[2rem] border border-[#D4AF37]/30 bg-[#302116]/85 p-5 shadow-[0_30px_90px_-20px_rgba(10,6,3,0.9),0_0_50px_-25px_rgba(212,175,55,0.22)] outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]/75 sm:p-8 lg:p-11"
          >
            {/* Subtle Atmospheric Gold Backlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#D4AF37]/12 blur-[120px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#E8D5A3]/10 blur-[110px]"
            />

            {/* Subtle Animated Gold Particles */}
            {!prefersReducedMotion &&
              AMBIENT_PARTICLES.map((p, idx) => (
                <motion.span
                  key={idx}
                  aria-hidden="true"
                  style={{
                    top: p.top,
                    left: p.left,
                    right: p.right,
                    bottom: p.bottom,
                    width: p.size,
                    height: p.size,
                  }}
                  animate={{
                    y: [0, -10, 0],
                    opacity: [0.25, 0.85, 0.25],
                  }}
                  transition={{
                    duration: p.duration,
                    delay: p.delay,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="pointer-events-none absolute rounded-full bg-[#E8D5A3] shadow-[0_0_12px_rgba(212,175,55,0.8)]"
                />
              ))}

            <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              {/* Main Presentation Area (Touch-draggable vertically) */}
              <div className="lg:col-span-10">
                {/* Top Status Row */}
                <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#D4AF37]/20 pb-5">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-semibold tracking-[0.22em] text-[#D4AF37]">
                      {String(activeIndex + 1).padStart(2, "0")} /{" "}
                      {String(total).padStart(2, "0")}
                    </span>
                    <span className="h-3.5 w-px bg-[#D4AF37]/30" />
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs tracking-wider text-[#BDB09C] uppercase">
                      <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" />
                      {current.context}
                    </span>
                  </div>

                  <span className="rounded-full border border-[#D4AF37]/35 bg-[#211710]/85 px-3.5 py-1 font-mono text-[11px] font-semibold text-[#E8D5A3]">
                    {current.yearOrTag}
                  </span>
                </div>

                {/* Vertical Slide Stage */}
                <div
                  aria-live="polite"
                  className="relative flex min-h-[240px] items-center overflow-hidden sm:min-h-[260px]"
                  style={{ perspective: 1000 }}
                >
                  {/* Radial particle spark burst on every achievement switch */}
                  {!prefersReducedMotion && activeIndex >= 0 && (
                    <div
                      key={`burst-${current.id}`}
                      aria-hidden="true"
                      className="pointer-events-none absolute top-1/2 left-16 z-0"
                    >
                      <motion.span
                        initial={{ scale: 0.2, opacity: 0.8 }}
                        animate={{ scale: 2.6, opacity: 0 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        className="block h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#FFD700]/70"
                      />
                      {SLIDE_BURST_SHARDS.map((shard) => (
                        <motion.span
                          key={shard.id}
                          initial={{ x: 0, y: 0, scale: 1, opacity: 0.95 }}
                          animate={{
                            x: shard.dx * 0.7,
                            y: shard.dy * 0.7,
                            scale: 0,
                            opacity: 0,
                          }}
                          transition={{
                            duration: 0.55,
                            delay: shard.delay,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          style={{ width: shard.size, height: shard.size }}
                          className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FFD700] shadow-[0_0_10px_#FFD700]"
                        />
                      ))}
                    </div>
                  )}

                  <AnimatePresence
                    mode="wait"
                    custom={direction}
                    initial={false}
                  >
                    <motion.div
                      key={current.id}
                      custom={direction}
                      variants={slideVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={{
                        duration: prefersReducedMotion ? 0.2 : 0.45,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      drag={prefersReducedMotion ? false : "y"}
                      dragConstraints={{ top: 0, bottom: 0 }}
                      dragElastic={0.18}
                      onDragEnd={handleDragEnd}
                      className="w-full cursor-grab active:cursor-grabbing"
                    >
                      <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:gap-9">
                        {/* Prominent Gold Trophy / Achievement Emblem */}
                        <div className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-[#D4AF37]/40 bg-[#211710]/90 text-[#D4AF37] shadow-[0_0_36px_rgba(212,175,55,0.2)] sm:h-24 sm:w-24 sm:rounded-3xl">
                          <Icon className="h-8 w-8 sm:h-11 sm:w-11" />
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-[#E8D5A3]/15 sm:rounded-3xl"
                          />
                        </div>

                        {/* Title & Description */}
                        <div className="max-w-4xl">
                          <h3 className="font-[family-name:var(--font-space)] text-[clamp(1.25rem,3vw,2.25rem)] leading-snug font-bold tracking-tight text-[#F5EFE3]">
                            {current.title}
                          </h3>
                          <p className="mt-3 text-sm leading-relaxed text-[#BDB09C] sm:mt-4 sm:text-base lg:text-lg">
                            {current.description}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Bottom Hint & Quick Mobile Controls */}
                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#D4AF37]/20 pt-5">
                  <p className="font-mono text-[11px] tracking-wider text-[#BDB09C] uppercase">
                    Swipe vertically, scroll, or press ↑ / ↓ keys
                  </p>

                  {/* Mobile / Compact Controls */}
                  <div className="flex items-center gap-2 lg:hidden">
                    <button
                      type="button"
                      onClick={stepPrev}
                      disabled={activeIndex === 0}
                      aria-label="Previous achievement"
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37]/35 bg-[#211710]/90 text-[#F5EFE3] transition hover:border-[#D4AF37] disabled:cursor-not-allowed disabled:opacity-35"
                    >
                      <ChevronUp className="h-4 w-4 text-[#D4AF37]" />
                    </button>

                    <div className="flex items-center gap-1">
                      {achievements.map((item, idx) => {
                        const isActive = idx === activeIndex;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => goToIndex(idx)}
                            aria-label={`Show achievement ${idx + 1}: ${item.title}`}
                            aria-current={isActive ? "true" : undefined}
                            className="flex min-h-[44px] items-center justify-center px-1"
                          >
                            <span
                              className={`block h-2 rounded-full transition-all duration-300 ${
                                isActive
                                  ? "w-7 bg-gradient-to-r from-[#D4AF37] to-[#E8D5A3] shadow-[0_0_10px_#D4AF37]"
                                  : "w-2 bg-[#4a3525] hover:bg-[#D4AF37]/60"
                              }`}
                            />
                          </button>
                        );
                      })}
                    </div>

                    <button
                      type="button"
                      onClick={stepNext}
                      disabled={activeIndex === total - 1}
                      aria-label="Next achievement"
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37]/35 bg-[#211710]/90 text-[#F5EFE3] transition hover:border-[#D4AF37] disabled:cursor-not-allowed disabled:opacity-35"
                    >
                      <ChevronDown className="h-4 w-4 text-[#D4AF37]" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Desktop Vertical Navigation Rail: Up/Down Arrows + Animated Pagination */}
              <div className="hidden flex-col items-center justify-center gap-5 lg:col-span-2 lg:flex">
                <button
                  type="button"
                  onClick={stepPrev}
                  disabled={activeIndex === 0}
                  aria-label="Previous achievement"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37]/35 bg-[#211710]/90 text-[#E8D5A3] transition-all hover:border-[#D4AF37] hover:text-[#D4AF37] hover:shadow-[0_0_18px_rgba(212,175,55,0.28)] disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-[#D4AF37]/35 disabled:hover:shadow-none"
                >
                  <ChevronUp className="h-5 w-5" />
                </button>

                {/* Vertical Animated Pagination Indicators */}
                <div
                  role="tablist"
                  aria-label="Select achievement"
                  className="flex flex-col items-center gap-3 py-2"
                >
                  {achievements.map((item, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={`Achievement ${idx + 1}: ${item.title}`}
                        onClick={() => goToIndex(idx)}
                        className="group relative flex h-8 w-6 items-center justify-center"
                      >
                        <motion.span
                          animate={{
                            height: isActive ? 28 : 8,
                            width: 6,
                          }}
                          transition={{
                            type: "spring",
                            stiffness: 340,
                            damping: 26,
                          }}
                          className={`rounded-full transition-colors ${
                            isActive
                              ? "bg-gradient-to-b from-[#E8D5A3] to-[#D4AF37] shadow-[0_0_12px_rgba(212,175,55,0.75)]"
                              : "bg-[#5a4230] group-hover:bg-[#D4AF37]/70"
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={stepNext}
                  disabled={activeIndex === total - 1}
                  aria-label="Next achievement"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37]/35 bg-[#211710]/90 text-[#E8D5A3] transition-all hover:border-[#D4AF37] hover:text-[#D4AF37] hover:shadow-[0_0_18px_rgba(212,175,55,0.28)] disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-[#D4AF37]/35 disabled:hover:shadow-none"
                >
                  <ChevronDown className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MotionSectionStage>
  );
}
