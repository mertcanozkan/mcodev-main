import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { FiArrowRight } from "react-icons/fi";

const SERVICES = [
  {
    icon: "⚡",
    title: "Frontend Development",
    description:
      "Pixel-perfect React and Next.js applications built with clean, scalable code and a focus on performance and developer experience.",
    tags: ["React", "Next.js", "TypeScript"],
    href: "/services#frontend",
  },
  {
    icon: "📱",
    title: "Responsive Web Design",
    description:
      "Beautiful interfaces that look and work flawlessly on every device and screen size, from mobile to ultra-wide displays.",
    tags: ["Mobile First", "Tailwind", "Accessibility"],
    href: "/services#responsive",
  },
  {
    icon: "🎨",
    title: "UI Implementation",
    description:
      "Translating Figma and other design files into production-quality code with meticulous attention to detail and brand consistency.",
    tags: ["Figma", "Design Systems", "CSS"],
    href: "/services#ui",
  },
  {
    icon: "🚀",
    title: "Performance Optimisation",
    description:
      "Auditing and optimising web applications for speed, Core Web Vitals, and Lighthouse scores to improve user experience and SEO.",
    tags: ["Core Web Vitals", "Lighthouse", "SEO"],
    href: "/services#performance",
  },
  {
    icon: "♻️",
    title: "Website Redesign",
    description:
      "Modernising outdated websites with fresh design, improved UX, and a solid technical foundation without losing existing SEO equity.",
    tags: ["UX Audit", "Migration", "Modernisation"],
    href: "/services#redesign",
  },
  {
    icon: "🛠️",
    title: "Maintenance & Support",
    description:
      "Ongoing support, updates, and feature additions to keep your web presence healthy, secure, and continuously improving.",
    tags: ["Support", "Updates", "Monitoring"],
    href: "/services#maintenance",
  },
];

export default function ServicesSection() {
  return (
    <section aria-label="Services offered" className="section-padding bg-surface-800/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
          <SectionHeading
            eyebrow="What I Do"
            title="Services"
            subtitle="End-to-end frontend solutions tailored to your goals and delivered to the highest standard."
            align="left"
          />
          <Link href="/services" className="shrink-0">
            <Button variant="outline" size="md" rightIcon={<FiArrowRight className="w-4 h-4" />}>
              All Services
            </Button>
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <Link
              key={service.title}
              href={service.href}
              className="group relative rounded-2xl border border-surface-400/30 bg-surface-700/30 p-6 hover:border-brand-500/40 hover:-translate-y-1 transition-all duration-300 hover:shadow-xl hover:shadow-brand-900/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
              aria-label={`${service.title} service`}
            >
              {/* Gradient glow on hover */}
              <div aria-hidden="true" className="absolute inset-0 rounded-2xl bg-gradient-to-br from-brand-600/0 to-brand-600/0 group-hover:from-brand-600/5 group-hover:to-accent-500/5 transition-all duration-300" />

              <span className="text-3xl mb-4 block" role="img" aria-hidden="true">
                {service.icon}
              </span>
              <h3 className="text-base font-semibold text-text-primary mb-2 group-hover:text-brand-300 transition-colors">
                {service.title}
              </h3>
              <p className="text-sm text-text-secondary leading-relaxed mb-4">
                {service.description}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-surface-400/40 bg-surface-600/50 px-2 py-0.5 text-xs text-text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <FiArrowRight
                aria-hidden="true"
                className="absolute bottom-5 right-5 w-4 h-4 text-text-muted opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all duration-200"
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
