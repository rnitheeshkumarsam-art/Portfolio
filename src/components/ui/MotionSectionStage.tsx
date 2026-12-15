"use client";

import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  createDeterministicShards,
  PortfolioSectionId,
  SECTION_EFFECTS,
  SECTION_TRANSITION_EVENT,
  SectionEffectVariant,
  SectionTransitionEventDetail,
} from "@/lib/motionOrchestrator";
import { useClientMounted, useSafeReducedMotion } from "@/hooks/useHydrationSafe";

interface MotionSectionStageProps {
  id: PortfolioSectionId;
  className?: string;
  children: React.ReactNode;
  onMouseMove?: React.MouseEventHandler<HTMLElement>;
  onMouseLeave?: React.MouseEventHandler<HTMLElement>;
}

interface CurveSpec {
  input: number[];
  scale: number[];
  y: number[];
  rotateZ: number[];
  rotateX: number[];
  skewX: number[];
  opacity: number[];
}

const SECTION_CURVES: Record<SectionEffectVariant, CurveSpec> = {
  "vortex-nova": {
    input: [0, 0.2, 0.88],
    scale: [1, 1, 1.18],
    y: [0, 0, -90],
    rotateZ: [0, 0, -4],
    rotateX: [0, 0, 8],
    skewX: [0, 0, 0],
    opacity: [1, 1, 0],
  },
  "origami-shatter": {
    input: [0, 0.16, 0.84, 0.98],
    scale: [0.85, 1, 1, 1.12],
    y: [70, 0, 0, -70],
    rotateZ: [-2.5, 0, 0, 2.5],
    rotateX: [12, 0, 0, -12],
    skewX: [0, 0, 0, 0],
    opacity: [0, 1, 1, 0],
  },
  "chrono-tilt": {
    input: [0, 0.17, 0.83, 0.98],
    scale: [0.84, 1, 1, 0.86],
    y: [85, 0, 0, -85],
    rotateZ: [0, 0, 0, 0],
    rotateX: [16, 0, 0, -16],
    skewX: [0, 0, 0, 0],
    opacity: [0, 1, 1, 0],
  },
  "matrix-explode": {
    input: [0, 0.06, 0.94, 0.995],
    scale: [0.88, 1, 1, 1.08],
    y: [70, 0, 0, -70],
    rotateZ: [-2, 0, 0, 2],
    rotateX: [0, 0, 0, 0],
    skewX: [0, 0, 0, 0],
    opacity: [0, 1, 1, 0],
  },
  "cyber-dive": {
    input: [0, 0.05, 0.95, 0.995],
    scale: [0.94, 1, 1, 0.94],
    y: [55, 0, 0, -55],
    rotateZ: [0, 0, 0, 0],
    rotateX: [5, 0, 0, -5],
    skewX: [0, 0, 0, 0],
    opacity: [0, 1, 1, 0],
  },
  "wormhole-spin": {
    input: [0, 0.16, 0.84, 0.98],
    scale: [0.78, 1, 1, 1.18],
    y: [90, 0, 0, -90],
    rotateZ: [6, 0, 0, -6],
    rotateX: [0, 0, 0, 0],
    skewX: [0, 0, 0, 0],
    opacity: [0, 1, 1, 0],
  },
  "quadrant-burst": {
    input: [0, 0.06, 0.94, 0.995],
    scale: [0.9, 1, 1, 1.08],
    y: [65, 0, 0, -65],
    rotateZ: [0, 0, 0, 0],
    rotateX: [-8, 0, 0, 8],
    skewX: [0, 0, 0, 0],
    opacity: [0, 1, 1, 0],
  },
  "shockwave-nova": {
    input: [0, 0.18, 0.82, 0.98],
    scale: [0.76, 1, 1, 1.18],
    y: [95, 0, 0, -95],
    rotateZ: [0, 0, 0, 0],
    rotateX: [0, 0, 0, 0],
    skewX: [0, 0, 0, 0],
    opacity: [0, 1, 1, 0],
  },
  "wave-morph": {
    input: [0, 0.18, 0.82, 0.98],
    scale: [0.84, 1, 1, 1.1],
    y: [70, 0, 0, -70],
    rotateZ: [0, 0, 0, 0],
    rotateX: [0, 0, 0, 0],
    skewX: [-6, 0, 0, 6],
    opacity: [0, 1, 1, 0],
  },
  "singularity-pulse": {
    input: [0, 0.18, 0.86, 0.99],
    scale: [1.14, 1, 1, 0.88],
    y: [85, 0, 0, -50],
    rotateZ: [0, 0, 0, 0],
    rotateX: [-8, 0, 0, 8],
    skewX: [0, 0, 0, 0],
    opacity: [0, 1, 1, 0],
  },
};

