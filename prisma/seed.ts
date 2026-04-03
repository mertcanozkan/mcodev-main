import { PrismaClient } from "@prisma/client";
import { hash } from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱  Seeding MCODev database…");

  // ─── Admin user ────────────────────────────────────────────────────
  const passwordHash = await hash("Admin@MCODev2024!", 12);

  await prisma.adminUser.upsert({
    where:  { email: "admin@mcodev.com" },
    update: {},
    create: {
      email:        "admin@mcodev.com",
      passwordHash,
      name:         "MCODev Admin",
      role:         "admin",
    },
  });
  console.log("✅  Admin user created — admin@mcodev.com / Admin@MCODev2024!");

  // ─── Blog categories ───────────────────────────────────────────────
  const categories = await Promise.all([
    prisma.blogCategory.upsert({
      where:  { slug: "performance" },
      update: {},
      create: { name: "Performance", slug: "performance", description: "Web performance, Core Web Vitals, and speed optimisation" },
    }),
    prisma.blogCategory.upsert({
      where:  { slug: "design" },
      update: {},
      create: { name: "Design", slug: "design", description: "Design systems, UI patterns, and visual principles" },
    }),
    prisma.blogCategory.upsert({
      where:  { slug: "accessibility" },
      update: {},
      create: { name: "Accessibility", slug: "accessibility", description: "Building inclusive and accessible web experiences" },
    }),
    prisma.blogCategory.upsert({
      where:  { slug: "typescript" },
      update: {},
      create: { name: "TypeScript", slug: "typescript", description: "TypeScript patterns and best practices" },
    }),
  ]);
  console.log("✅  Blog categories created");

  // ─── Projects ──────────────────────────────────────────────────────
  const projectsData = [
    {
      slug:         "ecommerce-platform",
      title:        "E-Commerce Platform",
      overview:     "Full-featured online store with Stripe payments, custom CMS, and advanced filtering.",
      description:  "A complete e-commerce solution built for a UK fashion brand, handling thousands of SKUs, multiple currencies, and a seamless checkout experience.",
      techStack:    ["Next.js 14", "TypeScript", "Tailwind CSS", "Stripe", "MySQL", "Prisma"],
      features:     ["Advanced product filtering", "Real-time cart", "Stripe payments", "Custom admin CMS", "SEO-optimised pages"],
      challenges:   "Building a performant filtering system for complex multi-attribute queries at scale.",
      solution:     "Implemented indexed MySQL queries with cursor-based pagination and React Query caching.",
      results:      "Conversion rate improved by 34%. Lighthouse score: 96. Load time under 1.2s.",
      liveDemoUrl:  null,
      repoUrl:      null,
      category:     "E-Commerce",
      type:         "Full Stack",
      featured:     true,
      published:    true,
      sortOrder:    1,
      thumbnailUrl: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80",
    },
    {
      slug:         "saas-dashboard",
      title:        "SaaS Analytics Dashboard",
      overview:     "Real-time analytics with interactive charts, multi-tenant support, and data export.",
      description:  "Comprehensive analytics platform for a B2B SaaS company, serving hundreds of client accounts with different permission levels.",
      techStack:    ["React", "TypeScript", "Recharts", "Node.js", "PostgreSQL", "Redis"],
      features:     ["Real-time data visualisation", "Multi-tenant architecture", "Custom date filtering", "CSV/PDF export"],
      challenges:   "Managing real-time updates for hundreds of simultaneous users.",
      solution:     "Redis caching with event-based invalidation and WebSocket connections, reducing DB load by 70%.",
      results:      "Dashboard load time from 4.2s to 0.9s. Supports 500+ concurrent users.",
      liveDemoUrl:  null,
      repoUrl:      null,
      category:     "SaaS",
      type:         "Full Stack",
      featured:     true,
      published:    true,
      sortOrder:    2,
      thumbnailUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    },
    {
      slug:         "marketing-landing",
      title:        "Marketing Landing Page",
      overview:     "High-conversion landing page with A/B testing and CRM integration.",
      description:  "Campaign landing page for a digital marketing agency, designed to maximise conversions and integrate with HubSpot.",
      techStack:    ["Next.js", "Tailwind CSS", "Framer Motion", "HubSpot API"],
      features:     ["A/B testing support", "CRM integration", "Conversion tracking", "Mobile-optimised"],
      challenges:   null,
      solution:     null,
      results:      "42% improvement in lead capture rate vs previous page.",
      liveDemoUrl:  null,
      repoUrl:      null,
      category:     "Marketing",
      type:         "Frontend",
      featured:     false,
      published:    true,
      sortOrder:    3,
      thumbnailUrl: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&q=80",
    },
  ];

  for (const data of projectsData) {
    await prisma.project.upsert({
      where:  { slug: data.slug },
      update: {},
      create: data,
    });
  }
  console.log("✅  Projects created");

  // ─── Testimonials ──────────────────────────────────────────────────
  const testimonialsData = [
    {
      name:      "Sarah Mitchell",
      role:      "Head of Product",
      company:   "TechFlow Ltd",
      content:   "Working with MCODev was an absolute pleasure. The attention to detail, clean code, and premium finish exceeded our expectations. Our conversion rate improved by 34% after the redesign.",
      rating:    5,
      avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&q=80",
      featured:  true,
      published: true,
      sortOrder: 1,
    },
    {
      name:      "James Lawson",
      role:      "Founder & CEO",
      company:   "Launchpad Studio",
      content:   "Exceptional quality, delivered on time and to budget. The Next.js application built by MCODev has a Lighthouse score of 98 and our users love the experience.",
      rating:    5,
      avatarUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&q=80",
      featured:  true,
      published: true,
      sortOrder: 2,
    },
    {
      name:      "Priya Sharma",
      role:      "Marketing Director",
      company:   "Elevate Brands",
      content:   "The landing page MCODev built for our campaign was stunning and performed brilliantly. Fast load times, beautiful animations, and a clear conversion path.",
      rating:    5,
      avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&q=80",
      featured:  false,
      published: true,
      sortOrder: 3,
    },
    {
      name:      "Thomas Clarke",
      role:      "CTO",
      company:   "Nexus Digital",
      content:   "Technical depth, clear communication, and genuine care for the end user. MCODev delivered a complex SaaS dashboard that our team is proud of.",
      rating:    5,
      avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&q=80",
      featured:  true,
      published: true,
      sortOrder: 4,
    },
  ];

  for (const data of testimonialsData) {
    await prisma.testimonial.create({ data }).catch(() => {
      // Skip duplicates on re-seed
    });
  }
  console.log("✅  Testimonials created");

  // ─── Blog posts ────────────────────────────────────────────────────
  const blogPostsData = [
    {
      slug:           "building-performant-nextjs-apps",
      title:          "Building Performant Next.js Applications in 2024",
      excerpt:        "A deep dive into techniques for achieving excellent Core Web Vitals and Lighthouse scores with Next.js.",
      content:        "<h2>Why Performance Matters</h2><p>Web performance directly impacts user experience, conversion rates, and search rankings. In this article I share the techniques I use on every Next.js project.</p><h2>Key Techniques</h2><ul><li>Server Components by default</li><li>Image optimisation with next/image</li><li>Strategic caching</li><li>Code splitting with dynamic imports</li></ul>",
      coverImageUrl:  "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=1200&q=80",
      categoryId:     categories[0].id,
      tags:           JSON.parse(JSON.stringify(["Next.js", "Performance", "Core Web Vitals"])),
      published:      true,
      featured:       true,
      readTimeMinutes: 8,
      seoTitle:       "Building Performant Next.js Apps | MCODev",
      seoDescription: "Learn how to build high-performance Next.js applications with excellent Core Web Vitals.",
    },
    {
      slug:           "react-accessibility-guide",
      title:          "The Developer's Guide to React Accessibility",
      excerpt:        "Practical techniques for building accessible React applications that meet WCAG 2.1 AA standards.",
      content:        "<h2>Why Accessibility Matters</h2><p>Around 15% of the global population lives with some form of disability. Accessible web applications reach more users and rank better in search.</p><h2>Core Principles</h2><ul><li>Semantic HTML first</li><li>Keyboard navigation</li><li>Focus management</li><li>ARIA — use sparingly</li></ul>",
      coverImageUrl:  "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=1200&q=80",
      categoryId:     categories[2].id,
      tags:           JSON.parse(JSON.stringify(["React", "Accessibility", "WCAG"])),
      published:      true,
      featured:       true,
      readTimeMinutes: 10,
      seoTitle:       "React Accessibility Guide | MCODev",
      seoDescription: "Practical guide to building accessible React applications that meet WCAG 2.1 AA standards.",
    },
  ];

  for (const data of blogPostsData) {
    await prisma.blogPost.upsert({
      where:  { slug: data.slug },
      update: {},
      create: data,
    });
  }
  console.log("✅  Blog posts created");

  // ─── Site settings ─────────────────────────────────────────────────
  const settingsData = [
    { key: "site_title",        value: "MCODev",                          label: "Site Title" },
    { key: "site_tagline",      value: "Premium Frontend Developer",      label: "Site Tagline" },
    { key: "contact_email",     value: "hello@mcodev.com",                label: "Contact Email" },
    { key: "twitter_handle",    value: "@mcodev",                         label: "Twitter Handle" },
    { key: "availability_text", value: "Available for new projects",      label: "Availability Status" },
    { key: "github_url",        value: "https://github.com/mcodev",       label: "GitHub URL" },
    { key: "linkedin_url",      value: "https://linkedin.com/in/mcodev",  label: "LinkedIn URL" },
  ];

  for (const data of settingsData) {
    await prisma.siteSetting.upsert({
      where:  { key: data.key },
      update: { value: data.value },
      create: data,
    });
  }
  console.log("✅  Site settings created");

  console.log("\n🎉  Database seeded successfully!");
  console.log("─────────────────────────────────");
  console.log("Admin login:");
  console.log("  Email:    admin@mcodev.com");
  console.log("  Password: Admin@MCODev2024!");
  console.log("─────────────────────────────────");
}

main()
  .catch((e) => {
    console.error("❌  Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
