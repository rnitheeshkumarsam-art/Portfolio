"use client";

import React from "react";
import { ArrowUp, Mail } from "lucide-react";
import { portfolioConfig } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { useClientYear } from "@/hooks/useHydrationSafe";

export function Footer() {
  const { contact, identity } = portfolioConfig;
  const currentYear = useClientYear(2026);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-[#D4AF37]/20 bg-[#1a120c]/95 py-10 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-[1600px] flex-col items-center justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:px-10 xl:px-14">
        {/* Identity & Designation */}
        <div className="flex flex-col items-center gap-2 text-center sm:flex-row sm:gap-3 sm:text-left">
          <span className="flex h-9 w-9 shrink-0 overflow-hidden rounded-full border border-[#D4AF37]/70 bg-[#211710] shadow-[0_0_14px_rgba(212,175,55,0.28)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={identity.profileImagePath}
              alt="R. Nitheesh Kumar"
              className="h-full w-full object-cover object-[50%_15%]"
            />
          </span>
          <div>
            <p className="font-[family-name:var(--font-space)] text-sm font-semibold text-[#F5EFE3]">
              R. Nitheesh Kumar
            </p>
            <p className="text-xs text-[#BDB09C]">
              {identity.title} • © {currentYear}
            </p>
          </div>
        </div>

        {/* Verified Contact & Social Links + Back to Top */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          {contact.email && (
            <a
              href={`mailto:${contact.email}`}
              aria-label="Send email"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37]/30 bg-[#302116]/80 text-[#E8D5A3] transition-all hover:border-[#D4AF37] hover:text-[#D4AF37] hover:shadow-[0_0_16px_rgba(212,175,55,0.28)] lg:h-9 lg:w-9"
            >
              <Mail className="h-4 w-4" />
            </a>
          )}
          {contact.linkedinUrl && (
            <a
              href={contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37]/30 bg-[#302116]/80 text-[#E8D5A3] transition-all hover:border-[#D4AF37] hover:text-[#D4AF37] hover:shadow-[0_0_16px_rgba(212,175,55,0.28)] lg:h-9 lg:w-9"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
          )}
          {contact.githubUrl && (
            <a
              href={contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37]/30 bg-[#302116]/80 text-[#E8D5A3] transition-all hover:border-[#D4AF37] hover:text-[#D4AF37] hover:shadow-[0_0_16px_rgba(212,175,55,0.28)] lg:h-9 lg:w-9"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
          )}

          <button
            type="button"
            onClick={scrollToTop}
            className="ml-1 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#D4AF37]/30 bg-[#302116]/75 px-4 py-2 text-xs font-medium text-[#F5EFE3] transition hover:border-[#D4AF37] hover:text-[#E8D5A3] lg:min-h-0"
          >
            Back to Top
            <ArrowUp className="h-3.5 w-3.5 text-[#D4AF37]" />
          </button>
        </div>
      </div>
    </footer>
  );
}
