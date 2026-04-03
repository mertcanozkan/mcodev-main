import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";
import Badge from "@/components/ui/Badge";
import CTASection from "@/components/sections/CTASection";
import { images } from "@/lib/images";
import { FiArrowRight, FiCalendar } from "react-icons/fi";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about MCODev — a premium frontend developer dedicated to crafting exceptional web experiences with React, Next.js, and modern technologies.",
};

const TIMELINE = [
  {
    year: "2024–Present",
    title: "Senior Frontend Developer",
    company: "Freelance / MCODev",
    description:
      "Building premium web applications for clients across the UK and Europe. Specialising in Next.js, TypeScript, and performance-first development.",
  },
  {
    year: "2022–2024",
    title: "Frontend Lead",
    company: "Digital Agency",
    description:
      "Led a team of four developers. Delivered 20+ projects including e-commerce platforms, SaaS dashboards, and marketing sites.",
  },
  {
    year: "2020–2022",
    title: "Frontend Developer",
    company: "Tech Start-up",
    description:
      "Built the core product UI from scratch using React and TypeScript. Improved performance metrics by 60% through optimisation work.",
  },
  {
    year: "2018–2020",
    title: "Junior Developer",
    company: "Web Studio",
    description:
      "Started my professional career building responsive websites and learning modern JavaScript frameworks.",
  },
];

const VALUES = [
  {
    icon: "✦",
    title: "Quality First",
    description:
      "Every line of code is written with the end user in mind. I never cut corners on quality, accessibility, or performance.",
  },
  {
    icon: "⚡",
    title: "Performance Matters",
    description:
      "Speed is a feature. Every project is optimised for fast load times, smooth interactions, and excellent Core Web Vitals scores.",
  },
  {
    icon: "♿",
    title: "Accessible by Default",
    description:
      "The web should work for everyone. Accessibility is built in from the start, not bolted on at the end.",
  },
  {
    icon: "🤝",
    title: "Clear Communication",
    description:
      "Clients always know what is happening with their project. Regular updates, transparent processes, and no surprises.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden gradient-hero">
        <div aria-hidden="true" className="absolute -top-20 left-1/4 w-96 h-96 bg-brand-600/15 rounded-full blur-[100px]" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="inline-block mb-4 text-xs font-semibold uppercase tracking-widest text-brand-400">
                About MCODev
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-text-primary leading-tight mb-6">
                Crafting the Web&apos;s
                <span className="gradient-brand-text"> Finest</span>
                <br />Experiences
              </h1>
              <p className="text-lg text-text-secondary leading-relaxed mb-8">
                I&apos;m a passionate frontend developer with over 5 years of
                professional experience building premium web applications for
                businesses and startups across the UK and Europe. My mission is
                simple: to deliver digital experiences that are fast, beautiful,
                and genuinely effective.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/portfolio">
                  <Button size="lg">
                    View My Work
                    <FiArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button variant="secondary" size="lg">Get in Touch</Button>
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden aspect-[4/5] max-w-sm mx-auto lg:mx-0 lg:ml-auto">
                <Image
                  src={images.about.portrait}
                  alt="MCODev — Frontend Developer"
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 1024px) 320px, 400px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-900/60 via-transparent to-transparent" />
              </div>
              {/* Floating stats card */}
              <div className="absolute -bottom-6 -left-6 hidden lg:block glass rounded-2xl p-5 border border-brand-500/20">
                <p className="text-3xl font-bold gradient-brand-text">50+</p>
                <p className="text-sm text-text-secondary">Projects Delivered</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section aria-label="Values and approach" className="section-padding">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="My Approach"
            title="Principles I Work By"
            subtitle="The values that shape every project, every line of code, and every client interaction."
            className="mb-14"
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v) => (
              <div key={v.title} className="rounded-2xl border border-surface-400/30 bg-surface-700/30 p-6">
                <span aria-hidden="true" className="text-2xl mb-4 block">{v.icon}</span>
                <h3 className="text-base font-semibold text-text-primary mb-2">{v.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section aria-label="Career timeline" className="section-padding bg-surface-800/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Experience"
            title="Career Journey"
            className="mb-14"
          />
          <div className="relative max-w-3xl mx-auto">
            {/* Vertical line */}
            <div aria-hidden="true" className="absolute left-6 top-0 bottom-0 w-px bg-surface-500/50" />
            <ol className="space-y-10">
              {TIMELINE.map((item, i) => (
                <li key={i} className="relative flex gap-8 pl-16">
                  {/* Dot */}
                  <div
                    aria-hidden="true"
                    className="absolute left-4 top-1 w-4 h-4 rounded-full border-2 border-brand-500 bg-surface-900"
                  />
                  <div>
                    <div className="flex flex-wrap items-center gap-3 mb-2">
                      <Badge variant="brand">
                        <FiCalendar className="w-3 h-3 mr-1" aria-hidden="true" />
                        {item.year}
                      </Badge>
                      <span className="text-xs text-text-muted">{item.company}</span>
                    </div>
                    <h3 className="text-base font-semibold text-text-primary mb-1">{item.title}</h3>
                    <p className="text-sm text-text-secondary leading-relaxed">{item.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
