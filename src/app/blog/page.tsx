"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import Badge from "@/components/ui/Badge";
import { FiSearch, FiClock, FiCalendar } from "react-icons/fi";
import { formatDate } from "@/lib/utils";

const ALL_POSTS = [
  {
    slug: "building-performant-nextjs-apps",
    title: "Building Performant Next.js Applications in 2024",
    excerpt:
      "A deep dive into the techniques and strategies for achieving excellent Core Web Vitals scores and Lighthouse performance ratings with Next.js.",
    coverImageUrl: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&q=80",
    category: { name: "Performance", slug: "performance" },
    tags: ["Next.js", "Performance", "Core Web Vitals"],
    readTimeMinutes: 8,
    featured: true,
    publishedAt: "2024-11-15",
  },
  {
    slug: "mastering-tailwind-css-design-systems",
    title: "Mastering Tailwind CSS for Design Systems",
    excerpt:
      "How to build scalable, consistent design systems with Tailwind CSS, custom tokens, and a component-first architecture.",
    coverImageUrl: "https://images.unsplash.com/photo-1558655146-d09347e92766?w=800&q=80",
    category: { name: "Design", slug: "design" },
    tags: ["Tailwind CSS", "Design Systems", "CSS"],
    readTimeMinutes: 6,
    featured: false,
    publishedAt: "2024-10-28",
  },
  {
    slug: "react-accessibility-guide",
    title: "The Developer's Guide to React Accessibility",
    excerpt:
      "Practical techniques for building accessible React applications that meet WCAG 2.1 AA standards without sacrificing developer experience.",
    coverImageUrl: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=800&q=80",
    category: { name: "Accessibility", slug: "accessibility" },
    tags: ["React", "Accessibility", "WCAG"],
    readTimeMinutes: 10,
    featured: true,
    publishedAt: "2024-10-10",
  },
  {
    slug: "typescript-patterns-frontend",
    title: "TypeScript Patterns Every Frontend Developer Should Know",
    excerpt:
      "Advanced TypeScript patterns that will make your frontend code more robust, readable, and maintainable.",
    coverImageUrl: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800&q=80",
    category: { name: "TypeScript", slug: "typescript" },
    tags: ["TypeScript", "Patterns", "Frontend"],
    readTimeMinutes: 9,
    featured: false,
    publishedAt: "2024-09-20",
  },
  {
    slug: "prisma-nextjs-full-stack",
    title: "Building Full-Stack Apps with Next.js and Prisma",
    excerpt:
      "A complete guide to using Prisma ORM with Next.js API routes to build type-safe, efficient database-driven applications.",
    coverImageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
    category: { name: "Full Stack", slug: "full-stack" },
    tags: ["Next.js", "Prisma", "MySQL", "Full Stack"],
    readTimeMinutes: 12,
    featured: false,
    publishedAt: "2024-09-05",
  },
  {
    slug: "framer-motion-animations",
    title: "Crafting Delightful Animations with Framer Motion",
    excerpt:
      "How to add meaningful, performant animations to your React applications using Framer Motion without overwhelming users.",
    coverImageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    category: { name: "Animation", slug: "animation" },
    tags: ["Framer Motion", "Animation", "React", "UX"],
    readTimeMinutes: 7,
    featured: false,
    publishedAt: "2024-08-18",
  },
  {
    slug: "react-server-components-explained",
    title: "React Server Components Explained for Frontend Developers",
    excerpt:
      "A clear, practical breakdown of React Server Components — what they are, when to use them, and how they change the way you think about data fetching.",
    coverImageUrl: "https://images.unsplash.com/photo-1633356122102-3fe601e05bd2?w=800&q=80",
    category: { name: "React", slug: "react" },
    tags: ["React", "Server Components", "Next.js"],
    readTimeMinutes: 9,
    featured: false,
    publishedAt: "2024-07-30",
  },
  {
    slug: "css-grid-modern-layouts",
    title: "Modern Layouts with CSS Grid: A Practical Guide",
    excerpt:
      "Move beyond basic grid usage. This guide covers named areas, subgrid, auto-placement tricks, and responsive layouts without a single media query.",
    coverImageUrl: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&q=80",
    category: { name: "Design", slug: "design" },
    tags: ["CSS", "Grid", "Layout", "Responsive"],
    readTimeMinutes: 6,
    featured: false,
    publishedAt: "2024-07-12",
  },
  {
    slug: "api-security-nextjs",
    title: "Securing Your Next.js API Routes: A Complete Checklist",
    excerpt:
      "Rate limiting, authentication, input validation, CORS, and more — everything you need to ship API routes that are secure by default.",
    coverImageUrl: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=800&q=80",
    category: { name: "Full Stack", slug: "full-stack" },
    tags: ["Next.js", "Security", "API", "Full Stack"],
    readTimeMinutes: 11,
    featured: false,
    publishedAt: "2024-06-25",
  },
  {
    slug: "state-management-2024",
    title: "Choosing the Right State Management in 2024",
    excerpt:
      "Zustand, Jotai, Redux Toolkit, or just React context? A pragmatic comparison to help you pick the right tool for your project's actual needs.",
    coverImageUrl: "https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?w=800&q=80",
    category: { name: "React", slug: "react" },
    tags: ["React", "State Management", "Zustand", "Redux"],
    readTimeMinutes: 8,
    featured: false,
    publishedAt: "2024-06-08",
  },
];

