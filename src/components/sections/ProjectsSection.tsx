"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  ArrowUpRight,
  X,
} from "lucide-react";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { portfolioConfig, ProjectItem } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [linkNotice, setLinkNotice] = useState<{
    projectTitle: string;
    kind: "GitHub";
  } | null>(null);

  return (
    <section id="projects" className="relative py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="04 // Featured Projects"
          title="Applied AI Systems &amp; Real-World Engineering"
          subtitle="Production-minded computer vision, generative AI, and full-stack solutions built for industrial quality, healthcare accessibility, and technical communities."
        />

        {/* Vertical Typography-Based Project List (Content-Only) */}
        <div className="flex flex-col space-y-6">
          {portfolioConfig.projects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              whileHover={{ y: -3 }}
              className="glass-panel glass-panel-hover group rounded-3xl p-5 transition-all duration-300 sm:p-8 lg:p-10"
            >
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
                {/* Left Column: Index, Category, Title & Links */}
                <div className="flex flex-col justify-between lg:col-span-5">
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-[family-name:var(--font-space)] text-2xl font-bold tracking-tight text-gradient-ai sm:text-3xl">
                        {project.number}
                      </span>
                      <span className="h-4 w-px bg-[#D4AF37]/30" />
                      <span className="rounded-full border border-[#D4AF37]/35 bg-[#211710]/85 px-3 py-1 font-mono text-[11px] font-medium text-[#E8D5A3]">
                        {project.category}
                      </span>
                    </div>

                    <h3 className="mt-4 font-[family-name:var(--font-space)] text-2xl font-bold tracking-tight text-[#F5EFE3] transition-colors group-hover:text-[#E8D5A3] sm:text-3xl">
                      {project.title}
                    </h3>
                    <p className="mt-1.5 text-sm font-medium text-[#D4AF37] sm:text-base">
                      {project.subtitle}
                    </p>
                  </div>

                  {/* Project Action Links */}
                  <div className="mt-6 flex flex-wrap items-center gap-2.5 pt-2">
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#211710]/85 px-4 py-2 text-xs font-semibold text-[#F5EFE3] transition hover:border-[#D4AF37] hover:text-[#E8D5A3] lg:min-h-0"
                      >
                        <GitHubIcon className="h-3.5 w-3.5 text-[#D4AF37]" />
                        GitHub
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() =>
                          setLinkNotice({
                            projectTitle: project.title,
                            kind: "GitHub",
                          })
                        }
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#D4AF37]/30 bg-[#211710]/70 px-4 py-2 text-xs font-semibold text-[#E8D5A3] transition hover:border-[#D4AF37] hover:text-[#F5EFE3] lg:min-h-0"
                      >
                        <GitHubIcon className="h-3.5 w-3.5 text-[#D4AF37]" />
                        GitHub
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#D4AF37]/25 bg-[#211710]/60 px-4 py-2 text-xs font-medium text-[#BDB09C] transition hover:border-[#D4AF37]/60 hover:text-[#F5EFE3] lg:min-h-0"
                    >
                      Details
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#D4AF37]" />
                    </button>
                  </div>
                </div>

                {/* Right Column: Description, Key Highlights & Technologies */}
                <div className="border-t border-[#D4AF37]/20 pt-6 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                  <p className="text-sm leading-relaxed text-[#F5EFE3] sm:text-base">
                    {project.description}
                  </p>

                  <ul className="mt-5 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
                    {project.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-[#BDB09C] sm:text-sm"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-2 border-t border-[#D4AF37]/15 pt-5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-[#D4AF37]/25 bg-[#211710]/85 px-3 py-1 font-mono text-[11px] text-[#E8D5A3] transition-colors group-hover:border-[#D4AF37]/50"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Text-Only Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              initial={{ scale: 0.94, opacity: 0, y: 18 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 18 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-5 right-5 rounded-full border border-[#D4AF37]/25 bg-[#211710]/85 p-2 text-[#BDB09C] transition hover:border-[#D4AF37] hover:text-[#F5EFE3]"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="font-mono text-xs tracking-widest text-[#D4AF37] uppercase">
                PROJECT {selectedProject.number} • {selectedProject.category}
              </span>
              <h3 className="mt-2 font-[family-name:var(--font-space)] text-2xl font-bold text-[#F5EFE3] sm:text-3xl">
                {selectedProject.title}
              </h3>
              <p className="mt-1 text-sm font-medium text-[#E8D5A3]">
                {selectedProject.subtitle}
              </p>

              <p className="mt-6 border-t border-[#D4AF37]/20 pt-5 text-sm leading-relaxed text-[#F5EFE3] sm:text-base">
                {selectedProject.description}
              </p>

              <h4 className="mt-6 font-mono text-xs tracking-widest text-[#D4AF37] uppercase">
                Key Highlights &amp; Impact
              </h4>
              <ul className="mt-3 space-y-2.5">
                {selectedProject.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[#BDB09C]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <h4 className="mt-6 font-mono text-xs tracking-widest text-[#D4AF37] uppercase">
                Technology Stack
              </h4>
              <div className="mt-3 flex flex-wrap gap-2">
                {selectedProject.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-[#D4AF37]/30 bg-[#211710]/85 px-3 py-1.5 font-mono text-xs text-[#E8D5A3]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Link Ready Modal (avoids fake URLs) */}
      <AnimatePresence>
        {linkNotice && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLinkNotice(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel relative w-full max-w-md rounded-2xl p-6"
            >
              <button
                type="button"
                onClick={() => setLinkNotice(null)}
                aria-label="Close notice"
                className="absolute top-4 right-4 rounded-full p-1.5 text-[#BDB09C] transition hover:bg-[#D4AF37]/15 hover:text-[#F5EFE3]"
              >
                <X className="h-4 w-4" />
              </button>
              <p className="font-mono text-xs tracking-widest text-[#D4AF37] uppercase">
                {linkNotice.kind} Link Not Linked Yet
              </p>
              <h3 className="mt-2 font-[family-name:var(--font-space)] text-lg font-bold text-[#F5EFE3]">
                {linkNotice.projectTitle}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#BDB09C]">
                No placeholder URLs are generated. Add your verified{" "}
                {linkNotice.kind} URL for{" "}
                <span className="font-medium text-[#F5EFE3]">
                  {linkNotice.projectTitle}
                </span>{" "}
                in{" "}
                <code className="rounded bg-[#211710] px-1.5 py-0.5 text-xs text-[#E8D5A3]">
                  src/data/portfolio.ts
                </code>{" "}
                to activate this button.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
