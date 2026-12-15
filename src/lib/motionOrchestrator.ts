"use client";

export type PortfolioSectionId =
  | "hero"
  | "about"
  | "education"
  | "skills"
  | "projects"
  | "experience"
  | "certifications"
  | "achievements"
  | "languages"
  | "contact";

export type SectionEffectVariant =
  | "vortex-nova"
  | "origami-shatter"
  | "chrono-tilt"
  | "matrix-explode"
  | "cyber-dive"
  | "wormhole-spin"
  | "quadrant-burst"
  | "shockwave-nova"
  | "wave-morph"
  | "singularity-pulse";

export interface SectionEffectProfile {
  variant: SectionEffectVariant;
  accentHex: string;
  secondaryHex: string;
  particleCount: number;
  burstScale: number;
}

export const SECTION_EFFECTS: Record<
  PortfolioSectionId,
  SectionEffectProfile
> = {
  hero: {
    variant: "vortex-nova",
    accentHex: "#FFD700",
    secondaryHex: "#D4AF37",
    particleCount: 28,
    burstScale: 1.35,
  },
  about: {
    variant: "origami-shatter",
    accentHex: "#E8D5A3",
    secondaryHex: "#D4AF37",
    particleCount: 24,
    burstScale: 1.25,
  },
  education: {
    variant: "chrono-tilt",
    accentHex: "#D4AF37",
    secondaryHex: "#F5EFE3",
    particleCount: 22,
    burstScale: 1.2,
  },
  skills: {
    variant: "matrix-explode",
    accentHex: "#FFD700",
    secondaryHex: "#E8D5A3",
    particleCount: 30,
    burstScale: 1.4,
  },
  projects: {
    variant: "cyber-dive",
    accentHex: "#D4AF37",
    secondaryHex: "#FFD700",
    particleCount: 28,
    burstScale: 1.35,
  },
  experience: {
    variant: "wormhole-spin",
    accentHex: "#E8D5A3",
    secondaryHex: "#D4AF37",
    particleCount: 24,
    burstScale: 1.3,
  },
  certifications: {
    variant: "quadrant-burst",
    accentHex: "#FFD700",
    secondaryHex: "#F5EFE3",
    particleCount: 28,
    burstScale: 1.35,
  },
  achievements: {
    variant: "shockwave-nova",
    accentHex: "#FFD700",
    secondaryHex: "#D4AF37",
    particleCount: 34,
    burstScale: 1.5,
  },
  languages: {
    variant: "wave-morph",
    accentHex: "#E8D5A3",
    secondaryHex: "#D4AF37",
    particleCount: 20,
    burstScale: 1.15,
  },
  contact: {
    variant: "singularity-pulse",
    accentHex: "#FFD700",
    secondaryHex: "#E8D5A3",
    particleCount: 28,
    burstScale: 1.4,
  },
};

export interface TransitionShard {
  id: number;
  dx: number;
  dy: number;
  size: number;
  rotate: number;
  delay: number;
  isDiamond: boolean;
}

/**
 * Generates deterministic golden-angle explosion particles so SSR and
 * client renders remain 100% deterministic with zero Math.random() drift.
 */
export function createDeterministicShards(
  count: number,
  spreadMultiplier = 1
): TransitionShard[] {
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  return Array.from({ length: count }, (_, idx) => {
    const theta = idx * goldenAngle;
    const radius = (90 + ((idx * 37) % 190)) * spreadMultiplier;
    const dx = Math.round(Math.cos(theta) * radius * 100) / 100;
    const dy = Math.round(Math.sin(theta) * radius * 100) / 100;
    const size = 4 + (idx % 5) * 2;
    const rotate = ((idx * 53) % 360) - 180;
    const delay = (idx % 6) * 0.018;
    return {
      id: idx,
      dx,
      dy,
      size,
      rotate,
      delay,
      isDiamond: idx % 3 === 0,
    };
  });
}

export interface SectionTransitionEventDetail {
  sectionId: PortfolioSectionId;
  origin?: { x: number; y: number };
  timestamp: number;
}

export const SECTION_TRANSITION_EVENT = "rnk-section-transition";

export function triggerSectionTransition(
  sectionId: PortfolioSectionId,
  origin?: { x: number; y: number }
): void {
  if (typeof window === "undefined") return;
  const detail: SectionTransitionEventDetail = {
    sectionId,
    origin,
    timestamp: Date.now(),
  };
  window.dispatchEvent(new CustomEvent(SECTION_TRANSITION_EVENT, { detail }));
}
