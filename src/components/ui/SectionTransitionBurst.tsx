"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import {
  createDeterministicShards,
  PortfolioSectionId,
  SECTION_EFFECTS,
  SECTION_TRANSITION_EVENT,
  SectionTransitionEventDetail,
} from "@/lib/motionOrchestrator";
import { useSafeReducedMotion } from "@/hooks/useHydrationSafe";

interface ActiveBurst {
  id: number;
  sectionId: PortfolioSectionId;
  origin: { x: number; y: number };
}

export function SectionTransitionBurst() {
  const prefersReducedMotion = useSafeReducedMotion();
  const [burst, setBurst] = useState<ActiveBurst | null>(null);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    mass: 0.35,
  });

  useEffect(() => {
    let clearTimer: ReturnType<typeof setTimeout> | null = null;

    const handleTransition = (e: Event) => {
      const custom = e as CustomEvent<SectionTransitionEventDetail>;
      const detail = custom.detail;
      if (!detail) return;

      const fallbackX = typeof window !== "undefined" ? window.innerWidth / 2 : 0;
      const fallbackY = typeof window !== "undefined" ? 48 : 0;

      setBurst({
        id: detail.timestamp,
        sectionId: detail.sectionId,
        origin: detail.origin ?? { x: fallbackX, y: fallbackY },
      });

      if (clearTimer) clearTimeout(clearTimer);
      clearTimer = setTimeout(() => {
        setBurst(null);
      }, 780);
    };

    window.addEventListener(SECTION_TRANSITION_EVENT, handleTransition);
    return () => {
      window.removeEventListener(SECTION_TRANSITION_EVENT, handleTransition);
      if (clearTimer) clearTimeout(clearTimer);
    };
  }, []);

  const profile = burst ? SECTION_EFFECTS[burst.sectionId] : null;
  const shards = profile
    ? createDeterministicShards(profile.particleCount, profile.burstScale)
    : [];

  return (
    <>
      {/* Top Metallic Gold Scroll Energy Beam */}
      {!prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed top-0 right-0 left-0 z-[70] h-[2px] bg-transparent"
        >
          <motion.div
            style={{ scaleX: smoothProgress, transformOrigin: "0% 50%" }}
            className="h-full w-full bg-gradient-to-r from-[#D4AF37] via-[#FFD700] to-[#F5EFE3] shadow-[0_0_12px_rgba(255,215,0,0.85)]"
          />
        </div>
      )}

      {/* Signature Section Explosion & Transition FX Overlay */}
      <AnimatePresence>
        {!prefersReducedMotion && burst && profile && (
          <motion.div
            key={burst.id}
            aria-hidden="true"
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.25 } }}
            className="pointer-events-none fixed inset-0 z-[65] overflow-hidden"
          >
            {/* 1. Touch / Click Origin Point Mini-Explosion */}
            <div
              className="absolute"
              style={{ left: burst.origin.x, top: burst.origin.y }}
            >
              <motion.span
                initial={{ scale: 0.2, opacity: 0.95 }}
                animate={{ scale: 4.5, opacity: 0 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="block h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#FFD700] shadow-[0_0_24px_rgba(255,215,0,0.8)]"
              />
              {shards.slice(0, 14).map((s) => (
                <motion.span
                  key={`tap-${s.id}`}
                  initial={{ x: 0, y: 0, scale: 1.1, opacity: 1, rotate: 0 }}
                  animate={{
                    x: s.dx * 0.45,
                    y: Math.abs(s.dy) * 0.48 + 18,
                    scale: 0,
                    opacity: 0,
                    rotate: s.rotate,
                  }}
                  transition={{
                    duration: 0.58,
                    delay: s.delay,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  style={{
                    width: Math.max(4, s.size * 0.8),
                    height: Math.max(4, s.size * 0.8),
                    backgroundColor:
                      s.id % 2 === 0 ? profile.accentHex : profile.secondaryHex,
                  }}
                  className={`absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 shadow-[0_0_10px_#FFD700] ${
                    s.isDiamond ? "rotate-45 rounded-[2px]" : "rounded-full"
                  }`}
                />
              ))}
            </div>

            {/* 2. Full-Viewport Signature Section Effect */}
            {profile.variant === "vortex-nova" && (
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  initial={{ scale: 0.25, rotate: -60, opacity: 0.7 }}
                  animate={{ scale: 2.2, rotate: 120, opacity: 0 }}
                  transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
                  className="h-72 w-72 rounded-full border border-dashed border-[#FFD700]/70 shadow-[0_0_60px_rgba(255,215,0,0.35)]"
                />
              </div>
            )}

            {profile.variant === "origami-shatter" && (
              <>
                <motion.div
                  initial={{ x: "0%", opacity: 0.35 }}
                  animate={{ x: "-100%", opacity: 0 }}
                  transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-y-0 left-0 w-1/2 border-r border-[#FFD700]/50 bg-gradient-to-r from-[#211710]/30 to-[#D4AF37]/15"
                />
                <motion.div
                  initial={{ x: "0%", opacity: 0.35 }}
                  animate={{ x: "100%", opacity: 0 }}
                  transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-y-0 right-0 w-1/2 border-l border-[#FFD700]/50 bg-gradient-to-l from-[#211710]/30 to-[#D4AF37]/15"
                />
              </>
            )}

            {profile.variant === "chrono-tilt" && (
              <motion.div
                initial={{ scaleY: 0, opacity: 0.9 }}
                animate={{ scaleY: 1, opacity: 0 }}
                transition={{ duration: 0.62, ease: "easeOut" }}
                style={{ transformOrigin: "50% 0%" }}
                className="mx-auto h-full w-1 bg-gradient-to-b from-[#FFD700] via-[#E8D5A3] to-transparent shadow-[0_0_32px_#FFD700]"
              />
            )}

            {profile.variant === "matrix-explode" && (
              <motion.div
                initial={{ scale: 0.3, rotate: 45, opacity: 0.8 }}
                animate={{ scale: 2.6, rotate: 90, opacity: 0 }}
                transition={{ duration: 0.64, ease: [0.16, 1, 0.3, 1] }}
                className="bg-neural-grid absolute top-1/2 left-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-3xl border border-[#FFD700]/60 shadow-[0_0_48px_rgba(212,175,55,0.4)]"
              />
            )}

            {profile.variant === "cyber-dive" && (
              <>
                <motion.div
                  initial={{ top: "0%", opacity: 0.9 }}
                  animate={{ top: "100%", opacity: 0 }}
                  transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute right-0 left-0 h-1 bg-gradient-to-r from-transparent via-[#FFD700] to-transparent shadow-[0_0_24px_#FFD700]"
                />
                <motion.div
                  initial={{ bottom: "0%", opacity: 0.7 }}
                  animate={{ bottom: "100%", opacity: 0 }}
                  transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute right-0 left-0 h-0.5 bg-gradient-to-r from-transparent via-[#E8D5A3] to-transparent shadow-[0_0_18px_#E8D5A3]"
                />
              </>
            )}

            {profile.variant === "wormhole-spin" && (
              <div className="absolute inset-0 flex items-center justify-center">
                {[1, 2, 3].map((ring) => (
                  <motion.div
                    key={ring}
                    initial={{
                      scale: 0.2 * ring,
                      rotate: ring % 2 === 0 ? -90 : 90,
                      opacity: 0.75,
                    }}
                    animate={{
                      scale: 2.4 - ring * 0.3,
                      rotate: ring % 2 === 0 ? 180 : -180,
                      opacity: 0,
                    }}
                    transition={{
                      duration: 0.68,
                      delay: ring * 0.05,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="absolute h-64 w-64 rounded-full border border-[#D4AF37]/65"
                  />
                ))}
              </div>
            )}

            {profile.variant === "quadrant-burst" && (
              <div className="absolute inset-0">
                {[
                  { x: "-45vw", y: "-40vh" },
                  { x: "45vw", y: "-40vh" },
                  { x: "-45vw", y: "40vh" },
                  { x: "45vw", y: "40vh" },
                ].map((pos, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ x: 0, y: 0, scale: 0.4, opacity: 0.85 }}
                    animate={{ x: pos.x, y: pos.y, scale: 2.2, opacity: 0 }}
                    transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute top-1/2 left-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-[#FFD700]/70 shadow-[0_0_26px_rgba(255,215,0,0.45)]"
                  />
                ))}
              </div>
            )}

            {(profile.variant === "shockwave-nova" ||
              profile.variant === "singularity-pulse" ||
              profile.variant === "wave-morph") && (
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  initial={{ scale: 0.15, opacity: 0.9 }}
                  animate={{ scale: 3.4, opacity: 0 }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  className="h-56 w-56 rounded-full border-2 border-[#FFD700]/80 shadow-[0_0_50px_rgba(255,215,0,0.6)]"
                />
                <motion.div
                  initial={{ scale: 0.08, opacity: 0.75 }}
                  animate={{ scale: 2.5, opacity: 0 }}
                  transition={{
                    duration: 0.68,
                    delay: 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="absolute h-56 w-56 rounded-full border border-[#E8D5A3]/75"
                />
              </div>
            )}

            {/* 3. Center Radial Particle Explosion Shards */}
            <div className="absolute top-1/2 left-1/2">
              {shards.map((shard) => (
                <motion.span
                  key={shard.id}
                  initial={{
                    x: 0,
                    y: 0,
                    scale: 1.4,
                    opacity: 0.95,
                    rotate: 0,
                  }}
                  animate={{
                    x: shard.dx * 1.5,
                    y: shard.dy * 1.35,
                    scale: 0,
                    opacity: 0,
                    rotate: shard.rotate,
                  }}
                  transition={{
                    duration: 0.68,
                    delay: shard.delay,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  style={{
                    width: shard.size,
                    height: shard.size,
                    backgroundColor:
                      shard.id % 2 === 0
                        ? profile.accentHex
                        : profile.secondaryHex,
                  }}
                  className={`absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 shadow-[0_0_12px_rgba(255,215,0,0.85)] ${
                    shard.isDiamond ? "rotate-45 rounded-[2px]" : "rounded-full"
                  }`}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
