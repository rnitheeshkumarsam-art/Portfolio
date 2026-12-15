"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Mail,
  MapPin,
  ArrowUpRight,
  Copy,
  Check,
  Send,
  CheckCircle2,
  AlertCircle,
  X,
} from "lucide-react";
import { portfolioConfig } from "@/data/portfolio";
import { MagneticWrapper } from "@/components/ui/MagneticButton";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { useSafeReducedMotion } from "@/hooks/useHydrationSafe";
import {
  ExplodeCardStage,
  ModalPortal,
  MotionSectionStage,
} from "@/components/ui/MotionSectionStage";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function ContactSection() {
  const { contact } = portfolioConfig;
  const prefersReducedMotion = useSafeReducedMotion();

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});

  const handleCopyEmail = async () => {
    if (!contact.email) return;
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (form.name.trim().length < 2) {
      next.name = "Please enter your name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (form.subject.trim().length < 3) {
      next.subject = "Please add a brief subject or role.";
    }
    if (form.message.trim().length < 15) {
      next.message = "Please include at least 15 characters.";
    }
    return next;
  };

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    if (contact.email) {
      const mailto = `mailto:${contact.email}?subject=${encodeURIComponent(
        `[Portfolio] ${form.subject}`
      )}&body=${encodeURIComponent(
        `From: ${form.name} (${form.email})\n\n${form.message}`
      )}`;
      window.location.href = mailto;
    }

    setSubmitted(true);
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <MotionSectionStage
      id="contact"
      className="py-14 sm:py-20 lg:flex lg:min-h-[calc(100vh-4rem)] lg:flex-col lg:justify-center lg:py-16"
    >
      <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-8 lg:px-12 xl:px-16">
        <div className="glass-panel relative overflow-hidden rounded-[2rem] border border-[#D4AF37]/25 bg-[#302116]/65 p-5 sm:p-8 lg:p-11">
          {/* Subtle Ambient Gold Backlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#D4AF37]/10 blur-[110px]"
          />

          <div className="relative z-10 grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* ==============================================================
                LEFT COLUMN: Innovative Heading, Description & Let's Connect
               ============================================================== */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5"
            >
              <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-[#D4AF37]/30 bg-[#211710]/85 px-3.5 py-1 font-mono text-xs tracking-[0.2em] text-[#E8D5A3] uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37] shadow-[0_0_8px_#D4AF37]" />
                09 // Contact
              </div>

              <h2 className="font-[family-name:var(--font-space)] text-[clamp(1.65rem,3.4vw,2.75rem)] leading-[1.12] font-bold tracking-tight text-[#F5EFE3]">
                <span className="text-gradient-ai">{contact.heading}</span>
              </h2>

              <p className="mt-5 text-sm leading-relaxed text-[#BDB09C] sm:text-base">
                Collaborating at the intersection of artificial intelligence,
                machine learning, and scalable software engineering. Available
                for AI/ML engineering roles, applied research initiatives, and
                high-impact technical teams.
              </p>

              {/* Subtle Animated Gold Connection-Line Effect */}
              <div
                aria-hidden="true"
                className="relative my-8 flex items-center"
              >
                <span className="h-2 w-2 rounded-full bg-[#D4AF37] shadow-[0_0_10px_#D4AF37]" />
                <div className="relative h-px flex-1 overflow-hidden bg-[#D4AF37]/25">
                  {!prefersReducedMotion && (
                    <motion.span
                      animate={{ x: ["-30%", "130%"] }}
                      transition={{
                        duration: 2.8,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#FFD700] to-transparent"
                    />
                  )}
                </div>
                <span className="ml-2 font-mono text-[10px] tracking-[0.22em] text-[#D4AF37]/80 uppercase">
                  Direct Channel
                </span>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <MagneticWrapper className="w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setModalOpen(true);
                    }}
                    className="group inline-flex min-h-[44px] w-full items-center justify-center gap-2.5 rounded-full bg-[#D4AF37] px-7 py-3.5 text-sm font-semibold text-[#211710] shadow-[0_10px_28px_-8px_rgba(212,175,55,0.5)] transition-all duration-300 hover:bg-[#E8D5A3] hover:shadow-[0_14px_34px_-6px_rgba(212,175,55,0.65)] sm:w-auto"
                  >
                    Let&apos;s Connect
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </MagneticWrapper>

                {contact.email && (
                  <a
                    href={`mailto:${contact.email}`}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-[#D4AF37]/35 bg-[#211710]/75 px-5 py-3.5 text-sm font-medium text-[#E8D5A3] transition hover:border-[#D4AF37] hover:text-[#F5EFE3] sm:w-auto"
                  >
                    <Mail className="h-4 w-4 text-[#D4AF37]" />
                    Email Directly
                  </a>
                )}
              </div>
            </motion.div>

            {/* ==============================================================
                RIGHT COLUMN: Interactive Professional Contact Cards
               ============================================================== */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="relative space-y-3.5 lg:col-span-7"
            >
              {/* Subtle vertical animated gold connection spine behind cards */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-6 bottom-6 left-7 hidden w-px overflow-hidden bg-[#D4AF37]/15 sm:block"
              >
                {!prefersReducedMotion && (
                  <motion.span
                    animate={{ y: ["-40%", "140%"] }}
                    transition={{
                      duration: 3.4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="block h-1/3 w-full bg-gradient-to-b from-transparent via-[#D4AF37] to-transparent"
                  />
                )}
              </div>

              {/* Card 1: Email Address + Copy Interaction */}
              <ExplodeCardStage index={0} variant="lateral-alternate">
                <motion.div
                  whileHover={{ x: 5, y: -3, scale: 1.015 }}
                  whileTap={{ scale: 0.99 }}
                  transition={{ type: "spring", stiffness: 280, damping: 22 }}
                  className="relative rounded-2xl border border-[#D4AF37]/25 bg-[#211710]/85 p-4 backdrop-blur-xl transition-all duration-300 hover:border-[#D4AF37]/60 hover:shadow-[0_12px_32px_-12px_rgba(212,175,55,0.22)] sm:p-5"
                >
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div className="flex min-w-0 items-center gap-3.5 sm:gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D4AF37]/35 bg-[#302116] text-[#D4AF37]">
                      <Mail className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] tracking-[0.2em] text-[#BDB09C] uppercase">
                        Email Address
                      </p>
                      {contact.email && (
                        <a
                          href={`mailto:${contact.email}`}
                          className="mt-0.5 block break-all text-sm font-semibold text-[#F5EFE3] transition-colors hover:text-[#E8D5A3] sm:truncate sm:break-normal sm:text-base"
                        >
                          {contact.email}
                        </a>
                      )}
                    </div>
                  </div>

                  {contact.email && (
                    <div className="flex shrink-0 items-center gap-2 self-start sm:self-center">
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        aria-label="Copy email address"
                        className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#D4AF37]/35 bg-[#302116]/90 px-4 py-1.5 text-xs font-medium text-[#E8D5A3] transition hover:border-[#D4AF37] hover:text-[#F5EFE3] lg:min-h-[34px]"
                      >
                        {copiedEmail ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#FFD700]" />
                            <span className="text-[#FFD700]">Copied to clipboard</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5 text-[#D4AF37]" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>

                      <a
                        href={`mailto:${contact.email}`}
                        aria-label="Open default email client"
                        className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37]/25 bg-[#302116]/70 text-[#E8D5A3] transition hover:border-[#D4AF37] hover:text-[#FFD700] lg:h-9 lg:w-9"
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    </div>
                  )}
                </div>
                </motion.div>
              </ExplodeCardStage>

              {/* Card 2: LinkedIn Profile */}
              {contact.linkedinUrl && (
                <ExplodeCardStage index={1} variant="lateral-alternate">
                  <motion.a
                    whileHover={{ x: 5, y: -3, scale: 1.015 }}
                    whileTap={{ scale: 0.99 }}
                    transition={{ type: "spring", stiffness: 280, damping: 22 }}
                    href={contact.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative flex items-center justify-between gap-4 rounded-2xl border border-[#D4AF37]/25 bg-[#211710]/85 p-5 backdrop-blur-xl transition-all duration-300 hover:border-[#D4AF37]/60 hover:shadow-[0_12px_32px_-12px_rgba(212,175,55,0.22)]"
                  >
                  <div className="flex min-w-0 items-center gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D4AF37]/35 bg-[#302116] text-[#D4AF37] transition-colors group-hover:border-[#D4AF37]">
                      <LinkedInIcon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] tracking-[0.2em] text-[#BDB09C] uppercase">
                        LinkedIn Profile
                      </p>
                      <p className="mt-0.5 truncate text-sm font-semibold text-[#F5EFE3] transition-colors group-hover:text-[#E8D5A3] sm:text-base">
                        linkedin.com/in/nitheesh-kumar-r-85548a389
                      </p>
                    </div>
                  </div>

                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#D4AF37]/25 bg-[#302116]/70 text-[#E8D5A3] transition group-hover:border-[#D4AF37] group-hover:text-[#FFD700]">
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                  </motion.a>
                </ExplodeCardStage>
              )}

              {/* Card 3: GitHub Profile */}
              {contact.githubUrl && (
                <ExplodeCardStage index={2} variant="lateral-alternate">
                  <motion.a
                    whileHover={{ x: 5, y: -3, scale: 1.015 }}
                    whileTap={{ scale: 0.99 }}
                    transition={{ type: "spring", stiffness: 280, damping: 22 }}
                    href={contact.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative flex items-center justify-between gap-4 rounded-2xl border border-[#D4AF37]/25 bg-[#211710]/85 p-5 backdrop-blur-xl transition-all duration-300 hover:border-[#D4AF37]/60 hover:shadow-[0_12px_32px_-12px_rgba(212,175,55,0.22)]"
                  >
                  <div className="flex min-w-0 items-center gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D4AF37]/35 bg-[#302116] text-[#D4AF37] transition-colors group-hover:border-[#D4AF37]">
                      <GitHubIcon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] tracking-[0.2em] text-[#BDB09C] uppercase">
                        GitHub Profile
                      </p>
                      <p className="mt-0.5 truncate text-sm font-semibold text-[#F5EFE3] transition-colors group-hover:text-[#E8D5A3] sm:text-base">
                        github.com/rnitheeshkumarsam-art
                      </p>
                    </div>
                  </div>

                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#D4AF37]/25 bg-[#302116]/70 text-[#E8D5A3] transition group-hover:border-[#D4AF37] group-hover:text-[#FFD700]">
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                  </motion.a>
                </ExplodeCardStage>
              )}

              {/* Card 4: Location */}
              <ExplodeCardStage index={3} variant="lateral-alternate">
                <motion.div
                  whileHover={{ x: 5, y: -3, scale: 1.015 }}
                  transition={{ type: "spring", stiffness: 280, damping: 22 }}
                  className="relative flex items-center gap-4 rounded-2xl border border-[#D4AF37]/25 bg-[#211710]/85 p-5 backdrop-blur-xl transition-all duration-300 hover:border-[#D4AF37]/50"
                >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D4AF37]/35 bg-[#302116] text-[#D4AF37]">
                  <MapPin className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] tracking-[0.2em] text-[#BDB09C] uppercase">
                    Location
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#F5EFE3] sm:text-base">
                    {contact.location}
                  </p>
                </div>
                </motion.div>
              </ExplodeCardStage>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Interactive "Let's Connect" Quick-Inquiry Modal */}
      <ModalPortal>
        <AnimatePresence>
          {modalOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setModalOpen(false)}
              className="fixed inset-0 z-[80] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
            >
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label="Send a direct message"
                initial={{ scale: 0.94, opacity: 0, y: 16 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.94, opacity: 0, y: 16 }}
                onClick={(e) => e.stopPropagation()}
                className="glass-panel relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl p-6 sm:p-8"
              >
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close connect dialog"
                className="absolute top-5 right-5 rounded-full border border-[#D4AF37]/25 bg-[#211710]/85 p-2 text-[#BDB09C] transition hover:border-[#D4AF37] hover:text-[#F5EFE3]"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="font-mono text-xs tracking-widest text-[#D4AF37] uppercase">
                Let&apos;s Connect
              </p>
              <h3 className="mt-2 font-[family-name:var(--font-space)] text-2xl font-bold text-[#F5EFE3]">
                Start a Conversation
              </h3>

              {submitted ? (
                <div className="py-10 text-center">
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-[#D4AF37]/45 bg-[#D4AF37]/15 text-[#D4AF37]">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <h4 className="font-[family-name:var(--font-space)] text-xl font-bold text-[#F5EFE3]">
                    Ready to Send
                  </h4>
                  <p className="mt-2 text-sm text-[#BDB09C]">
                    Your default email client has been opened to deliver your
                    message directly to {contact.email}.
                  </p>
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="mt-6 rounded-full bg-[#D4AF37] px-6 py-2.5 text-xs font-semibold text-[#211710] hover:bg-[#E8D5A3]"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                  <div>
                    <label
                      htmlFor="connect-name"
                      className="block font-mono text-xs tracking-wider text-[#E8D5A3] uppercase"
                    >
                      Your Name
                    </label>
                    <input
                      id="connect-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => handleChange("name", e.target.value)}
                      placeholder="Recruiter or Hiring Manager"
                      className={`mt-1.5 w-full rounded-xl border bg-[#211710]/90 px-4 py-2.5 text-sm text-[#F5EFE3] placeholder-[#BDB09C]/60 outline-none transition ${
                        errors.name
                          ? "border-red-400/70"
                          : "border-[#D4AF37]/30 focus:border-[#D4AF37]"
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-red-400">
                        <AlertCircle className="h-3.5 w-3.5" /> {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="connect-email"
                      className="block font-mono text-xs tracking-wider text-[#E8D5A3] uppercase"
                    >
                      Email Address
                    </label>
                    <input
                      id="connect-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      placeholder="name@company.com"
                      className={`mt-1.5 w-full rounded-xl border bg-[#211710]/90 px-4 py-2.5 text-sm text-[#F5EFE3] placeholder-[#BDB09C]/60 outline-none transition ${
                        errors.email
                          ? "border-red-400/70"
                          : "border-[#D4AF37]/30 focus:border-[#D4AF37]"
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-red-400">
                        <AlertCircle className="h-3.5 w-3.5" /> {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="connect-subject"
                      className="block font-mono text-xs tracking-wider text-[#E8D5A3] uppercase"
                    >
                      Subject
                    </label>
                    <input
                      id="connect-subject"
                      type="text"
                      value={form.subject}
                      onChange={(e) => handleChange("subject", e.target.value)}
                      placeholder="AI/ML Role, Project, or Collaboration"
                      className={`mt-1.5 w-full rounded-xl border bg-[#211710]/90 px-4 py-2.5 text-sm text-[#F5EFE3] placeholder-[#BDB09C]/60 outline-none transition ${
                        errors.subject
                          ? "border-red-400/70"
                          : "border-[#D4AF37]/30 focus:border-[#D4AF37]"
                      }`}
                    />
                    {errors.subject && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-red-400">
                        <AlertCircle className="h-3.5 w-3.5" /> {errors.subject}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="connect-message"
                      className="block font-mono text-xs tracking-wider text-[#E8D5A3] uppercase"
                    >
                      Message
                    </label>
                    <textarea
                      id="connect-message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => handleChange("message", e.target.value)}
                      placeholder="Share details about your opportunity or project..."
                      className={`mt-1.5 w-full resize-none rounded-xl border bg-[#211710]/90 px-4 py-2.5 text-sm text-[#F5EFE3] placeholder-[#BDB09C]/60 outline-none transition ${
                        errors.message
                          ? "border-red-400/70"
                          : "border-[#D4AF37]/30 focus:border-[#D4AF37]"
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-red-400">
                        <AlertCircle className="h-3.5 w-3.5" /> {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#D4AF37] px-6 py-3 text-sm font-semibold text-[#211710] transition hover:bg-[#E8D5A3]"
                    >
                      <Send className="h-4 w-4" />
                      Send Message
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </motion.div>
          )}
        </AnimatePresence>
      </ModalPortal>
    </MotionSectionStage>
  );
}
