"use client";

import React from "react";
import { MotionConfig } from "framer-motion";
import { PageLoader } from "@/components/ui/PageLoader";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { SectionTransitionBurst } from "@/components/ui/SectionTransitionBurst";
import { Navbar } from "@/components/ui/Navbar";
import { NeuralFieldCanvas } from "@/components/canvas/NeuralFieldCanvas";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { CertificationsSection } from "@/components/sections/CertificationsSection";
import { AchievementsSection } from "@/components/sections/AchievementsSection";
import { LanguagesSection } from "@/components/sections/LanguagesSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { Footer } from "@/components/ui/Footer";

export function PortfolioApp() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#211710] text-[#F5EFE3]">
        <PageLoader />
        <CustomCursor />
        <SectionTransitionBurst />
        <NeuralFieldCanvas />
        <Navbar />

        <main className="relative z-10">
          <HeroSection />
          <AboutSection />
          <EducationSection />
          <SkillsSection />
          <ProjectsSection />
          <ExperienceSection />
          <CertificationsSection />
          <AchievementsSection />
          <LanguagesSection />
          <ContactSection />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
