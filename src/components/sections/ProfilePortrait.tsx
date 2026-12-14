"use client";

import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { portfolioConfig } from "@/data/portfolio";

const SUBTLE_PARTICLES = [
  { top: "8%", left: "12%", size: 4, delay: 0, duration: 5.2 },
  { top: "18%", right: "6%", size: 5, delay: 1.1, duration: 5.8 },
  { bottom: "16%", left: "8%", size: 4, delay: 0.7, duration: 4.9 },
  { bottom: "10%", right: "14%", size: 5, delay: 1.8, duration: 5.4 },
];

export function ProfilePortrait() {
  const containerRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 130, damping: 24, mass: 0.7 };
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), springConfig);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), springConfig);
  const shiftX = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), springConfig);
  const shiftY = useSpring(useTransform(mouseY, [-0.5, 0.5], [-10, 10]), springConfig);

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
      initial={{ opacity: 0, scale: 0.94, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.95, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: 1200 }}
      className="relative mx-auto flex h-[236px] w-[236px] max-w-full items-center justify-center select-none min-[376px]:h-[280px] min-[376px]:w-[280px] sm:h-[340px] sm:w-[340px] lg:h-[360px] lg:w-[360px] xl:h-[420px] xl:w-[420px] 2xl:h-[450px] 2xl:w-[450px]"
    >
      {/* Subtle gold atmospheric backlight behind portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 rounded-full bg-radial from-[#D4AF37]/25 via-[#302116]/25 to-transparent blur-3xl"
      />

      {/* Slowly rotating thin circular metallic gold light ring */}
      <motion.div
        aria-hidden="true"
        animate={{ rotate: 360 }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute inset-1 rounded-full p-[1.5px] opacity-85"
        style={{
          background:
            "conic-gradient(from 0deg, transparent 0deg, rgba(212,175,55,0.85) 55deg, rgba(232,213,163,0.9) 95deg, transparent 155deg, transparent 360deg)",
          WebkitMask:
            "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
        }}
      />

      {/* Minimal subtle glowing gold particles */}
      {SUBTLE_PARTICLES.map((p, idx) => (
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
            y: [0, -8, 0],
            opacity: [0.3, 0.85, 0.3],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="pointer-events-none absolute rounded-full bg-[#E8D5A3] shadow-[0_0_10px_rgba(212,175,55,0.75)]"
        />
      ))}

      {/* 3D Tilt + Gentle Floating Foreground Portrait */}
      <motion.div
        style={{
          rotateX,
          rotateY,
          x: shiftX,
          y: shiftY,
          transformStyle: "preserve-3d",
        }}
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
        className="relative h-[210px] w-[210px] min-[376px]:h-[250px] min-[376px]:w-[250px] sm:h-[304px] sm:w-[304px] lg:h-[322px] lg:w-[322px] xl:h-[376px] xl:w-[376px] 2xl:h-[404px] 2xl:w-[404px]"
      >
        {/* Elegant dark brown glass-inspired frame with subtle gold border */}
        <div
          className="relative h-full w-full rounded-full border border-[#D4AF37]/35 bg-[#302116]/45 p-2.5 backdrop-blur-md sm:p-3"
          style={{
            boxShadow:
              "0 30px 70px -15px rgba(10, 6, 3, 0.9), 0 0 42px -12px rgba(212, 175, 55, 0.32), inset 0 1px 0 0 rgba(232, 213, 163, 0.2)",
          }}
        >
          {/* Inner sharp portrait cutout blending naturally into Dark Brown & Gold */}
          <div className="relative h-full w-full overflow-hidden rounded-full bg-radial from-[#3b291b] via-[#261a11] to-[#1a120c] ring-1 ring-[#D4AF37]/45">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={portfolioConfig.identity.profileImagePath}
              alt="R. Nitheesh Kumar — AI and Machine Learning Engineer"
              loading="eager"
              decoding="async"
              className="h-full w-full object-cover object-[50%_14%]"
            />

            {/* Subtle warm gold rim lighting on outer perimeter only */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-full"
              style={{
                boxShadow:
                  "inset -10px -10px 30px rgba(212, 175, 55, 0.22), inset 8px 8px 24px rgba(232, 213, 163, 0.14), inset 0 -20px 34px rgba(33, 23, 16, 0.65)",
              }}
            />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
