"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { portfolioConfig } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import {
  PortfolioSectionId,
  triggerSectionTransition,
} from "@/lib/motionOrchestrator";

const NAV_ITEMS: { id: PortfolioSectionId; label: string }[] = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "certifications", label: "Certifications" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
];

export function Navbar() {
  const [activeId, setActiveId] = useState<PortfolioSectionId>("hero");
  const [hoveredId, setHoveredId] = useState<PortfolioSectionId | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28);

      const scrollPos = window.scrollY + window.innerHeight * 0.34;
      let current: PortfolioSectionId = "hero";

      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          if (scrollPos >= top) {
            current = item.id;
          }
        }
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLinkClick = (
    id: PortfolioSectionId,
    e?: React.MouseEvent<HTMLElement>
  ) => {
    setMobileOpen(false);
    setActiveId(id);

    const rect = e?.currentTarget.getBoundingClientRect();
    const origin = rect
      ? { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }
      : undefined;

    triggerSectionTransition(id, origin);

    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
          scrolled ? "py-3" : "py-5"
        }`}
      >
        <div className="mx-auto flex w-full max-w-[1600px] items-center justify-between gap-2 px-3 sm:px-6 lg:px-10 xl:px-14">
          {/* Brand monogram with passport portrait */}
          <motion.a
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.94 }}
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick("hero", e);
            }}
            className="group flex min-h-[44px] shrink-0 items-center gap-2 rounded-full border border-[#D4AF37]/30 bg-[#302116]/85 px-3 py-1.5 backdrop-blur-xl transition-colors hover:border-[#D4AF37]/70 hover:shadow-[0_0_22px_rgba(212,175,55,0.3)] sm:gap-2.5 sm:px-3.5"
          >
            <span className="flex h-8 w-8 shrink-0 overflow-hidden rounded-full border border-[#D4AF37]/80 bg-[#211710] shadow-[0_0_14px_rgba(212,175,55,0.32)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={portfolioConfig.identity.profileImagePath}
                alt="R. Nitheesh Kumar"
                className="h-full w-full object-cover object-[50%_15%]"
              />
            </span>
            <span className="whitespace-nowrap font-[family-name:var(--font-space)] text-[11px] font-semibold tracking-[0.1em] text-gradient-ai sm:text-sm sm:tracking-[0.12em]">
              Nitheesh Kumar
            </span>
          </motion.a>

          {/* Desktop glowing nav pill */}
          <nav
            aria-label="Primary navigation"
            onMouseLeave={() => setHoveredId(null)}
            className="hidden items-center gap-1 rounded-full border border-[#D4AF37]/25 bg-[#302116]/80 p-1.5 shadow-[0_12px_40px_rgba(10,6,3,0.75)] backdrop-blur-xl lg:flex"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              const isHovered = hoveredId === item.id;
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  whileHover={{ y: -2, scale: 1.07 }}
                  whileTap={{ scale: 0.9 }}
                  transition={{ type: "spring", stiffness: 420, damping: 22 }}
                  onMouseEnter={() => setHoveredId(item.id)}
                  onClick={(e) => handleLinkClick(item.id, e)}
                  className={`relative whitespace-nowrap rounded-full px-2.5 py-1.5 text-[11px] font-medium tracking-wide transition-colors xl:px-3.5 xl:text-xs ${
                    isActive || isHovered
                      ? "text-[#F5EFE3]"
                      : "text-[#BDB09C] hover:text-[#F5EFE3]"
                  }`}
                >
                  {isHovered && !isActive && (
                    <motion.span
                      layoutId="nav-hover-halo"
                      transition={{ type: "spring", stiffness: 420, damping: 28 }}
                      className="absolute inset-0 -z-10 rounded-full border border-[#FFD700]/45 bg-[#D4AF37]/15 shadow-[0_0_16px_rgba(255,215,0,0.28)]"
                    />
                  )}
                  {isActive && (
                    <motion.span
                      layoutId="nav-glow"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-full border border-[#D4AF37]/75 bg-gradient-to-r from-[#D4AF37]/35 to-[#E8D5A3]/20 shadow-[0_0_22px_rgba(255,215,0,0.4)]"
                    />
                  )}
                  {item.label}
                </motion.button>
              );
            })}
          </nav>

          {/* Social links, Status badge & mobile trigger */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            {portfolioConfig.contact.linkedinUrl && (
              <a
                href={portfolioConfig.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="hidden h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37]/30 bg-[#302116]/85 text-[#E8D5A3] backdrop-blur-xl transition-all hover:border-[#D4AF37] hover:text-[#D4AF37] hover:shadow-[0_0_16px_rgba(212,175,55,0.28)] sm:inline-flex lg:h-9 lg:w-9"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
            )}
            {portfolioConfig.contact.githubUrl && (
              <a
                href={portfolioConfig.contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="hidden h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37]/30 bg-[#302116]/85 text-[#E8D5A3] backdrop-blur-xl transition-all hover:border-[#D4AF37] hover:text-[#D4AF37] hover:shadow-[0_0_16px_rgba(212,175,55,0.28)] sm:inline-flex lg:h-9 lg:w-9"
              >
                <GitHubIcon className="h-4 w-4" />
              </a>
            )}
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.94 }}
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick("contact", e);
              }}
              className="hidden min-h-[44px] items-center gap-2 whitespace-nowrap rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/12 px-4 py-2 text-xs font-semibold tracking-wide text-[#E8D5A3] backdrop-blur-xl transition-all hover:border-[#D4AF37] hover:bg-[#D4AF37]/22 hover:shadow-[0_0_22px_rgba(212,175,55,0.28)] md:inline-flex lg:hidden xl:inline-flex xl:min-h-0"
            >
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#D4AF37] shadow-[0_0_8px_#D4AF37]" />
              Open to AI/ML Roles
            </motion.a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37]/30 bg-[#302116]/85 text-[#F5EFE3] backdrop-blur-xl lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-4 top-20 z-50 rounded-2xl border border-[#D4AF37]/30 bg-[#211710]/95 p-4 shadow-[0_24px_60px_rgba(10,6,3,0.92)] backdrop-blur-2xl lg:hidden"
          >
            <div className="grid grid-cols-1 gap-2 min-[376px]:grid-cols-2">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.94 }}
                    onClick={(e) => handleLinkClick(item.id, e)}
                    className={`min-h-[44px] rounded-xl px-4 py-2.5 text-left text-sm font-medium transition-all ${
                      isActive
                        ? "border border-[#D4AF37]/50 bg-[#302116] text-[#E8D5A3] shadow-[0_0_16px_rgba(212,175,55,0.18)]"
                        : "border border-[#D4AF37]/10 bg-[#302116]/40 text-[#BDB09C] hover:bg-[#302116]/80 hover:text-[#F5EFE3]"
                    }`}
                  >
                    {item.label}
                  </motion.button>
                );
              })}
            </div>
            <div className="mt-3 flex items-center gap-2 border-t border-[#D4AF37]/15 pt-3">
              {portfolioConfig.contact.linkedinUrl && (
                <a
                  href={portfolioConfig.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl border border-[#D4AF37]/30 bg-[#302116]/60 px-3 py-2.5 text-xs font-medium text-[#E8D5A3] transition hover:border-[#D4AF37]"
                >
                  <LinkedInIcon className="h-4 w-4 text-[#D4AF37]" />
                  LinkedIn
                </a>
              )}
              {portfolioConfig.contact.githubUrl && (
                <a
                  href={portfolioConfig.contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl border border-[#D4AF37]/30 bg-[#302116]/60 px-3 py-2.5 text-xs font-medium text-[#E8D5A3] transition hover:border-[#D4AF37]"
                >
                  <GitHubIcon className="h-4 w-4 text-[#D4AF37]" />
                  GitHub
                </a>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
