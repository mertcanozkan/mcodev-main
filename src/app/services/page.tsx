import type { Metadata } from "next";
import Link from "next/link";
import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";
import CTASection from "@/components/sections/CTASection";
import { FiCheck, FiArrowRight } from "react-icons/fi";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Frontend development services by MCODev: React, Next.js, responsive design, performance optimisation, and more.",
};

const SERVICES = [
  {
    id: "frontend",
    icon: "⚡",
    title: "Frontend Development",
    description:
      "Bespoke web applications built with React, Next.js, and TypeScript. Scalable architecture, clean code, and a relentless focus on user experience.",
    features: [
      "React & Next.js applications",
      "TypeScript for type-safe, maintainable code",
      "Component library development",
      "State management with Zustand or React Query",
      "RESTful and GraphQL API integration",
      "Unit and integration testing",
    ],
    cta: "Discuss Your Project",
  },
  {
    id: "responsive",
    icon: "📱",
    title: "Responsive Web Design",
    description:
      "Interfaces that look stunning and function flawlessly on every device, from the smallest mobile to the largest desktop display.",
    features: [
      "Mobile-first development approach",
      "Tailwind CSS or custom CSS systems",
      "Cross-browser compatibility testing",
      "Touch-friendly interaction design",
      "Flexible grid and layout systems",
      "Device-agnostic performance",
    ],
    cta: "Start Your Design",
  },
  {
    id: "ui",
    icon: "🎨",
    title: "UI Implementation",
    description:
      "Translating Figma or other design files into production-ready code with pixel-perfect accuracy and brand consistency.",
    features: [
      "Figma to code conversion",
      "Design system implementation",
      "Animation and micro-interaction development",
      "Accessibility compliance",
      "Cross-platform consistency",
      "Component documentation",
    ],
    cta: "Bring Your Designs to Life",
  },
  {
    id: "performance",
    icon: "🚀",
    title: "Performance Optimisation",
    description:
      "Auditing and improving your website's speed, Core Web Vitals, and Lighthouse scores for better user experience and search rankings.",
    features: [
      "Lighthouse and Core Web Vitals audit",
      "Image and asset optimisation",
      "Code splitting and lazy loading",
      "Database query optimisation",
      "CDN and caching strategies",
      "Bundle size reduction",
    ],
    cta: "Boost Your Performance",
  },
  {
    id: "redesign",
    icon: "♻️",
    title: "Website Redesign",
    description:
      "Modernising outdated websites with a fresh design, improved UX, and a solid technical foundation — without sacrificing your SEO equity.",
    features: [
      "Full UX and design audit",
      "Content and structure migration",
      "SEO preservation strategy",
      "Performance improvements",
      "Accessibility improvements",
      "Analytics re-integration",
    ],
    cta: "Redesign Your Website",
  },
  {
    id: "landing",
    icon: "🎯",
    title: "Landing Pages",
    description:
      "High-conversion landing pages engineered to turn visitors into leads or customers, with compelling design and measurable results.",
    features: [
      "Conversion-focused layout design",
      "A/B testing support",
      "Lead capture form integration",
      "CRM and marketing tool integration",
      "Analytics and event tracking",
      "Fast-loading, SEO-optimised",
    ],
    cta: "Build Your Landing Page",
  },
  {
    id: "maintenance",
    icon: "🛠️",
    title: "Maintenance & Support",
    description:
      "Ongoing technical support, updates, and feature additions to keep your website healthy, secure, and continuously improving.",
    features: [
      "Monthly maintenance retainers",
      "Security updates and patches",
      "New feature development",
      "Performance monitoring",
      "Uptime monitoring",
      "Priority support",
    ],
    cta: "Enquire About Support",
  },
  {
    id: "accessibility",
    icon: "♿",
    title: "Accessibility Improvements",
    description:
      "Helping businesses meet WCAG standards and make their digital products usable by everyone, regardless of ability.",
    features: [
      "WCAG 2.1 AA compliance audit",
      "Screen reader compatibility",
      "Keyboard navigation",
      "Colour contrast improvements",
      "ARIA attribute implementation",
      "Remediation report",
    ],
    cta: "Improve Accessibility",
  },
];

