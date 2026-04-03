import type { Metadata } from "next";
import HeroSection from "@/components/sections/HeroSection";
import FeaturedProjects from "@/components/sections/FeaturedProjects";
import SkillsSection from "@/components/sections/SkillsSection";
import ServicesSection from "@/components/sections/ServicesSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import CTASection from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "MCODev — Premium Frontend Developer",
  description:
    "MCODev builds premium React and Next.js web applications. Fast, accessible, and beautifully crafted digital experiences.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedProjects />
      <ServicesSection />
      <SkillsSection />
      <TestimonialsSection />
      <CTASection />
    </>
  );
}
