"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export function PageLoader() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId = 0;

    if (prefersReducedMotion) {
      rafId = requestAnimationFrame(() => setVisible(false));
      return () => cancelAnimationFrame(rafId);
    }

    const start = performance.now();
    const duration = 850;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (elapsed < duration) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setVisible(false), 180);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#211710] px-6"
          aria-label="Loading portfolio"
        >
          {/* Ambient subtle gold glow */}
          <div className="pointer-events-none absolute h-80 w-80 rounded-full bg-[#D4AF37]/12 blur-[120px]" />

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45 }}
            className="relative flex flex-col items-center text-center"
          >
            <div className="mb-5 flex items-center gap-3 rounded-full border border-[#D4AF37]/30 bg-[#302116]/85 px-4 py-1.5 font-mono text-xs tracking-[0.22em] text-[#E8D5A3] uppercase">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#D4AF37] shadow-[0_0_10px_#D4AF37]" />
              Executive AI Portfolio
            </div>

            <h1 className="font-[family-name:var(--font-space)] text-2xl font-bold tracking-[0.18em] text-[#F5EFE3] sm:text-4xl">
              R. NITHEESH KUMAR
            </h1>
            <p className="mt-2 font-mono text-xs tracking-[0.28em] text-[#BDB09C] uppercase">
              AI &amp; Machine Learning Engineer
            </p>

            <div className="mt-8 w-64 overflow-hidden rounded-full bg-[#302116] p-[2px] ring-1 ring-[#D4AF37]/30">
              <motion.div
                className="h-1.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E8D5A3] shadow-[0_0_12px_rgba(212,175,55,0.65)]"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="mt-3 flex w-64 items-center justify-between font-mono text-[11px] text-[#BDB09C]">
              <span>SYS.INIT</span>
              <span className="text-[#E8D5A3]">{progress}%</span>
            </div>

            <button
              type="button"
              onClick={() => setVisible(false)}
              className="mt-8 font-mono text-xs tracking-widest text-[#BDB09C] uppercase transition-colors hover:text-[#D4AF37]"
            >
              Skip Intro →
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
