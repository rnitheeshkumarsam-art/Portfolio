"use client";

import React, { useEffect, useState } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight, Download, X } from "lucide-react";
import { portfolioConfig } from "@/data/portfolio";
import { MagneticWrapper } from "@/components/ui/MagneticButton";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { ModalPortal, MotionSectionStage } from "@/components/ui/MotionSectionStage";
import { PortfolioSectionId, triggerSectionTransition } from "@/lib/motionOrchestrator";
import { ProfilePortrait } from "./ProfilePortrait";

export function HeroSection() {
  const { identity, contact } = portfolioConfig;
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [noticeModal, setNoticeModal] = useState<{
    title: string;
    message: string;
  } | null>(null);

  // Subtle full-bleed background mouse parallax
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const bgX = useSpring(useTransform(mouseX, [-0.5, 0.5], [14, -14]), {
    stiffness: 80,
    damping: 26,
  });
  const bgY = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), {
    stiffness: 80,
    damping: 26,
  });

  // Typewriter cycling through roles
  useEffect(() => {
    const currentRole = identity.typingRoles[roleIndex];
    const typingSpeed = isDeleting ? 36 : 68;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        if (displayedText.length < currentRole.length) {
          setDisplayedText(currentRole.slice(0, displayedText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 1600);
        }
      } else {
        if (displayedText.length > 0) {
          setDisplayedText(currentRole.slice(0, displayedText.length - 1));
        } else {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % identity.typingRoles.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, roleIndex, identity.typingRoles]);

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleHeroMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const scrollToSection = (
    id: PortfolioSectionId,
    e?: React.MouseEvent<HTMLElement>
  ) => {
    const rect = e?.currentTarget.getBoundingClientRect();
    triggerSectionTransition(
      id,
      rect ? { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 } : undefined
    );
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleResumeClick = () => {
    if (identity.resumeAvailable) {
      const link = document.createElement("a");
      link.href = identity.resumePath;
      link.download = identity.resumeDownloadName;
      link.click();
    } else {
      setNoticeModal({
        title: "Resume Ready to Link",
        message:
          "Place your resume file at public/resume/R_Nitheesh_Kumar_Resume.docx and set resumeAvailable: true in src/data/portfolio.ts to enable instant one-click download.",
      });
    }
  };

  const handleSocialClick = (label: string, url: string | null) => {
    if (url) {
      window.open(url, "_blank", "noopener,noreferrer");
    } else {
      setNoticeModal({
        title: `${label} Link Pending`,
        message: `Add your verified ${label} profile URL inside src/data/portfolio.ts under contact.${
          label === "LinkedIn" ? "linkedinUrl" : "githubUrl"
        } so recruiters can visit your profile directly.`,
      });
    }
  };

  return (
    <MotionSectionStage
      id="hero"
      onMouseMove={handleHeroMouseMove}
      onMouseLeave={handleHeroMouseLeave}
      className="w-full bg-[#211710]"
    >
      <div className="relative flex min-h-screen w-full items-center overflow-hidden pt-24 pb-0 sm:pt-28 lg:pt-20">
        {/* ====================================================================
            FULL-BLEED CASUAL BACKGROUND PHOTOGRAPH (/134427.jpg)
           ==================================================================== */}
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1.02 }}
          transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
          style={{ x: bgX, y: bgY }}
          className="pointer-events-none absolute -inset-4 z-0"
        >
          <div
            className="h-full w-full opacity-56 brightness-[0.72] contrast-[1.06] saturate-[0.72] sepia-[0.16]"
            style={{
              backgroundImage: `url('${identity.casualBackgroundImagePath}')`,
              backgroundSize: "cover",
              backgroundPosition: "50% 14%",
              backgroundRepeat: "no-repeat",
            }}
          />
        </motion.div>

        {/* Subtle Espresso Overlays: keep background gently visible while preserving sharp text contrast */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1]"
          style={{
            background:
              "linear-gradient(96deg, rgba(33,23,16,0.92) 0%, rgba(33,23,16,0.74) 38%, rgba(33,23,16,0.44) 68%, rgba(33,23,16,0.62) 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1]"
          style={{
            background:
              "linear-gradient(180deg, rgba(33,23,16,0.72) 0%, rgba(33,23,16,0.16) 28%, rgba(33,23,16,0.24) 74%, #211710 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1]"
          style={{
            background:
              "radial-gradient(circle at 76% 46%, rgba(212, 175, 55, 0.14) 0%, transparent 58%)",
          }}
        />

        {/* ====================================================================
            HERO CONTENT (LEFT TYPOGRAPHY + FULL-HEIGHT RIGHT CUTOUT)
           ==================================================================== */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1600px] flex-col justify-between gap-6 px-4 sm:px-8 lg:min-h-[calc(100vh-5rem)] lg:flex-row lg:items-center lg:px-12 xl:px-16">
          {/* LEFT COLUMN: Executive Typography & Actions */}
          <div className="relative z-20 lg:w-[56%] lg:max-w-2xl lg:pb-8">
          {/* Small Introductory Label */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="mb-4 flex items-center gap-3"
          >
            <span className="h-[1px] w-8 bg-[#D4AF37]" />
            <span className="font-[family-name:var(--font-inter)] text-[11px] font-semibold tracking-[0.34em] text-[#E8D5A3] uppercase">
              {identity.greeting}
            </span>
          </motion.div>

          {/* Name Heading: Space Grotesk, fluid clamp, single line on laptop/desktop */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="font-[family-name:var(--font-space)] text-[clamp(1.7rem,3.9vw,4rem)] leading-[1.08] font-bold tracking-[-0.02em] text-[#F5EFE3] lg:whitespace-nowrap"
          >
            <span>R. NITHEESH </span>
            <span className="bg-gradient-to-r from-[#F5EFE3] via-[#E8D5A3] to-[#D4AF37] bg-clip-text text-transparent">
              KUMAR
            </span>
          </motion.h1>

          {/* Professional Designation */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.3 }}
            className="mt-4 font-[family-name:var(--font-space)] text-lg font-medium tracking-tight text-[#E8D5A3] sm:text-xl"
          >
            {identity.title}
          </motion.p>

          {/* Animated Typing Text */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.38 }}
            className="mt-3 flex min-h-[28px] items-center gap-2 font-[family-name:var(--font-inter)] text-sm font-medium tracking-wide text-[#D4AF37] sm:text-base"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]" />
            <span>{displayedText}</span>
            <span
              aria-hidden="true"
              className="inline-block h-4 w-[1.5px] animate-pulse bg-[#E8D5A3]"
            />
          </motion.div>

          {/* Short Professional Introduction */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.46 }}
            className="mt-6 max-w-xl font-[family-name:var(--font-inter)] text-[15px] leading-[1.75] font-normal text-[#F5EFE3]/85 drop-shadow-[0_2px_12px_rgba(12,7,3,0.9)] sm:text-base"
          >
            {identity.intro}
          </motion.p>

          {/* Primary Actions */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.54 }}
            className="mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
          >
            <MagneticWrapper className="w-full sm:w-auto">
              <button
                type="button"
                onClick={(e) => scrollToSection("projects", e)}
                className="group inline-flex min-h-[44px] w-full items-center justify-center gap-2.5 rounded-full bg-[#D4AF37] px-6 py-3.5 font-[family-name:var(--font-inter)] text-sm font-semibold text-[#211710] shadow-[0_10px_28px_-8px_rgba(212,175,55,0.5)] transition-all duration-300 hover:bg-[#E8D5A3] hover:shadow-[0_14px_34px_-6px_rgba(212,175,55,0.65)] sm:w-auto"
              >
                Explore My Work
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </MagneticWrapper>

            <MagneticWrapper className="w-full sm:w-auto">
              {identity.resumeAvailable ? (
                <a
                  href={identity.resumePath}
                  download={identity.resumeDownloadName}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2.5 rounded-full border border-[#D4AF37]/45 bg-[#302116]/75 px-6 py-3.5 font-[family-name:var(--font-inter)] text-sm font-medium text-[#F5EFE3] backdrop-blur-md transition-all duration-300 hover:border-[#D4AF37] hover:bg-[#302116] hover:shadow-[0_0_24px_rgba(212,175,55,0.22)] sm:w-auto"
                >
                  <Download className="h-4 w-4 text-[#D4AF37]" />
                  Download Resume
                </a>
              ) : (
                <button
                  type="button"
                  onClick={handleResumeClick}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2.5 rounded-full border border-[#D4AF37]/45 bg-[#302116]/75 px-6 py-3.5 font-[family-name:var(--font-inter)] text-sm font-medium text-[#F5EFE3] backdrop-blur-md transition-all duration-300 hover:border-[#D4AF37] hover:bg-[#302116] hover:shadow-[0_0_24px_rgba(212,175,55,0.22)] sm:w-auto"
                >
                  <Download className="h-4 w-4 text-[#D4AF37]" />
                  Download Resume
                </button>
              )}
            </MagneticWrapper>
          </motion.div>

          {/* LinkedIn & GitHub Icons */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.62 }}
            className="mt-7 flex items-center gap-3.5 sm:mt-8"
          >
            <MagneticWrapper strength={0.3}>
              {contact.linkedinUrl ? (
                <a
                  href={contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37]/35 bg-[#302116]/75 text-[#E8D5A3] backdrop-blur-md transition-all duration-300 hover:border-[#D4AF37] hover:text-[#D4AF37] hover:shadow-[0_0_18px_rgba(212,175,55,0.28)]"
                >
                  <LinkedInIcon className="h-4 w-4" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => handleSocialClick("LinkedIn", contact.linkedinUrl)}
                  aria-label="LinkedIn Profile"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37]/35 bg-[#302116]/75 text-[#E8D5A3] backdrop-blur-md transition-all duration-300 hover:border-[#D4AF37] hover:text-[#D4AF37]"
                >
                  <LinkedInIcon className="h-4 w-4" />
                </button>
              )}
            </MagneticWrapper>

            <MagneticWrapper strength={0.3}>
              {contact.githubUrl ? (
                <a
                  href={contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37]/35 bg-[#302116]/75 text-[#E8D5A3] backdrop-blur-md transition-all duration-300 hover:border-[#D4AF37] hover:text-[#D4AF37] hover:shadow-[0_0_18px_rgba(212,175,55,0.28)]"
                >
                  <GitHubIcon className="h-4 w-4" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => handleSocialClick("GitHub", contact.githubUrl)}
                  aria-label="GitHub Profile"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37]/35 bg-[#302116]/75 text-[#E8D5A3] backdrop-blur-md transition-all duration-300 hover:border-[#D4AF37] hover:text-[#D4AF37]"
                >
                  <GitHubIcon className="h-4 w-4" />
                </button>
              )}
            </MagneticWrapper>
          </motion.div>
        </div>

          {/* Mobile & Tablet Cutout Portrait (stacked below text) */}
          <div className="relative z-10 mx-auto flex w-full max-w-[440px] items-end justify-center lg:hidden">
            <ProfilePortrait />
          </div>
        </div>

        {/* Desktop Full-Screen Height Cutout Portrait (aligned cleanly for laptop & desktop widths) */}
        <div className="pointer-events-none absolute right-[2vw] bottom-0 z-10 hidden w-[44vw] max-w-[800px] items-end justify-center lg:flex xl:right-[4vw] xl:w-[44vw] 2xl:right-[8vw] 2xl:w-[42vw]">
          <div className="pointer-events-auto w-full">
            <ProfilePortrait />
          </div>
        </div>

        {/* Subtle Scroll Cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.15, duration: 0.8 }}
          className="pointer-events-none absolute bottom-6 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex"
        >
          <span className="font-[family-name:var(--font-inter)] text-[10px] tracking-[0.28em] text-[#BDB09C] uppercase">
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="h-6 w-[1px] bg-gradient-to-b from-[#D4AF37] to-transparent"
          />
        </motion.div>
      </div>

      {/* Clean modal for unlinked Resume / Socials */}
      <ModalPortal>
        <AnimatePresence>
          {noticeModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[80] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
              onClick={() => setNoticeModal(null)}
            >
              <motion.div
                initial={{ scale: 0.94, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.94, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="glass-panel relative w-full max-w-md rounded-2xl p-6"
              >
                <button
                  type="button"
                  onClick={() => setNoticeModal(null)}
                  aria-label="Close modal"
                  className="absolute top-4 right-4 rounded-full p-1.5 text-[#BDB09C] transition hover:bg-[#D4AF37]/15 hover:text-[#F5EFE3]"
                >
                  <X className="h-4 w-4" />
                </button>
                <p className="font-mono text-xs tracking-widest text-[#D4AF37] uppercase">
                  Configuration Note
                </p>
                <h3 className="mt-2 font-[family-name:var(--font-space)] text-xl font-bold text-[#F5EFE3]">
                  {noticeModal.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#BDB09C]">
                  {noticeModal.message}
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </ModalPortal>
    </MotionSectionStage>
  );
}