const ARRIVAL_SHARDS = createDeterministicShards(18, 1.25);

export function MotionSectionStage({
  id,
  className = "",
  children,
  onMouseMove,
  onMouseLeave,
}: MotionSectionStageProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useSafeReducedMotion();
  const [arrivalPulseKey, setArrivalPulseKey] = useState(0);

  const profile = SECTION_EFFECTS[id];
  const curve = SECTION_CURVES[profile.variant];
  const isHero = id === "hero";

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: isHero ? ["start start", "end start"] : ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 115,
    damping: 22,
    mass: 0.45,
  });

  const scale = useTransform(smoothProgress, curve.input, curve.scale);
  const y = useTransform(smoothProgress, curve.input, curve.y);
  const rotateZ = useTransform(smoothProgress, curve.input, curve.rotateZ);
  const rotateX = useTransform(smoothProgress, curve.input, curve.rotateX);
  const skewX = useTransform(smoothProgress, curve.input, curve.skewX);
  const opacity = useTransform(smoothProgress, curve.input, curve.opacity);

  // Subtle counter-drifting ambient spark parallax per section
  const emberDriftY = useTransform(smoothProgress, [0, 1], [65, -85]);
  const emberOpacity = useTransform(smoothProgress, [0, 0.15, 0.85, 1], [0, 0.8, 0.8, 0]);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | null = null;
    const onSectionTrigger = (e: Event) => {
      const custom = e as CustomEvent<SectionTransitionEventDetail>;
      if (custom.detail?.sectionId === id) {
        setArrivalPulseKey((prev) => prev + 1);
        if (timer) clearTimeout(timer);
        timer = setTimeout(() => setArrivalPulseKey(0), 900);
      }
    };

    window.addEventListener(SECTION_TRANSITION_EVENT, onSectionTrigger);
    return () => {
      window.removeEventListener(SECTION_TRANSITION_EVENT, onSectionTrigger);
      if (timer) clearTimeout(timer);
    };
  }, [id]);

  return (
    <section
      id={id}
      ref={sectionRef}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={prefersReducedMotion ? undefined : { perspective: 1300 }}
      className={`relative overflow-x-clip ${className}`}
    >
      {/* Arrival Shockwave & Exploding Embers when navigated via top Navbar */}
      <AnimatePresence>
        {!prefersReducedMotion && arrivalPulseKey > 0 && (
          <motion.div
            key={`arrival-${arrivalPulseKey}`}
            aria-hidden="true"
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 0.85, ease: "easeOut" }}
            className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
          >
            <motion.div
              initial={{ scale: 0.25, opacity: 0.85 }}
              animate={{ scale: 2.2, opacity: 0 }}
              transition={{ duration: 0.78, ease: [0.16, 1, 0.3, 1] }}
              className="absolute top-1/2 left-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#FFD700]/75 shadow-[0_0_45px_rgba(255,215,0,0.45)]"
            />
            <div className="absolute top-1/2 left-1/2">
              {ARRIVAL_SHARDS.map((shard) => (
                <motion.span
                  key={shard.id}
                  initial={{ x: 0, y: 0, scale: 1.3, opacity: 1, rotate: 0 }}
                  animate={{
                    x: shard.dx * 1.4,
                    y: shard.dy * 1.1,
                    scale: 0,
                    opacity: 0,
                    rotate: shard.rotate,
                  }}
                  transition={{
                    duration: 0.72,
                    delay: shard.delay,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  style={{ width: shard.size, height: shard.size }}
                  className={`absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 bg-[#FFD700] shadow-[0_0_10px_#FFD700] ${
                    shard.isDiamond ? "rotate-45 rounded-[2px]" : "rounded-full"
                  }`}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scroll-Driven Ambient Edge Embers */}
      {!prefersReducedMotion && !isHero && (
        <motion.div
          aria-hidden="true"
          style={{ y: emberDriftY, opacity: emberOpacity }}
          className="pointer-events-none absolute inset-x-0 top-10 z-0 mx-auto max-w-[1600px] px-6 lg:px-12"
        >
          <span className="absolute top-6 left-8 h-1.5 w-1.5 rounded-full bg-[#FFD700]/65 shadow-[0_0_10px_#FFD700]" />
          <span className="absolute top-16 right-12 h-2 w-2 rotate-45 rounded-[2px] bg-[#E8D5A3]/50 shadow-[0_0_12px_#D4AF37]" />
          <span className="absolute top-36 right-1/4 h-1 w-1 rounded-full bg-[#D4AF37]/75" />
        </motion.div>
      )}

      {/* GPU-Accelerated Scroll-Linked Section Transform Stage */}
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : {
                scale,
                y,
                rotateZ,
                rotateX,
                skewX,
                opacity,
                transformOrigin: "50% 50%",
              }
        }
        animate={
          !prefersReducedMotion && arrivalPulseKey > 0
            ? { scale: [0.93, 1.015, 1] }
            : undefined
        }
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full will-change-transform"
      >
        {children}
      </motion.div>
    </section>
  );
}

export type CardExplodeVariant =
  | "diagonal-explode"
  | "lateral-alternate"
  | "flip-scatter"
  | "wave-split";

interface ExplodeCardStageProps {
  index: number;
  variant?: CardExplodeVariant;
  className?: string;
  children: React.ReactNode;
}

/**
 * Per-card scroll-linked explosion choreography: cards assemble cleanly from
 * scattered exploded vectors into full reading sharpness, then disperse/vanish
 * outward when scrolled past.
 */
export function ExplodeCardStage({
  index,
  variant = "diagonal-explode",
  className = "",
  children,
}: ExplodeCardStageProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useSafeReducedMotion();

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 135,
    damping: 22,
    mass: 0.4,
  });

  const dirX = index % 2 === 0 ? -1 : 1;
  const dirY = index < 2 ? -1 : 1;

  let enterX = 0;
  let exitX = 0;
  let enterY = 55;
  let exitY = -65;
  let enterRotate = 0;
  let exitRotate = 0;
  let enterRotateY = 0;
  let exitRotateY = 0;
  let enterScale = 0.84;
  let exitScale = 1.1;

  if (variant === "diagonal-explode") {
    enterX = dirX * 58;
    exitX = dirX * 72;
    enterY = dirY * 32 + 28;
    exitY = dirY * -34 - 28;
    enterRotate = dirX * -5;
    exitRotate = dirX * 6;
    enterScale = 0.78;
    exitScale = 1.14;
  } else if (variant === "lateral-alternate") {
    enterX = dirX * 75;
    exitX = dirX * -65;
    enterY = 48;
    exitY = -58;
    enterRotate = dirX * -3.5;
    exitRotate = dirX * 4;
    enterScale = 0.88;
    exitScale = 0.9;
  } else if (variant === "flip-scatter") {
    enterX = dirX * 52;
    exitX = dirX * 68;
    enterY = 45;
    exitY = -60;
    enterRotate = dirX * -4;
    exitRotate = dirX * 5;
    enterRotateY = dirX * 24;
    exitRotateY = dirX * -24;
    enterScale = 0.82;
    exitScale = 1.12;
  } else if (variant === "wave-split") {
    enterX = dirX * 68;
    exitX = dirX * -68;
    enterY = 30;
    exitY = -30;
    enterRotate = dirX * 4;
    exitRotate = dirX * -4;
    enterScale = 0.85;
    exitScale = 1.08;
  }

  const input = [0, 0.16, 0.84, 0.99];
  const x = useTransform(smooth, input, [enterX, 0, 0, exitX]);
  const y = useTransform(smooth, input, [enterY, 0, 0, exitY]);
  const rotateZ = useTransform(smooth, input, [enterRotate, 0, 0, exitRotate]);
  const rotateY = useTransform(smooth, input, [enterRotateY, 0, 0, exitRotateY]);
  const scale = useTransform(smooth, input, [enterScale, 1, 1, exitScale]);
  const opacity = useTransform(smooth, [0, 0.15, 0.85, 0.99], [0, 1, 1, 0]);

  return (
    <motion.div
      ref={cardRef}
      style={
        prefersReducedMotion
          ? undefined
          : {
              x,
              y,
              rotateZ,
              rotateY,
              scale,
              opacity,
              transformPerspective: 1000,
            }
      }
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * Renders fixed modals directly into document.body so parent 3D scroll
 * transforms on sections never clip or offset fixed overlays.
 */
export function ModalPortal({ children }: { children: React.ReactNode }) {
  const mounted = useClientMounted();
  if (!mounted) return null;
  return createPortal(children, document.body);
}
