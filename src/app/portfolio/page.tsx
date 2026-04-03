"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import Badge from "@/components/ui/Badge";
import SectionHeading from "@/components/ui/SectionHeading";
import { FiSearch, FiExternalLink, FiGithub } from "react-icons/fi";
import { images } from "@/lib/images";

const ALL_PROJECTS = [
  {
    slug: "ecommerce-platform",
    title: "E-Commerce Platform",
    overview: "Full-featured online store with Stripe payments, custom CMS, and advanced filtering.",
    tech: ["Next.js", "TypeScript", "Stripe", "MySQL", "Prisma"],
    thumbnail: images.projects.ecommerce,
    category: "E-Commerce",
    type: "Full Stack",
    featured: true,
    liveUrl: "#",
    repoUrl: "#",
  },
  {
    slug: "saas-dashboard",
    title: "SaaS Analytics Dashboard",
    overview: "Real-time analytics with interactive charts, multi-tenant support, and export capabilities.",
    tech: ["React", "Recharts", "Node.js", "PostgreSQL"],
    thumbnail: images.projects.dashboard,
    category: "SaaS",
    type: "Full Stack",
    featured: true,
    liveUrl: "#",
    repoUrl: "#",
  },
  {
    slug: "marketing-landing",
    title: "Marketing Landing Page",
    overview: "High-conversion landing page with A/B testing and CRM integration.",
    tech: ["Next.js", "Tailwind CSS", "Framer Motion"],
    thumbnail: images.projects.landing,
    category: "Marketing",
    type: "Frontend",
    featured: false,
    liveUrl: "#",
    repoUrl: null,
  },
  {
    slug: "mobile-app",
    title: "Mobile Banking App",
    overview: "React Native mobile application with biometric authentication and real-time notifications.",
    tech: ["React Native", "TypeScript", "Firebase"],
    thumbnail: images.projects.mobile,
    category: "Mobile",
    type: "Mobile",
    featured: false,
    liveUrl: "#",
    repoUrl: null,
  },
  {
    slug: "saas-platform",
    title: "Project Management SaaS",
    overview: "Team collaboration platform with kanban boards, file sharing, and time tracking.",
    tech: ["Next.js", "tRPC", "Prisma", "MySQL"],
    thumbnail: images.projects.saas,
    category: "SaaS",
    type: "Full Stack",
    featured: true,
    liveUrl: "#",
    repoUrl: "#",
  },
  {
    slug: "portfolio-redesign",
    title: "Portfolio Redesign",
    overview: "Complete redesign of a design studio's website with CMS integration.",
    tech: ["Next.js", "Sanity CMS", "Framer Motion"],
    thumbnail: images.projects.placeholder,
    category: "Portfolio",
    type: "Frontend",
    featured: false,
    liveUrl: "#",
    repoUrl: null,
  },
];

const CATEGORIES = ["All", "E-Commerce", "SaaS", "Marketing", "Mobile", "Portfolio"];
const TYPES      = ["All", "Frontend", "Full Stack", "Mobile"];

