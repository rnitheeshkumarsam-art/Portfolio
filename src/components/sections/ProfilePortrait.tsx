"use client";

import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { portfolioConfig } from "@/data/portfolio";

export function ProfilePortrait() {
  const containerRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 120, damping: 24, mass: 0.75 };
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-5, 5]), springConfig);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [5, -5]), springConfig);
  const shiftX = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), springConfig);
  const shiftY = useSpring(useTransform(mouseY, [-0.5, 0.5], [-8, 8]), springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, scale: 0.96, y: 24 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.95, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: 1400 }}
      className="relative flex h-[400px] w-full items-end justify-center select-none min-[376px]:h-[450px] sm:h-[540px] md:h-[620px] lg:h-[calc(100vh-4.5rem)] lg:justify-center"
    >
      {/* Rich Metallic Gold theme aura glowing directly behind the portrait silhouette */}
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.78, 1, 0.78], scale: [0.97, 1.03, 0.97] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute inset-x-[6%] top-[6%] bottom-[6%] rounded-full bg-radial from-[#FFD700]/30 via-[#D4AF37]/16 to-transparent blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[16%] top-[12%] bottom-[16%] rounded-full bg-radial from-[#E8D5A3]/24 via-[#D4AF37]/10 to-transparent blur-2xl"
      />

      {/* Full-height borderless transparent passport cutout with gold silhouette contour glow */}
      <motion.div
        style={{
          rotateX,
          rotateY,
          x: shiftX,
          y: shiftY,
          transformStyle: "preserve-3d",
          WebkitMaskImage:
            "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 88%, rgba(0,0,0,0) 100%)",
          maskImage:
            "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 88%, rgba(0,0,0,0) 100%)",
        }}
        className="relative flex h-full w-full items-end justify-center"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={portfolioConfig.identity.profileImagePath}
          alt="R. Nitheesh Kumar — AI and Machine Learning Engineer"
          loading="eager"
          decoding="async"
          style={{
            filter:
              "drop-shadow(0 0 2px rgba(232, 213, 163, 0.92)) drop-shadow(0 0 11px rgba(212, 175, 55, 0.78)) drop-shadow(0 0 36px rgba(212, 175, 55, 0.48)) drop-shadow(0 18px 42px rgba(12, 7, 3, 0.8))",
          }}
          className="h-full w-auto max-w-full object-contain object-bottom"
        />
      </motion.div>
    </motion.div>
  );
}
