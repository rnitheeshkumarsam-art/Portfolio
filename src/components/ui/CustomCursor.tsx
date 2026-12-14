"use client";

import React, { useEffect, useState, useSyncExternalStore } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const subscribeNoop = () => () => {};

function getCursorSnapshot() {
  const isFinePointer = window.matchMedia("(pointer: fine)").matches;
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  return isFinePointer && !prefersReducedMotion;
}

type CursorMode = "default" | "button" | "project";

export function CustomCursor() {
  const enabled = useSyncExternalStore(
    subscribeNoop,
    getCursorSnapshot,
    () => false
  );

  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>("default");
  const [pressed, setPressed] = useState(false);

  const rawX = useMotionValue(-120);
  const rawY = useMotionValue(-120);

  // Ultra-responsive lead spring for exact pointer precision without lag
  const cursorX = useSpring(rawX, { stiffness: 950, damping: 45, mass: 0.2 });
  const cursorY = useSpring(rawY, { stiffness: 950, damping: 45, mass: 0.2 });

  // Smooth trailing spring for subtle electric-blue aura behind the cursor
  const trailX = useSpring(rawX, { stiffness: 220, damping: 26, mass: 0.55 });
  const trailY = useSpring(rawY, { stiffness: 220, damping: 26, mass: 0.55 });

  useEffect(() => {
    if (!enabled) return;

    document.body.classList.add("custom-cursor-active");

    const onMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) {
        setMode("default");
        return;
      }

      const isButtonOrLink = Boolean(
        target.closest(
          'a, button, input, textarea, select, label, [role="button"]'
        )
      );

      if (isButtonOrLink) {
        setMode("button");
        return;
      }

      const isProjectCard = Boolean(
        target.closest('#projects article, [data-cursor="hover"]')
      );
      setMode(isProjectCard ? "project" : "default");
    };

    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);

    return () => {
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
    };
  }, [enabled, rawX, rawY]);

  if (!enabled || !visible) return null;

  const isButton = mode === "button";
  const isProject = mode === "project";

  const targetScale = pressed
    ? 0.84
    : isButton
      ? 1.18
      : isProject
        ? 1.12
        : 1;

  const targetRotate = pressed ? -8 : isProject ? -5 : isButton ? -3 : 0;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden select-none"
    >
      {/* Subtle Trailing Electric-Blue Glow Aura */}
      <motion.div
        style={{
          x: trailX,
          y: trailY,
          translateX: "-35%",
          translateY: "-35%",
        }}
        animate={{
          width: isButton ? 52 : isProject ? 60 : 34,
          height: isButton ? 52 : isProject ? 60 : 34,
          scale: pressed ? 0.72 : 1,
          opacity: isButton ? 0.7 : isProject ? 0.58 : 0.35,
        }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className="fixed top-0 left-0 rounded-full bg-radial from-[#FFD700]/45 via-[#D4AF37]/25 to-transparent blur-md"
      />

      {/* Click Pulse Ring at Pointer Tip */}
      <motion.div
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: pressed ? 1.45 : 0.4,
          opacity: pressed ? 0.8 : 0,
        }}
        transition={{ duration: 0.22, ease: "easeOut" }}
        className="fixed top-0 left-0 h-7 w-7 rounded-full border border-[#FFD700]/85 shadow-[0_0_14px_rgba(255,215,0,0.65)]"
      />

      {/* Exact Uploaded Cursor Asset Recolored to Champagne Gold (#FFD700) */}
      <motion.div
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-27%",
          translateY: "-5%",
          transformOrigin: "27% 5%",
        }}
        animate={{
          scale: targetScale,
          rotate: targetRotate,
          filter: isButton
            ? "drop-shadow(0 1px 3px rgba(18, 10, 4, 0.95)) drop-shadow(0 0 11px rgba(255, 215, 0, 0.85))"
            : isProject
              ? "drop-shadow(0 1px 3px rgba(18, 10, 4, 0.92)) drop-shadow(0 0 9px rgba(255, 215, 0, 0.72))"
              : "drop-shadow(0 1px 3px rgba(18, 10, 4, 0.92)) drop-shadow(0 0 6px rgba(255, 215, 0, 0.55))",
        }}
        transition={{ type: "spring", stiffness: 420, damping: 26 }}
        className="fixed top-0 left-0"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/cursor.png?v=3"
          alt=""
          draggable={false}
          className="h-[35px] w-[24px] object-contain"
        />
      </motion.div>
    </div>
  );
}
