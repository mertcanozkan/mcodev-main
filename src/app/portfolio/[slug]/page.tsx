import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { FiExternalLink, FiGithub, FiArrowLeft, FiCheck } from "react-icons/fi";
import { images } from "@/lib/images";

// Static project data (replace with DB fetch in production)
const PROJECTS: Record<string, {
  title: string; overview: string; description: string;
  techStack: string[]; features: string[]; challenges: string;
  solution: string; results: string; liveUrl: string | null;
  repoUrl: string | null; category: string; thumbnail: string;
  gallery: string[];
}> = {
  "ecommerce-platform": {
    title: "E-Commerce Platform",
    overview: "A full-featured online store with advanced filtering, cart management, Stripe payments, and a custom CMS.",
    description:
      "This project involved building a complete e-commerce solution from the ground up for a UK fashion brand. The platform needed to handle thousands of SKUs, multiple currencies, and a seamless checkout experience on both desktop and mobile.",
    techStack: ["Next.js 14", "TypeScript", "Tailwind CSS", "Stripe", "MySQL", "Prisma", "Vercel"],
    features: [
      "Advanced product filtering and search",
      "Real-time cart with optimistic updates",
      "Stripe payments with webhooks",
      "Custom admin CMS for product management",
      "SEO-optimised product pages",
      "Mobile-first responsive design",
      "Order management and email notifications",
    ],
    challenges:
      "The main challenge was building a performant filtering system that could handle complex multi-attribute queries without database performance issues at scale.",
    solution:
      "Implemented indexed MySQL queries with cursor-based pagination, React Query for client-side caching, and edge-cached pages for popular category filters.",
    results:
      "Page load time reduced to under 1.2s. Conversion rate improved by 34% compared to the previous platform. Lighthouse performance score: 96.",
    liveUrl: "#",
    repoUrl: null,
    category: "E-Commerce",
    thumbnail: images.projects.ecommerce,
    gallery: [images.projects.ecommerce, images.projects.dashboard, images.projects.landing],
  },
  "saas-dashboard": {
    title: "SaaS Analytics Dashboard",
    overview: "Real-time analytics dashboard with interactive charts, multi-tenant architecture, and data export.",
    description:
      "Built a comprehensive analytics platform for a B2B SaaS company. The dashboard needed to serve data for hundreds of client accounts with different permission levels and data sources.",
    techStack: ["React", "TypeScript", "Recharts", "Node.js", "Express", "PostgreSQL", "Redis"],
    features: [
      "Real-time data visualisation",
      "Multi-tenant architecture with role-based access",
      "Custom date range filtering",
      "CSV and PDF data export",
      "Webhook integrations",
      "Mobile-responsive charts",
    ],
    challenges:
      "Managing real-time data updates for hundreds of simultaneous users without overloading the database.",
    solution:
      "Introduced Redis caching with event-based invalidation and WebSocket connections for live updates, reducing DB load by 70%.",
    results:
      "Reduced dashboard load time from 4.2s to 0.9s. Supported 500+ concurrent users without degradation.",
    liveUrl: "#",
    repoUrl: "#",
    category: "SaaS",
    thumbnail: images.projects.dashboard,
    gallery: [images.projects.dashboard, images.projects.saas, images.projects.ecommerce],
  },
};

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS[slug];
  if (!project) return { title: "Project Not Found" };
  return {
    title: project.title,
    description: project.overview,
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = PROJECTS[slug];
  if (!project) notFound();

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 gradient-hero overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-text-primary transition-colors mb-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 rounded"
          >
            <FiArrowLeft className="w-4 h-4" aria-hidden="true" />
            Back to Portfolio
          </Link>

          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-6 mb-8">
            <div className="max-w-3xl">
              <Badge variant="brand" className="mb-4">{project.category}</Badge>
              <h1 className="text-4xl sm:text-5xl font-bold text-text-primary leading-tight mb-5">
                {project.title}
              </h1>
              <p className="text-lg text-text-secondary leading-relaxed">
                {project.overview}
              </p>
            </div>
            <div className="flex gap-3 shrink-0">
              {project.liveUrl && (
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                  <Button size="md">
                    <FiExternalLink className="w-4 h-4 mr-2" aria-hidden="true" />
                    Live Demo
                  </Button>
                </a>
              )}
              {project.repoUrl && (
                <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                  <Button variant="secondary" size="md">
                    <FiGithub className="w-4 h-4 mr-2" aria-hidden="true" />
                    View Code
                  </Button>
                </a>
              )}
            </div>
          </div>

          {/* Hero image */}
          <div className="relative aspect-video rounded-2xl overflow-hidden border border-surface-400/30">
            <Image
              src={project.thumbnail}
              alt={`${project.title} screenshot`}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1280px) 100vw, 1280px"
            />
          </div>
        </div>
      </section>

      {/* Details */}
      <section className="section-padding">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Main content */}
            <div className="lg:col-span-2 space-y-12">
              <div>
                <h2 className="text-2xl font-bold text-text-primary mb-4">Project Overview</h2>
                <p className="text-text-secondary leading-relaxed">{project.description}</p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-text-primary mb-4">The Challenge</h2>
                <p className="text-text-secondary leading-relaxed">{project.challenges}</p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-text-primary mb-4">The Solution</h2>
                <p className="text-text-secondary leading-relaxed">{project.solution}</p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-text-primary mb-4">Results</h2>
                <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-6">
                  <p className="text-text-secondary leading-relaxed">{project.results}</p>
                </div>
              </div>

              {/* Gallery */}
              {project.gallery.length > 1 && (
                <div>
                  <h2 className="text-2xl font-bold text-text-primary mb-6">Gallery</h2>
                  <div className="grid grid-cols-2 gap-4">
                    {project.gallery.slice(1).map((img, i) => (
                      <div key={i} className="relative aspect-video rounded-xl overflow-hidden border border-surface-400/30">
                        <Image
                          src={img}
                          alt={`${project.title} screenshot ${i + 2}`}
                          fill
                          className="object-cover"
                          sizes="(max-width: 1024px) 50vw, 33vw"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <aside>
              <div className="sticky top-28 space-y-6">
                {/* Tech stack */}
                <div className="rounded-2xl border border-surface-400/30 bg-surface-700/30 p-5">
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-brand-400 mb-4">Tech Stack</h3>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((t) => (
                      <span
                        key={t}
                        className="rounded-lg border border-surface-400/40 bg-surface-600/50 px-3 py-1 text-xs font-medium text-text-secondary"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Features */}
                <div className="rounded-2xl border border-surface-400/30 bg-surface-700/30 p-5">
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-brand-400 mb-4">Features</h3>
                  <ul className="space-y-2.5">
                    {project.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm text-text-secondary">
                        <FiCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA */}
                <div className="rounded-2xl border border-brand-500/20 bg-brand-600/5 p-5 text-center">
                  <p className="text-sm text-text-secondary mb-4">Interested in a similar project?</p>
                  <Link href="/contact" className="block">
                    <Button className="w-full justify-center">Get in Touch</Button>
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