const PACKAGES = [
  {
    name: "Starter",
    price: "From £1,500",
    description: "Perfect for small businesses needing a polished web presence.",
    features: [
      "Up to 5 pages",
      "Responsive design",
      "Basic SEO setup",
      "Contact form",
      "1 month support",
    ],
    highlight: false,
    cta: "Get Started",
  },
  {
    name: "Professional",
    price: "From £4,000",
    description: "Ideal for growing businesses with more complex requirements.",
    features: [
      "Up to 15 pages",
      "Custom design system",
      "CMS integration",
      "Performance optimisation",
      "SEO implementation",
      "3 months support",
    ],
    highlight: true,
    cta: "Start a Project",
  },
  {
    name: "Enterprise",
    price: "Custom Quote",
    description: "For complex applications and long-term partnerships.",
    features: [
      "Unlimited scope",
      "Full-stack development",
      "Custom architecture",
      "Dedicated support",
      "SLA agreement",
      "Ongoing retainer option",
    ],
    highlight: false,
    cta: "Let's Talk",
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden gradient-hero">
        <div aria-hidden="true" className="absolute -top-20 right-1/4 w-96 h-96 bg-brand-600/15 rounded-full blur-[100px]" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block mb-4 text-xs font-semibold uppercase tracking-widest text-brand-400">
              Services
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold text-text-primary leading-tight mb-5">
              What I Offer
            </h1>
            <p className="text-lg text-text-secondary leading-relaxed">
              End-to-end frontend solutions tailored to your goals. From single landing
              pages to complex SaaS platforms — everything delivered to the highest standard.
            </p>
          </div>
        </div>
      </section>

      {/* Services grid */}
      <section aria-label="Services list" className="section-padding">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-2">
            {SERVICES.map((service) => (
              <div
                key={service.id}
                id={service.id}
                className="group rounded-2xl border border-surface-400/30 bg-surface-700/30 p-7 hover:border-brand-500/40 transition-all duration-300"
              >
                <span aria-hidden="true" className="text-3xl mb-4 block">{service.icon}</span>
                <h2 className="text-xl font-bold text-text-primary mb-3">{service.title}</h2>
                <p className="text-text-secondary leading-relaxed mb-6">{service.description}</p>
                <ul className="space-y-2 mb-6">
                  {service.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-text-secondary">
                      <FiCheck className="w-4 h-4 text-brand-400 shrink-0 mt-0.5" aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link href="/hire">
                  <Button variant="outline" size="sm" rightIcon={<FiArrowRight className="w-4 h-4" />}>
                    {service.cta}
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section aria-label="Pricing packages" className="section-padding bg-surface-800/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Investment"
            title="Pricing Packages"
            subtitle="Transparent pricing for every stage of your project. All packages are tailored to your specific requirements."
            className="mb-14"
          />
          <div className="grid gap-6 sm:grid-cols-3 max-w-4xl mx-auto">
            {PACKAGES.map((pkg) => (
              <div
                key={pkg.name}
                className={`relative rounded-2xl p-7 flex flex-col ${
                  pkg.highlight
                    ? "border border-brand-500/40 bg-brand-600/10 shadow-xl shadow-brand-900/20"
                    : "border border-surface-400/30 bg-surface-700/30"
                }`}
              >
                {pkg.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="rounded-full border border-brand-500/30 bg-brand-600 px-4 py-1 text-xs font-bold text-white">
                      Most Popular
                    </span>
                  </div>
                )}
                <h3 className="text-lg font-bold text-text-primary mb-1">{pkg.name}</h3>
                <p className="text-2xl font-bold gradient-brand-text mb-2">{pkg.price}</p>
                <p className="text-sm text-text-secondary mb-6">{pkg.description}</p>
                <ul className="space-y-2.5 mb-8 flex-1">
                  {pkg.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-text-secondary">
                      <FiCheck className="w-4 h-4 text-brand-400 shrink-0 mt-0.5" aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link href="/hire" className="block">
                  <Button
                    variant={pkg.highlight ? "primary" : "outline"}
                    className="w-full justify-center"
                    size="md"
                  >
                    {pkg.cta}
                  </Button>
                </Link>
              </div>
            ))}
          </div>
          <p className="text-center text-sm text-text-muted mt-8">
            All prices exclude VAT. Enquiry-based custom projects are priced after a discovery call.
          </p>
        </div>
      </section>

      <CTASection />
    </>
  );
}