const CATEGORIES = ["All", "Performance", "Design", "Accessibility", "TypeScript", "Full Stack", "Animation", "React"];

export default function BlogPage() {
  const [search,   setSearch]   = useState("");
  const [category, setCategory] = useState("All");

  const filtered = useMemo(() => {
    return ALL_POSTS.filter((p) => {
      const matchesSearch =
        !search ||
        p.title.toLowerCase().includes(search.toLowerCase()) ||
        p.excerpt.toLowerCase().includes(search.toLowerCase()) ||
        p.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));
      const matchesCategory = category === "All" || p.category.name === category;
      return matchesSearch && matchesCategory;
    });
  }, [search, category]);

  const featured = ALL_POSTS.find((p) => p.featured);

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-16 overflow-hidden gradient-hero">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block mb-4 text-xs font-semibold uppercase tracking-widest text-brand-400">
              Insights & Articles
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold text-text-primary leading-tight mb-5">
              The MCODev Blog
            </h1>
            <p className="text-lg text-text-secondary leading-relaxed">
              Practical articles on frontend development, performance, accessibility,
              and building great web experiences.
            </p>
          </div>
        </div>
      </section>

      {/* Featured post */}
      {featured && (
        <section aria-label="Featured article" className="section-padding bg-surface-800/40">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <span className="inline-block mb-6 text-xs font-semibold uppercase tracking-widest text-brand-400">
              Featured Article
            </span>
            <article className="group grid lg:grid-cols-2 gap-8 rounded-2xl border border-surface-400/30 bg-surface-700/30 overflow-hidden hover:border-brand-500/40 transition-all duration-300">
              <div className="relative aspect-video lg:aspect-auto overflow-hidden bg-surface-600">
                <Image
                  src={featured.coverImageUrl}
                  alt={featured.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="p-8 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-4">
                  <Badge variant="brand">{featured.category.name}</Badge>
                  <span className="flex items-center gap-1 text-xs text-text-muted">
                    <FiClock className="w-3 h-3" aria-hidden="true" />
                    {featured.readTimeMinutes} min read
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-text-primary mb-4 group-hover:text-brand-300 transition-colors">
                  <Link href={`/blog/${featured.slug}`} className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 rounded">
                    {featured.title}
                  </Link>
                </h2>
                <p className="text-text-secondary leading-relaxed mb-6">{featured.excerpt}</p>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-xs text-text-muted">
                    <FiCalendar className="w-3 h-3" aria-hidden="true" />
                    {formatDate(featured.publishedAt, "short")}
                  </span>
                  <Link
                    href={`/blog/${featured.slug}`}
                    className="text-sm font-semibold text-brand-400 hover:text-brand-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 rounded"
                    aria-label={`Read ${featured.title}`}
                  >
                    Read Article →
                  </Link>
                </div>
              </div>
            </article>
          </div>
        </section>
      )}

      {/* Filters */}
      <div className="border-b border-surface-600/40 bg-surface-900/80 backdrop-blur-md sticky top-16 z-30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            <div className="relative flex-1 max-w-sm">
              <FiSearch aria-hidden="true" className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
              <input
                type="search"
                placeholder="Search articles…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                aria-label="Search articles"
                className="w-full pl-9 pr-4 py-2 rounded-xl border border-surface-400/40 bg-surface-700/60 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500"
              />
            </div>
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
          </div>
        </div>
      </div>

      {/* Articles grid */}
      <section aria-label="Articles" className="section-padding">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <span aria-hidden="true" className="text-5xl mb-4">📝</span>
              <h2 className="text-xl font-semibold text-text-primary mb-2">No articles found</h2>
              <p className="text-sm text-text-secondary">Try adjusting your search or filters.</p>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((post) => (
                <article
                  key={post.slug}
                  className="group flex flex-col rounded-2xl border border-surface-400/30 bg-surface-700/30 overflow-hidden hover:border-brand-500/40 hover:-translate-y-1 transition-all duration-300 hover:shadow-xl hover:shadow-brand-900/20"
                >
                  <div className="relative aspect-video overflow-hidden bg-surface-600">
                    <Image
                      src={post.coverImageUrl}
                      alt={post.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                  <div className="flex flex-col flex-1 p-5">
                    <div className="flex items-center gap-3 mb-3">
                      <Badge variant="brand">{post.category.name}</Badge>
                      <span className="flex items-center gap-1 text-xs text-text-muted">
                        <FiClock className="w-3 h-3" aria-hidden="true" />
                        {post.readTimeMinutes} min
                      </span>
                    </div>
                    <h2 className="text-base font-semibold text-text-primary mb-2 group-hover:text-brand-300 transition-colors">
                      <Link
                        href={`/blog/${post.slug}`}
                        className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 rounded"
                      >
                        {post.title}
                      </Link>
                    </h2>
                    <p className="text-sm text-text-secondary leading-relaxed mb-4 flex-1">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between mt-auto pt-3 border-t border-surface-600/40">
                      <span className="flex items-center gap-1.5 text-xs text-text-muted">
                        <FiCalendar className="w-3 h-3" aria-hidden="true" />
                        {formatDate(post.publishedAt, "short")}
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {post.tags.slice(0, 2).map((tag) => (
                          <span key={tag} className="text-xs text-text-muted border border-surface-400/30 rounded-full px-2 py-0.5">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
