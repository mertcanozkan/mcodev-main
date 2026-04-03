import Link from "next/link";
import Image from "next/image";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import SectionHeading from "@/components/ui/SectionHeading";
import { FiExternalLink, FiGithub, FiArrowRight } from "react-icons/fi";
import { images } from "@/lib/images";

const FEATURED_PROJECTS = [
  {
    title: "E-Commerce Platform",
    overview: "A full-featured online store with advanced filtering, cart management, Stripe payments, and a custom CMS for product management.",
    tech: ["Next.js", "TypeScript", "Stripe", "MySQL"],
    thumbnail: images.projects.ecommerce,
    liveUrl: "#",
    category: "E-Commerce",
    slug: "ecommerce-platform",
  },
  {
    title: "SaaS Analytics Dashboard",
    overview: "Real-time analytics dashboard with interactive charts, multi-tenant architecture, role-based access, and data export capabilities.",
    tech: ["React", "Recharts", "Node.js", "PostgreSQL"],
    thumbnail: images.projects.dashboard,
    liveUrl: "#",
    category: "SaaS",
    slug: "saas-dashboard",
  },
  {
    title: "Marketing Landing Page",
    overview: "High-conversion landing page with A/B testing support, optimised performance score, and seamless CRM integration.",
    tech: ["Next.js", "Tailwind CSS", "Framer Motion"],
    thumbnail: images.projects.landing,
    liveUrl: "#",
    category: "Marketing",
    slug: "marketing-landing",
  },
];

export default function FeaturedProjects() {
  return (
    <section aria-label="Featured projects" className="section-padding bg-surface-800/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
          <SectionHeading
            eyebrow="Selected Work"
            title="Featured Projects"
            subtitle="A showcase of recent work that demonstrates craftsmanship, technical depth, and business impact."
            align="left"
          />
          <Link href="/portfolio" className="shrink-0">
            <Button variant="outline" size="md" rightIcon={<FiArrowRight className="w-4 h-4" />}>
              All Projects
            </Button>
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURED_PROJECTS.map((project) => (
            <article
              key={project.slug}
              className="group relative flex flex-col rounded-2xl border border-surface-400/30 bg-surface-700/30 overflow-hidden hover:border-brand-500/40 hover:-translate-y-1 transition-all duration-300 hover:shadow-xl hover:shadow-brand-900/20"
            >
              {/* Thumbnail */}
              <div className="relative aspect-video overflow-hidden bg-surface-600">
                <Image
                  src={project.thumbnail}
                  alt={`${project.title} preview`}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                {/* Overlay actions */}
                <div className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <a
                    href={project.liveUrl}
                    aria-label={`View live demo of ${project.title}`}
                    className="flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 backdrop-blur-sm px-4 py-2 text-sm font-medium text-white hover:bg-white/20 transition-colors"
                  >
                    <FiExternalLink className="w-4 h-4" aria-hidden="true" />
                    Live Demo
                  </a>
                </div>
              </div>

              {/* Content */}
              <div className="flex flex-col flex-1 p-5">
                <div className="flex items-start justify-between gap-2 mb-3">
                  <Badge variant="brand">{project.category}</Badge>
                </div>
                <h3 className="text-base font-semibold text-text-primary mb-2 group-hover:text-brand-300 transition-colors">
                  <Link href={`/portfolio/${project.slug}`} className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 rounded">
                    {project.title}
                  </Link>
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed mb-4 flex-1">
                  {project.overview}
                </p>
                <div className="flex flex-wrap gap-1.5 mt-auto">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-surface-400/40 bg-surface-600/50 px-2 py-0.5 text-xs text-text-muted"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