export default function PortfolioPage() {
  const [search,   setSearch]   = useState("");
  const [category, setCategory] = useState("All");
  const [type,     setType]     = useState("All");

  const filtered = useMemo(() => {
    return ALL_PROJECTS.filter((p) => {
      const matchesSearch =
        !search ||
        p.title.toLowerCase().includes(search.toLowerCase()) ||
        p.overview.toLowerCase().includes(search.toLowerCase()) ||
        p.tech.some((t) => t.toLowerCase().includes(search.toLowerCase()));
      const matchesCategory = category === "All" || p.category === category;
      const matchesType     = type === "All" || p.type === type;
      return matchesSearch && matchesCategory && matchesType;
    });
  }, [search, category, type]);

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-16 overflow-hidden gradient-hero">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block mb-4 text-xs font-semibold uppercase tracking-widest text-brand-400">
              Portfolio
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold text-text-primary leading-tight mb-5">
              Projects &amp; Case Studies
            </h1>
            <p className="text-lg text-text-secondary leading-relaxed">
              A selection of work that spans e-commerce, SaaS platforms, marketing
              websites, and more — each crafted with care and a commitment to quality.
            </p>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section aria-label="Project filters" className="sticky top-16 z-30 border-b border-surface-600/40 bg-surface-900/90 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            {/* Search */}
            <div className="relative flex-1 max-w-sm">
              <FiSearch aria-hidden="true" className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
              <input
                type="search"
                placeholder="Search projects…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                aria-label="Search projects"
                className="w-full pl-9 pr-4 py-2 rounded-xl border border-surface-400/40 bg-surface-700/60 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500"
              />
            </div>

            {/* Category filter */}
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  onClick={() => setCategory(c)}
                  aria-pressed={category === c}
                  className={`rounded-full px-3 py-1 text-xs font-medium transition-all duration-200 ${
                    category === c
                      ? "bg-brand-600 text-white"
                      : "border border-surface-400/40 text-text-secondary hover:text-text-primary hover:border-surface-300"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>

            {/* Type filter */}
            <div className="flex gap-2" role="group" aria-label="Filter by type">
              {TYPES.map((t) => (
                <button
                  key={t}
                  onClick={() => setType(t)}
                  aria-pressed={type === t}
                  className={`rounded-full px-3 py-1 text-xs font-medium transition-all duration-200 ${
                    type === t
                      ? "bg-accent-600 text-white"
                      : "border border-surface-400/40 text-text-secondary hover:text-text-primary hover:border-surface-300"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Grid */}
      <section aria-label="Project listing" className="section-padding">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <span aria-hidden="true" className="text-5xl mb-4">🔍</span>
              <h2 className="text-xl font-semibold text-text-primary mb-2">No projects found</h2>
              <p className="text-sm text-text-secondary">Try adjusting your search or filters.</p>
            </div>
          ) : (
            <>
              <p className="text-sm text-text-muted mb-8" aria-live="polite">
                Showing {filtered.length} of {ALL_PROJECTS.length} projects
              </p>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {filtered.map((project) => (
                  <article
                    key={project.slug}
                    className="group relative flex flex-col rounded-2xl border border-surface-400/30 bg-surface-700/30 overflow-hidden hover:border-brand-500/40 hover:-translate-y-1 transition-all duration-300 hover:shadow-xl hover:shadow-brand-900/20"
                  >
                    <div className="relative aspect-video overflow-hidden bg-surface-600">
                      <Image
                        src={project.thumbnail}
                        alt={`${project.title} preview`}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-surface-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <div className="absolute inset-0 flex items-end justify-between p-4 opacity-0 group-hover:opacity-100 transition-all duration-300">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            aria-label={`Live demo of ${project.title}`}
                            className="flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 backdrop-blur-sm px-3 py-1.5 text-xs font-medium text-white hover:bg-white/20 transition-colors"
                          >
                            <FiExternalLink className="w-3 h-3" aria-hidden="true" />
                            Live Demo
                          </a>
                        )}
                        {project.repoUrl && (
                          <a
                            href={project.repoUrl}
                            aria-label={`Repository for ${project.title}`}
                            className="flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 backdrop-blur-sm px-3 py-1.5 text-xs font-medium text-white hover:bg-white/20 transition-colors"
                          >
                            <FiGithub className="w-3 h-3" aria-hidden="true" />
                            Repo
                          </a>
                        )}
                      </div>
                      {project.featured && (
                        <div className="absolute top-3 right-3">
                          <Badge variant="brand">Featured</Badge>
                        </div>
                      )}
                    </div>
                    <div className="flex flex-col flex-1 p-5">
                      <div className="flex items-center gap-2 mb-3">
                        <Badge variant="accent">{project.category}</Badge>
                        <Badge variant="outline">{project.type}</Badge>
                      </div>
                      <h2 className="text-base font-semibold text-text-primary mb-2 group-hover:text-brand-300 transition-colors">
                        <Link
                          href={`/portfolio/${project.slug}`}
                          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 rounded"
                        >
                          {project.title}
                        </Link>
                      </h2>
                      <p className="text-sm text-text-secondary leading-relaxed mb-4 flex-1">
                        {project.overview}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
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
            </>
          )}
        </div>
      </section>
    </>
  );
}
