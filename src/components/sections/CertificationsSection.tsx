"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Award, ShieldCheck, Maximize2, X, Upload } from "lucide-react";
import { CertificationItem, portfolioConfig } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function CertificationsSection() {
  const [activeCert, setActiveCert] = useState<CertificationItem | null>(null);
  const [uploadedPreviews, setUploadedPreviews] = useState<Record<string, string>>({});

  const handleImageUpload = (
    certId: string,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setUploadedPreviews((prev) => ({ ...prev, [certId]: reader.result as string }));
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <section id="certifications" className="relative py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="06 // Certifications"
          title="Verified Credentials &amp; Certifications"
          subtitle="Academic honors, industry certifications, internship credentials, and national hackathon participation."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {portfolioConfig.certifications.map((cert, idx) => {
            const previewUrl = uploadedPreviews[cert.id] || cert.imagePath;

            return (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                whileHover={{ y: -5 }}
                className="glass-panel glass-panel-hover group flex flex-col overflow-hidden rounded-3xl p-5 sm:p-6"
              >
                {/* Visual Certificate Preview Frame */}
                <div className="relative h-48 w-full overflow-hidden rounded-2xl border border-[#D4AF37]/25 bg-[#211710]">
                  {previewUrl ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={previewUrl}
                      alt={cert.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="relative flex h-full w-full flex-col justify-between bg-[#211710] p-5">
                      <div className="bg-neural-grid pointer-events-none absolute inset-0 opacity-45" />
                      <div className="relative z-10 flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/35 bg-[#302116]/90 px-2.5 py-1 font-mono text-[10px] text-[#E8D5A3] uppercase">
                          <ShieldCheck className="h-3.5 w-3.5 text-[#D4AF37]" />
                          {cert.category}
                        </span>
                        {cert.badge && (
                          <span className="rounded-full border border-[#D4AF37]/50 bg-[#D4AF37]/15 px-3 py-1 font-mono text-[10px] font-semibold text-[#E8D5A3]">
                            {cert.badge}
                          </span>
                        )}
                      </div>

                      <div className="relative z-10 my-auto">
                        <p className="font-mono text-[10px] tracking-[0.2em] text-[#D4AF37] uppercase">
                          Certificate Preview
                        </p>
                        <h4 className="mt-1 font-[family-name:var(--font-space)] text-lg font-bold text-[#F5EFE3] line-clamp-2">
                          {cert.title}
                        </h4>
                        <p className="mt-1 text-xs text-[#BDB09C]">
                          Issued by {cert.issuer}
                        </p>
                      </div>

                      <div className="relative z-10 flex items-center justify-between border-t border-[#D4AF37]/20 pt-2.5 font-mono text-[10px] text-[#BDB09C]">
                        <span>R. NITHEESH KUMAR</span>
                        <span className="text-[#E8D5A3]">VERIFIED</span>
                      </div>
                    </div>
                  )}

                  {/* Quick preview & upload controls */}
                  <div className="absolute right-3 bottom-3 z-20 flex items-center gap-2">
                    <label
                      title="Attach certificate image preview"
                      className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border border-[#D4AF37]/30 bg-[#211710]/90 px-3 py-1.5 text-[11px] font-medium text-[#E8D5A3] backdrop-blur-md transition hover:border-[#D4AF37] hover:text-[#F5EFE3] lg:min-h-0"
                    >
                      <Upload className="h-3 w-3 text-[#D4AF37]" />
                      Image
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleImageUpload(cert.id, e)}
                        className="hidden"
                      />
                    </label>
                    <button
                      type="button"
                      onClick={() => setActiveCert(cert)}
                      aria-label={`Inspect ${cert.title}`}
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37]/40 bg-[#211710]/90 text-[#D4AF37] backdrop-blur-md transition hover:border-[#D4AF37] hover:bg-[#302116] lg:h-8 lg:w-8"
                    >
                      <Maximize2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                {/* Details below preview */}
                <div className="mt-5 flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-[family-name:var(--font-space)] text-lg font-bold text-[#F5EFE3] sm:text-xl">
                      {cert.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#D4AF37]">
                      {cert.issuer}
                    </p>
                    <p className="mt-1.5 text-xs text-[#BDB09C]">{cert.subtitle}</p>
                  </div>
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#211710]/85 text-[#D4AF37]">
                    <Award className="h-5 w-5" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Certificate Lightbox Modal */}
      <AnimatePresence>
        {activeCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveCert(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel relative w-full max-w-xl rounded-3xl p-6 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setActiveCert(null)}
                aria-label="Close certificate preview"
                className="absolute top-5 right-5 rounded-full border border-[#D4AF37]/25 bg-[#211710]/85 p-2 text-[#BDB09C] transition hover:border-[#D4AF37] hover:text-[#F5EFE3]"
              >
                <X className="h-4 w-4" />
              </button>
              <span className="font-mono text-xs tracking-widest text-[#D4AF37] uppercase">
                {activeCert.category} Credential
              </span>
              <h3 className="mt-2 font-[family-name:var(--font-space)] text-2xl font-bold text-[#F5EFE3]">
                {activeCert.title}
              </h3>
              <p className="mt-1 text-sm text-[#E8D5A3]">{activeCert.issuer}</p>
              {activeCert.badge && (
                <div className="mt-3 inline-block rounded-full border border-[#D4AF37]/45 bg-[#D4AF37]/15 px-3 py-1 font-mono text-xs font-semibold text-[#E8D5A3]">
                  {activeCert.badge}
                </div>
              )}

              <div className="mt-5 overflow-hidden rounded-2xl border border-[#D4AF37]/25 bg-[#211710] p-6 text-center">
                {uploadedPreviews[activeCert.id] || activeCert.imagePath ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={
                      uploadedPreviews[activeCert.id] ||
                      activeCert.imagePath ||
                      ""
                    }
                    alt={activeCert.title}
                    className="mx-auto max-h-80 rounded-xl object-contain"
                  />
                ) : (
                  <div className="py-10">
                    <Award className="mx-auto h-12 w-12 text-[#D4AF37]" />
                    <p className="mt-3 text-sm font-medium text-[#F5EFE3]">
                      {activeCert.subtitle}
                    </p>
                    <p className="mt-2 text-xs text-[#BDB09C]">
                      Attach an image using the &ldquo;Image&rdquo; button on
                      the card or set{" "}
                      <code className="text-[#E8D5A3]">imagePath</code> in{" "}
                      <code className="text-[#E8D5A3]">src/data/portfolio.ts</code>
                      .
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
