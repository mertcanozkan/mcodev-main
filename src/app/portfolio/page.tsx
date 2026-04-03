"use client";

import { useState, useMemo, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import Badge from "@/components/ui/Badge";
import { FiSearch, FiExternalLink, FiGithub } from "react-icons/fi";
import { images } from "@/lib/images";

interface Project {
  id: number;
  slug: string;
  title: string;
  overview: string;
  techStack: string[];
  thumbnailUrl: string | null;
  images: { url: string }[];
  category: string;
  type: string;
  featured: boolean;
  liveDemoUrl: string | null;
  repoUrl: string | null;
}

const TYPES = ["All", "Frontend", "Full Stack", "Backend", "Mobile"];

export default function PortfolioPage() {
  const [projects,  setProjects]  = useState<Project[]>([]);
  const [loading,   setLoading]   = useState(true);
  const [search,    setSearch]    = useState("");
  const [category,  setCategory]  = useState("All");
  const [type,      setType]      = useState("All");

  const parseArr = (v: unknown): string[] => {
    if (Array.isArray(v)) return v as string[];
    if (typeof v === "string") try { return JSON.parse(v); } catch { return []; }
    return [];
  };

  useEffect(() => {
    fetch("/api/projects?pageSize=50")
      .then((r) => r.json())
      .then((json) => {
        const items = (json.data?.items ?? []).map((p: Project) => ({
          ...p,
          techStack: parseArr(p.techStack),
          features:  parseArr(p.features),
        }));
        setProjects(items);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category))).filter(Boolean);
    return ["All", ...unique];
  }, [projects]);

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const matchesSearch =
        !search ||
        p.title.toLowerCase().includes(search.toLowerCase()) ||
        p.overview.toLowerCase().includes(search.toLowerCase()) ||
        p.techStack.some((t) => t.toLowerCase().includes(search.toLowerCase()));
      const matchesCategory = category === "All" || p.category === category;
      const matchesType     = type === "All" || p.type === type;
      return matchesSearch && matchesCategory && matchesType;
    });
  }, [projects, search, category, type]);

  const thumbnail = (p: Project) =>
    p.thumbnailUrl || p.images[0]?.url || images.projects.placeholder;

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
              {categories.map((c) => (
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
          {loading ? (
            <div className="flex justify-center py-24">
              <span className="w-8 h-8 border-2 border-brand-500 border-t-transparent rounded-full animate-spin" />
            </div>
          ) : filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <span aria-hidden="true" className="text-5xl mb-4">🔍</span>
              <h2 className="text-xl font-semibold text-text-primary mb-2">No projects found</h2>
              <p className="text-sm text-text-secondary">Try adjusting your search or filters.</p>
            </div>
          ) : (
            <>
              <p className="text-sm text-text-muted mb-8" aria-live="polite">
                Showing {filtered.length} of {projects.length} projects
              </p>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {filtered.map((project) => (
                  <article
                    key={project.slug}
                    className="group relative flex flex-col rounded-2xl border border-surface-400/30 bg-surface-700/30 overflow-hidden hover:border-brand-500/40 hover:-translate-y-1 transition-all duration-300 hover:shadow-xl hover:shadow-brand-900/20"
                  >
                    <div className="relative aspect-video overflow-hidden bg-surface-600">
                      <Image
                        src={thumbnail(project)}
                        alt={`${project.title} preview`}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-surface-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <div className="absolute inset-0 flex items-end justify-between p-4 opacity-0 group-hover:opacity-100 transition-all duration-300">
                        {project.liveDemoUrl && (
                          <a
                            href={project.liveDemoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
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
                            target="_blank"
                            rel="noopener noreferrer"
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
                        {project.techStack.map((t) => (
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
