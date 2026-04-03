"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import Button from "@/components/ui/Button";
import { FiArrowRight, FiCode, FiGithub } from "react-icons/fi";

const TECH_BADGES = ["React", "Next.js", "TypeScript", "Tailwind CSS", "Node.js", "MySQL"];

export default function HeroSection() {
  const glowRef = useRef<HTMLDivElement>(null);

  // Subtle parallax mouse glow effect
  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      if (!glowRef.current) return;
      const { clientX, clientY } = e;
      const x = (clientX / window.innerWidth) * 100;
      const y = (clientY / window.innerHeight) * 100;
      glowRef.current.style.background = `radial-gradient(ellipse 60% 50% at ${x}% ${y}%, rgba(99,102,241,0.12) 0%, transparent 70%)`;
    };
    window.addEventListener("mousemove", handleMouse);
    return () => window.removeEventListener("mousemove", handleMouse);
  }, []);

  return (
    <section
      id="top"
      aria-label="Hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden gradient-hero pt-16"
    >
      {/* Interactive mouse glow */}
      <div ref={glowRef} aria-hidden="true" className="absolute inset-0 transition-all duration-700 pointer-events-none" />

      {/* Background grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(99,102,241,0.5) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(99,102,241,0.5) 1px, transparent 1px)`,
          backgroundSize: "48px 48px",
        }}
      />

      {/* Floating orbs */}
      <div aria-hidden="true" className="absolute top-1/4 -left-20 w-72 h-72 bg-brand-600/20 rounded-full blur-[80px] animate-pulse" style={{ animationDuration: "4s" }} />
      <div aria-hidden="true" className="absolute bottom-1/4 -right-20 w-96 h-96 bg-accent-500/15 rounded-full blur-[100px] animate-pulse" style={{ animationDuration: "6s", animationDelay: "2s" }} />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="max-w-4xl mx-auto text-center">
          {/* Eyebrow badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-500/30 bg-brand-600/10 px-4 py-1.5 mb-8 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span className="text-xs font-semibold text-brand-300 tracking-wide">Available for new projects</span>
          </div>

          {/* Main headline */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold leading-[1.08] tracking-tight mb-6">
            <span className="text-text-primary">Premium </span>
            <span className="gradient-brand-text">Frontend</span>
            <br />
            <span className="text-text-primary">Development</span>
          </h1>

          {/* Subheading */}
          <p className="text-lg sm:text-xl text-text-secondary max-w-2xl mx-auto leading-relaxed mb-10">
            Transforming ideas into exceptional digital experiences. I build
            fast, accessible, and beautifully crafted web applications that
            help businesses grow.
          </p>

          {/* CTA row */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Link href="/portfolio">
              <Button size="xl" className="min-w-[180px]">
                View My Work
                <FiArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
              </Button>
            </Link>
            <Link href="/hire">
              <Button variant="secondary" size="xl" className="min-w-[180px]">
                Start a Project
              </Button>
            </Link>
          </div>

          {/* Tech stack badges */}
          <div className="flex flex-wrap justify-center gap-2 mb-16">
            {TECH_BADGES.map((tech) => (
              <span
                key={tech}
                className="inline-flex items-center gap-1.5 rounded-full border border-surface-400/40 bg-surface-700/40 px-3 py-1 text-xs font-medium text-text-secondary backdrop-blur-sm"
              >
                <FiCode className="w-3 h-3 text-brand-400" aria-hidden="true" />
                {tech}
              </span>
            ))}
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-3 gap-6 max-w-md mx-auto">
            {[
              { value: "50+", label: "Projects Delivered" },
              { value: "5+",  label: "Years Experience" },
              { value: "100%", label: "Client Satisfaction" },
            ].map(({ value, label }) => (
              <div key={label} className="text-center">
                <p className="text-3xl font-bold gradient-brand-text">{value}</p>
                <p className="text-xs text-text-muted mt-1">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        aria-hidden="true"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 animate-bounce"
      >
        <span className="text-xs text-text-muted">Scroll</span>
        <svg className="w-4 h-4 text-text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </section>
  );
}
