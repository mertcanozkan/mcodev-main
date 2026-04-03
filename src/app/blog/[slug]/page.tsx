import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Badge from "@/components/ui/Badge";
import { FiArrowLeft, FiClock, FiCalendar, FiTwitter, FiLinkedin, FiLink } from "react-icons/fi";
import { formatDate } from "@/lib/utils";
import CTASection from "@/components/sections/CTASection";

const POSTS: Record<string, {
  title: string; excerpt: string; content: string;
  coverImageUrl: string; category: { name: string }; tags: string[];
  readTimeMinutes: number; publishedAt: string; seoDescription?: string;
}> = {
  "building-performant-nextjs-apps": {
    title: "Building Performant Next.js Applications in 2024",
    excerpt:
      "A deep dive into the techniques and strategies for achieving excellent Core Web Vitals scores and Lighthouse performance ratings with Next.js.",
    coverImageUrl: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=1200&q=80",
    category: { name: "Performance" },
    tags: ["Next.js", "Performance", "Core Web Vitals"],
    readTimeMinutes: 8,
    publishedAt: "2024-11-15",
    seoDescription:
      "Learn how to build performant Next.js applications with excellent Core Web Vitals scores. Covers image optimisation, code splitting, and more.",
    content: `
<h2>Why Performance Matters</h2>
<p>Web performance is not just a technical metric — it has a direct impact on user experience, conversion rates, and search rankings. Google's Core Web Vitals are now a ranking factor, making performance a business priority, not just an engineering one.</p>
<p>In this article, I'll share the techniques I use on every Next.js project to ensure fast load times, smooth interactions, and excellent Lighthouse scores.</p>

<h2>1. Optimise Images with next/image</h2>
<p>The <code>next/image</code> component automatically handles image optimisation, including format conversion to WebP, responsive sizing, and lazy loading. Always specify <code>sizes</code> to help the browser choose the right image for the viewport.</p>
<pre><code>import Image from 'next/image';

&lt;Image
  src="/hero.jpg"
  alt="Hero image"
  fill
  sizes="(max-width: 768px) 100vw, 50vw"
  priority // for LCP images
/&gt;</code></pre>

<h2>2. Use Server Components by Default</h2>
<p>Next.js 13+ App Router makes Server Components the default. This means components render on the server, reducing the JavaScript bundle sent to the client. Only add <code>'use client'</code> where interactivity is genuinely needed.</p>

<h2>3. Implement Proper Caching Strategies</h2>
<p>Next.js provides granular caching controls. Use <code>fetch</code> with appropriate <code>revalidate</code> options for data that changes infrequently, and dynamic rendering only where real-time data is required.</p>

<h2>4. Code Splitting and Dynamic Imports</h2>
<p>Large components that are not needed on initial render should be dynamically imported. This reduces the initial bundle size and improves Time to Interactive.</p>
<pre><code>import dynamic from 'next/dynamic';

const HeavyChart = dynamic(() => import('@/components/HeavyChart'), {
  loading: () => &lt;ChartSkeleton /&gt;,
  ssr: false
});</code></pre>

<h2>5. Minimise Layout Shift (CLS)</h2>
<p>Cumulative Layout Shift is often caused by images without dimensions or dynamically injected content. Always specify dimensions for media, and reserve space for dynamic content with CSS aspect-ratio or min-height.</p>

<h2>Key Takeaways</h2>
<ul>
<li>Use Server Components by default, Client Components only when needed</li>
<li>Optimise all images with next/image and correct sizes attributes</li>
<li>Implement strategic caching based on data freshness requirements</li>
<li>Code-split heavy components using dynamic imports</li>
<li>Reserve space for dynamic content to prevent layout shift</li>
</ul>

<p>These techniques consistently produce Lighthouse performance scores in the 90–98 range. The key is to treat performance as a first-class feature, not an afterthought.</p>
    `,
  },
  "react-accessibility-guide": {
    title: "The Developer's Guide to React Accessibility",
    excerpt:
      "Practical techniques for building accessible React applications that meet WCAG 2.1 AA standards without sacrificing developer experience.",
    coverImageUrl: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=1200&q=80",
    category: { name: "Accessibility" },
    tags: ["React", "Accessibility", "WCAG"],
    readTimeMinutes: 10,
    publishedAt: "2024-10-10",
    seoDescription: "A practical guide to building accessible React applications that meet WCAG 2.1 AA standards without sacrificing developer experience.",
    content: `
<h2>Why Accessibility is Non-Negotiable</h2>
<p>Approximately 15% of the global population lives with some form of disability. Building accessible web applications is not only the right thing to do — it is also good for business, improving SEO, reducing legal risk, and reaching a wider audience. In the UK, accessibility is required under the Equality Act 2010.</p>

<h2>Semantic HTML First</h2>
<p>The foundation of accessibility is semantic HTML. Use the right element for the job: <code>&lt;button&gt;</code> for interactive controls, <code>&lt;nav&gt;</code> for navigation, <code>&lt;main&gt;</code> for the primary content area, and <code>&lt;h1&gt;</code>–<code>&lt;h6&gt;</code> in a logical hierarchy. Semantic HTML gives you accessibility for free — screen readers understand it without any extra work.</p>

<h2>Keyboard Navigation</h2>
<p>Every interactive element must be keyboard-accessible. Test your application by unplugging the mouse and navigating with Tab, Shift+Tab, Enter, Space, and Escape. If you cannot reach and operate every feature with a keyboard, it fails WCAG 2.1 AA.</p>
<p>Common pitfalls to avoid:</p>
<ul>
<li>Using <code>&lt;div&gt;</code> or <code>&lt;span&gt;</code> as buttons without <code>role="button"</code> and <code>tabIndex={0}</code></li>
<li>Custom dropdowns that do not respond to arrow keys</li>
<li>Focus traps that prevent users from escaping a section</li>
</ul>

<h2>Focus Management in React</h2>
<p>When a modal or dialog opens, focus should move into it. When it closes, focus must return to the element that triggered it. Use <code>useRef</code> and <code>useEffect</code> to manage this programmatically.</p>
<pre><code>const triggerRef = useRef&lt;HTMLButtonElement&gt;(null);
const dialogRef  = useRef&lt;HTMLDivElement&gt;(null);

useEffect(() => {
  if (isOpen) {
    dialogRef.current?.focus();
  } else {
    triggerRef.current?.focus();
  }
}, [isOpen]);</code></pre>

<h2>ARIA — Use Sparingly</h2>
<p>ARIA attributes should supplement HTML semantics, not replace them. The first rule of ARIA is: do not use ARIA if you can use native HTML instead. Overuse of ARIA creates more problems than it solves. Common valid uses include <code>aria-live</code> for dynamic content updates and <code>aria-label</code> for icon-only buttons.</p>

<h2>Colour Contrast</h2>
<p>WCAG AA requires a contrast ratio of at least 4.5:1 for normal text and 3:1 for large text. Use a tool such as the WebAIM Contrast Checker during design, not just at the end. Dark mode designs are particularly prone to contrast failures.</p>

<h2>Testing Your Work</h2>
<ul>
<li>Automated: run <strong>axe DevTools</strong> or <strong>Lighthouse</strong> in Chrome DevTools</li>
<li>Manual: keyboard-only navigation test, screen reader test with NVDA (Windows) or VoiceOver (macOS)</li>
<li>Zoom: test at 200% browser zoom to catch layout breakages</li>
</ul>

<p>Accessibility is not a checklist — it is a mindset. Build it in from the start, and it costs almost nothing. Bolt it on at the end, and it is expensive and painful. Start with semantic HTML, test with a keyboard, and your users will thank you.</p>
    `,
  },
  "mastering-tailwind-css-design-systems": {
    title: "Mastering Tailwind CSS for Design Systems",
    excerpt:
      "How to build scalable, consistent design systems with Tailwind CSS, custom tokens, and a component-first architecture.",
    coverImageUrl: "https://images.unsplash.com/photo-1558655146-d09347e92766?w=1200&q=80",
    category: { name: "Design" },
    tags: ["Tailwind CSS", "Design Systems", "CSS"],
    readTimeMinutes: 6,
    publishedAt: "2024-10-28",
    seoDescription: "Learn how to build scalable design systems with Tailwind CSS using custom design tokens and a component-first architecture.",
    content: `
<h2>Why Tailwind and Design Systems Go Well Together</h2>
<p>Tailwind CSS is often misunderstood as just a collection of utility classes. At scale, it is one of the most powerful tools for building a consistent design system. Its constraint-based approach — spacing scales, colour palettes, type scales — maps directly to the building blocks of a design system.</p>

<h2>Start with Design Tokens</h2>
<p>In Tailwind v4, design tokens live in your CSS file using the <code>@theme</code> directive. Define your brand colours, spacing, and typography once, and they become available as utilities everywhere.</p>
<pre><code>@theme {
  --color-brand-500: #6366f1;
  --color-brand-600: #4f46e5;
  --font-sans: "Inter", sans-serif;
  --radius-card: 1rem;
}</code></pre>
<p>This single source of truth means your designers and developers are always speaking the same language.</p>

<h2>Component Variants with CVA</h2>
<p>Class Variance Authority (CVA) pairs beautifully with Tailwind to create type-safe component variants. Define a button with primary, secondary, and ghost variants, and you get full TypeScript inference for free.</p>
<pre><code>import { cva } from "class-variance-authority";

const button = cva("rounded-xl font-semibold transition-all", {
  variants: {
    variant: {
      primary:   "bg-brand-600 text-white hover:bg-brand-700",
      secondary: "bg-surface-700 text-text-primary hover:bg-surface-600",
      ghost:     "text-text-secondary hover:text-text-primary",
    },
    size: {
      sm: "px-3 py-1.5 text-sm",
      md: "px-5 py-2.5 text-sm",
      lg: "px-7 py-3.5 text-base",
    },
  },
  defaultVariants: { variant: "primary", size: "md" },
});</code></pre>

<h2>Enforce Consistency with Custom Utilities</h2>
<p>Define reusable utilities for common patterns — section padding, card styles, gradient text — so developers never have to remember the exact class combination again.</p>
<pre><code>@utility section-padding {
  padding-block: clamp(3rem, 8vw, 6rem);
}

@utility glass-card {
  background: color-mix(in srgb, var(--color-surface-700) 60%, transparent);
  backdrop-filter: blur(12px);
  border: 1px solid color-mix(in srgb, var(--color-surface-400) 30%, transparent);
}</code></pre>

<h2>Key Takeaways</h2>
<ul>
<li>Use <code>@theme</code> to centralise design tokens — colours, spacing, typography</li>
<li>Build component variants with CVA for type-safe, readable code</li>
<li>Define custom utilities for repeated multi-class patterns</li>
<li>Document your tokens and components — a design system without docs is not a system</li>
</ul>
<p>A well-structured Tailwind design system is a force multiplier. Once it is in place, building new features becomes faster, more consistent, and more enjoyable.</p>
    `,
  },
  "typescript-patterns-frontend": {
    title: "TypeScript Patterns Every Frontend Developer Should Know",
    excerpt:
      "Advanced TypeScript patterns that will make your frontend code more robust, readable, and maintainable.",
    coverImageUrl: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=1200&q=80",
    category: { name: "TypeScript" },
    tags: ["TypeScript", "Patterns", "Frontend"],
    readTimeMinutes: 9,
    publishedAt: "2024-09-20",
    seoDescription: "Advanced TypeScript patterns for frontend developers — discriminated unions, branded types, utility types, and more.",
    content: `
<h2>Beyond Basic Types</h2>
<p>Most developers are comfortable with TypeScript's basic features — interfaces, generics, union types. But there is a tier of patterns that will genuinely transform your codebase: eliminating entire categories of bugs at compile time, self-documenting APIs, and making refactoring safe.</p>

<h2>Discriminated Unions</h2>
<p>Discriminated unions are one of the most powerful patterns in TypeScript. They model state that can only be in one configuration at a time, eliminating impossible states.</p>
<pre><code>type AsyncState&lt;T&gt; =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; error: string };

function UserProfile({ state }: { state: AsyncState&lt;User&gt; }) {
  if (state.status === "loading") return &lt;Spinner /&gt;;
  if (state.status === "error")   return &lt;Error message={state.error} /&gt;;
  if (state.status === "success") return &lt;Profile user={state.data} /&gt;;
  return null;
}</code></pre>
<p>TypeScript narrows the type in each branch, so <code>state.data</code> is only accessible when <code>status === "success"</code>.</p>

<h2>Branded Types</h2>
<p>Branded types prevent you from accidentally passing a <code>UserId</code> where an <code>OrderId</code> is expected, even though both are strings at runtime.</p>
<pre><code>type Brand&lt;T, B&gt; = T & { readonly _brand: B };
type UserId  = Brand&lt;string, "UserId"&gt;;
type OrderId = Brand&lt;string, "OrderId"&gt;;

function getUser(id: UserId) { /* ... */ }
getUser("abc-123" as UserId); // ✅
getUser("abc-123");           // ❌ Type error</code></pre>

<h2>Utility Types Worth Mastering</h2>
<ul>
<li><code>Partial&lt;T&gt;</code> — all properties optional (great for update payloads)</li>
<li><code>Required&lt;T&gt;</code> — all properties required</li>
<li><code>Pick&lt;T, K&gt;</code> — select specific properties</li>
<li><code>Omit&lt;T, K&gt;</code> — exclude specific properties</li>
<li><code>ReturnType&lt;T&gt;</code> — infer the return type of a function</li>
<li><code>Parameters&lt;T&gt;</code> — infer the parameter types of a function</li>
</ul>

<h2>satisfies Operator</h2>
<p>The <code>satisfies</code> operator (TypeScript 4.9+) validates a value against a type while preserving the most specific type information. Perfect for config objects.</p>
<pre><code>const routes = {
  home:    "/",
  about:   "/about",
  contact: "/contact",
} satisfies Record&lt;string, string&gt;;

// routes.home is inferred as "/" not string
type HomeRoute = typeof routes.home; // "/"</code></pre>

<h2>Template Literal Types</h2>
<p>Template literal types allow you to construct string types programmatically — useful for event names, CSS class patterns, and API routes.</p>
<pre><code>type EventName = "click" | "focus" | "blur";
type Handler   = \`on\${Capitalize&lt;EventName&gt;}\`;
// "onClick" | "onFocus" | "onBlur"</code></pre>

<p>Investing time in TypeScript patterns pays dividends across the lifetime of a project. The goal is not clever types — it is types that catch real bugs and make intent obvious to the next developer.</p>
    `,
  },
  "prisma-nextjs-full-stack": {
    title: "Building Full-Stack Apps with Next.js and Prisma",
    excerpt:
      "A complete guide to using Prisma ORM with Next.js API routes to build type-safe, efficient database-driven applications.",
    coverImageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80",
    category: { name: "Full Stack" },
    tags: ["Next.js", "Prisma", "MySQL", "Full Stack"],
    readTimeMinutes: 12,
    publishedAt: "2024-09-05",
    seoDescription: "Complete guide to building type-safe full-stack applications with Next.js and Prisma ORM, covering schema design, queries, and API routes.",
    content: `
<h2>Why Prisma with Next.js?</h2>
<p>Prisma is an ORM that generates a fully type-safe client from your database schema. Combined with Next.js Server Components and API routes, you get end-to-end type safety from database to UI — with autocomplete at every step and no raw SQL required.</p>

<h2>Setting Up Prisma</h2>
<pre><code>npm install prisma @prisma/client
npx prisma init</code></pre>
<p>This creates a <code>prisma/schema.prisma</code> file and a <code>.env</code> with a <code>DATABASE_URL</code> placeholder. Update the URL with your connection string.</p>

<h2>Defining Your Schema</h2>
<p>The Prisma schema is the single source of truth for your data model. Relations, indexes, and constraints are all defined here.</p>
<pre><code>model Post {
  id          Int       @id @default(autoincrement())
  title       String
  slug        String    @unique
  content     String    @db.LongText
  published   Boolean   @default(false)
  publishedAt DateTime?
  authorId    Int
  author      User      @relation(fields: [authorId], references: [id])
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt

  @@index([published, publishedAt])
}</code></pre>

<h2>Prisma Singleton in Next.js</h2>
<p>In development, Next.js hot-reloads frequently. Without a singleton, each reload creates a new database connection pool, exhausting connections quickly.</p>
<pre><code>// src/lib/db.ts
import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma =
  globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}</code></pre>

<h2>Type-Safe API Routes</h2>
<p>Use Zod to validate incoming request bodies before passing data to Prisma. This ensures your data is always in the expected shape.</p>
<pre><code>import { prisma } from "@/lib/db";
import { z } from "zod";

const schema = z.object({
  title:   z.string().min(3).max(200),
  content: z.string().min(10),
});

export async function POST(req: Request) {
  const body = await req.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return Response.json({ error: parsed.error.issues[0].message }, { status: 400 });
  }
  const post = await prisma.post.create({ data: parsed.data });
  return Response.json({ data: post }, { status: 201 });
}</code></pre>

<h2>Fetching Data in Server Components</h2>
<p>Server Components can query the database directly — no API layer required. This is faster and simpler for read operations that do not need a public API.</p>
<pre><code>// app/posts/page.tsx — Server Component
import { prisma } from "@/lib/db";

export default async function PostsPage() {
  const posts = await prisma.post.findMany({
    where:   { published: true },
    orderBy: { publishedAt: "desc" },
    select:  { id: true, title: true, slug: true, publishedAt: true },
  });

  return (
    &lt;ul&gt;
      {posts.map((p) => (
        &lt;li key={p.id}&gt;{p.title}&lt;/li&gt;
      ))}
    &lt;/ul&gt;
  );
}</code></pre>

<h2>Key Takeaways</h2>
<ul>
<li>Use a Prisma singleton to avoid connection pool exhaustion in development</li>
<li>Always validate API request bodies with Zod before touching the database</li>
<li>Fetch data directly in Server Components for read operations — skip the API layer</li>
<li>Use <code>select</code> to fetch only the columns you need — avoids over-fetching</li>
<li>Add indexes on columns used in <code>WHERE</code> and <code>ORDER BY</code> clauses</li>
</ul>
<p>Prisma and Next.js together are a remarkably productive combination. The type safety pays for itself the first time it catches a bug before it reaches production.</p>
    `,
  },
  "framer-motion-animations": {
    title: "Crafting Delightful Animations with Framer Motion",
    excerpt:
      "How to add meaningful, performant animations to your React applications using Framer Motion without overwhelming users.",
    coverImageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80",
    category: { name: "Animation" },
    tags: ["Framer Motion", "Animation", "React", "UX"],
    readTimeMinutes: 7,
    publishedAt: "2024-08-18",
    seoDescription: "Learn how to add meaningful, performant animations to React applications using Framer Motion — from basic transitions to complex orchestrated sequences.",
    content: `
<h2>Animation as Communication</h2>
<p>The best animations are invisible. They guide attention, communicate state changes, and make interfaces feel responsive — without users consciously noticing them. Bad animation is the opposite: distracting, slow, and nauseating. Framer Motion makes it easy to build the former.</p>

<h2>Getting Started</h2>
<pre><code>npm install framer-motion</code></pre>
<p>Wrap any HTML element with <code>motion.</code> to give it animation capabilities. The most common properties are <code>initial</code>, <code>animate</code>, and <code>exit</code>.</p>
<pre><code>import { motion } from "framer-motion";

&lt;motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  exit={{ opacity: 0, y: -20 }}
  transition={{ duration: 0.3 }}
&gt;
  Hello, world
&lt;/motion.div&gt;</code></pre>

<h2>Page Transitions</h2>
<p>Wrap page content in <code>AnimatePresence</code> to enable exit animations when components unmount. This is essential for smooth route transitions in Next.js.</p>
<pre><code>import { AnimatePresence, motion } from "framer-motion";

const pageVariants = {
  hidden:  { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0 },
  exit:    { opacity: 0, x: 20 },
};

&lt;AnimatePresence mode="wait"&gt;
  &lt;motion.main
    key={pathname}
    variants={pageVariants}
    initial="hidden"
    animate="visible"
    exit="exit"
    transition={{ duration: 0.25, ease: "easeInOut" }}
  &gt;
    {children}
  &lt;/motion.main&gt;
&lt;/AnimatePresence&gt;</code></pre>

<h2>Staggered List Animations</h2>
<p>Stagger is the technique of delaying each child animation slightly, creating a cascade effect that draws the eye naturally through a list.</p>
<pre><code>const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden:  { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

&lt;motion.ul variants={containerVariants} initial="hidden" animate="visible"&gt;
  {items.map((item) => (
    &lt;motion.li key={item.id} variants={itemVariants}&gt;
      {item.name}
    &lt;/motion.li&gt;
  ))}
&lt;/motion.ul&gt;</code></pre>

<h2>Respecting Reduced Motion</h2>
<p>Always respect the <code>prefers-reduced-motion</code> media query. Users who have requested reduced motion should not experience large, vestibular-triggering animations.</p>
<pre><code>import { useReducedMotion } from "framer-motion";

function FadeIn({ children }: { children: React.ReactNode }) {
  const prefersReduced = useReducedMotion();
  return (
    &lt;motion.div
      initial={{ opacity: prefersReduced ? 1 : 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: prefersReduced ? 0 : 0.4 }}
    &gt;
      {children}
    &lt;/motion.div&gt;
  );
}</code></pre>

<h2>Performance Tips</h2>
<ul>
<li>Animate only <code>transform</code> and <code>opacity</code> properties — they use the GPU and never cause layout reflows</li>
<li>Avoid animating <code>width</code>, <code>height</code>, <code>top</code>, <code>left</code> — use <code>scaleX</code> / <code>scaleY</code> / <code>x</code> / <code>y</code> instead</li>
<li>Use <code>layout</code> prop for animating layout changes — Framer Motion handles the maths</li>
<li>Keep durations short: 150–400ms for most UI animations</li>
</ul>
<p>Animation done well is a competitive advantage. It makes your product feel polished, considered, and alive. Start subtle, measure impact, and only add complexity where it genuinely improves the experience.</p>
    `,
  },
  "react-server-components-explained": {
    title: "React Server Components Explained for Frontend Developers",
    excerpt:
      "A clear, practical breakdown of React Server Components — what they are, when to use them, and how they change the way you think about data fetching.",
    coverImageUrl: "https://images.unsplash.com/photo-1633356122102-3fe601e05bd2?w=1200&q=80",
    category: { name: "React" },
    tags: ["React", "Server Components", "Next.js"],
    readTimeMinutes: 9,
    publishedAt: "2024-07-30",
    seoDescription: "A practical explanation of React Server Components for frontend developers — what they are, how they work, and when to use them.",
    content: `
<h2>The Mental Model Shift</h2>
<p>React Server Components (RSC) are one of the most significant architectural changes in React's history. They require a shift in how you think about components — not just as UI primitives, but as a spectrum from fully server-rendered to fully interactive client-side.</p>
<p>The key distinction: Server Components run <em>only</em> on the server. They never ship JavaScript to the browser. They can be async, access databases directly, and read from the filesystem — none of which are possible in traditional React components.</p>

<h2>Server vs Client Components</h2>
<p>In the Next.js App Router, <strong>all components are Server Components by default</strong>. You opt into client-side behaviour by adding <code>"use client"</code> at the top of a file.</p>
<pre><code>// ServerComponent.tsx — no directive needed
// Can be async, access DB, read env vars
export async function ServerComponent() {
  const data = await db.query("SELECT * FROM posts");
  return &lt;PostList posts={data} /&gt;;
}

// ClientComponent.tsx
"use client";
// Can use useState, useEffect, event handlers, browser APIs
import { useState } from "react";
export function ClientComponent() {
  const [count, setCount] = useState(0);
  return &lt;button onClick={() => setCount(c => c + 1)}&gt;{count}&lt;/button&gt;;
}</code></pre>

<h2>What Server Components Cannot Do</h2>
<ul>
<li>Use React hooks (<code>useState</code>, <code>useEffect</code>, <code>useContext</code>)</li>
<li>Attach event listeners (<code>onClick</code>, <code>onChange</code>)</li>
<li>Use browser-only APIs (<code>window</code>, <code>localStorage</code>)</li>
<li>Use Context providers (though they can consume context from a parent client boundary)</li>
</ul>

<h2>Data Fetching Patterns</h2>
<p>The biggest immediate win from Server Components is collocated data fetching. Instead of fetching in <code>useEffect</code> or a separate API route, fetch directly in the component that needs the data.</p>
<pre><code>// Before RSC — fetching in useEffect
export function PostPage({ id }: { id: string }) {
  const [post, setPost] = useState(null);
  useEffect(() => {
    fetch(\`/api/posts/\${id}\`).then(r => r.json()).then(setPost);
  }, [id]);
  if (!post) return &lt;Spinner /&gt;;
  return &lt;Article post={post} /&gt;;
}

// With RSC — no useEffect, no loading state, no API route needed
export async function PostPage({ id }: { id: string }) {
  const post = await prisma.post.findUnique({ where: { id } });
  if (!post) notFound();
  return &lt;Article post={post} /&gt;;
}</code></pre>

<h2>Composing Server and Client Components</h2>
<p>You can pass Server Components as children to Client Components. The server renders the children and passes them as already-rendered React elements — the client component does not re-render them.</p>
<pre><code>// layout.tsx (Server Component)
import { Sidebar } from "./Sidebar"; // Client Component
import { Feed }    from "./Feed";    // Server Component

export default function Layout() {
  return (
    &lt;Sidebar&gt;
      &lt;Feed /&gt; {/* Server component passed as child */}
    &lt;/Sidebar&gt;
  );
}</code></pre>

<h2>Key Takeaways</h2>
<ul>
<li>Server Components are the default in the Next.js App Router — add <code>"use client"</code> only where needed</li>
<li>Fetch data directly in the component that needs it — no <code>useEffect</code>, no waterfall</li>
<li>Server Components produce zero client-side JavaScript — ideal for static or data-heavy UI</li>
<li>Pass Server Components as children to Client Components to avoid losing server rendering benefits</li>
</ul>
<p>Server Components are not a replacement for Client Components — they are a complement. Understanding where the boundary should sit is the key skill to develop.</p>
    `,
  },
  "css-grid-modern-layouts": {
    title: "Modern Layouts with CSS Grid: A Practical Guide",
    excerpt:
      "Move beyond basic grid usage. This guide covers named areas, subgrid, auto-placement tricks, and responsive layouts without a single media query.",
    coverImageUrl: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=1200&q=80",
    category: { name: "Design" },
    tags: ["CSS", "Grid", "Layout", "Responsive"],
    readTimeMinutes: 6,
    publishedAt: "2024-07-12",
    seoDescription: "A practical guide to modern CSS Grid — named areas, subgrid, intrinsic sizing, and responsive layouts without media queries.",
    content: `
<h2>CSS Grid in 2024</h2>
<p>CSS Grid has been widely supported for years, but most developers only use a fraction of its capabilities. Named grid areas, subgrid, and intrinsic sizing patterns can replace entire categories of JavaScript layout logic and make your CSS dramatically more readable.</p>

<h2>Named Grid Areas</h2>
<p>Named areas let you define the structure of a layout visually in CSS, making the intent self-documenting.</p>
<pre><code>.page {
  display: grid;
  grid-template-columns: 240px 1fr;
  grid-template-rows: auto 1fr auto;
  grid-template-areas:
    "sidebar header"
    "sidebar main"
    "sidebar footer";
  min-height: 100vh;
}

.sidebar { grid-area: sidebar; }
.header  { grid-area: header;  }
.main    { grid-area: main;    }
.footer  { grid-area: footer;  }</code></pre>

<h2>Responsive Without Media Queries</h2>
<p>The <code>auto-fill</code> and <code>minmax</code> combination creates a responsive grid that reflows automatically as the container changes width — no breakpoints required.</p>
<pre><code>.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1.5rem;
}</code></pre>
<p>Cards will wrap naturally from 1 column on small screens to as many columns as fit on wide screens.</p>

<h2>Subgrid — the Game Changer</h2>
<p>Subgrid allows nested elements to participate in the parent grid's track sizing. This solves the long-standing problem of aligning content inside cards across rows.</p>
<pre><code>.card-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
}

.card {
  display: grid;
  grid-row: span 4;
  grid-template-rows: subgrid; /* inherit parent row tracks */
}

/* Now .card-image, .card-title, .card-excerpt, .card-footer
   all align perfectly across all cards */</code></pre>

<h2>The RAM Pattern</h2>
<p>Repeat, Auto, Minmax — a shorthand mnemonic for the most versatile responsive grid pattern. Combine it with <code>auto-fit</code> to collapse empty tracks.</p>
<pre><code>/* auto-fill: keeps empty tracks */
grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));

/* auto-fit: collapses empty tracks, stretching remaining items */
grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));</code></pre>

<h2>Dense Auto-Placement</h2>
<p>Add <code>grid-auto-flow: dense</code> to fill in gaps when some items span multiple columns or rows. Ideal for masonry-style layouts and image galleries.</p>
<pre><code>.gallery {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  grid-auto-flow: dense;
  gap: 1rem;
}

.gallery .featured {
  grid-column: span 2;
  grid-row: span 2;
}</code></pre>

<h2>Key Takeaways</h2>
<ul>
<li>Named grid areas make complex layouts readable and maintainable</li>
<li><code>auto-fill</code> + <code>minmax</code> creates responsive grids without media queries</li>
<li>Subgrid solves cross-card alignment — use it for card grids</li>
<li><code>auto-fit</code> vs <code>auto-fill</code>: auto-fit collapses empty tracks, auto-fill preserves them</li>
<li><code>dense</code> packing fills gaps in irregular grids</li>
</ul>
<p>CSS Grid is mature, powerful, and has better browser support than most JavaScript UI libraries. If you are reaching for a layout library, ask yourself if Grid could handle it first.</p>
    `,
  },
  "api-security-nextjs": {
    title: "Securing Your Next.js API Routes: A Complete Checklist",
    excerpt:
      "Rate limiting, authentication, input validation, CORS, and more — everything you need to ship API routes that are secure by default.",
    coverImageUrl: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=1200&q=80",
    category: { name: "Full Stack" },
    tags: ["Next.js", "Security", "API", "Full Stack"],
    readTimeMinutes: 11,
    publishedAt: "2024-06-25",
    seoDescription: "A complete security checklist for Next.js API routes — authentication, rate limiting, input validation, CORS, and more.",
    content: `
<h2>Security is Not Optional</h2>
<p>Next.js API routes are public by default. Any endpoint you create is accessible to the entire internet the moment you deploy. This guide covers the essential security controls every production API route needs — in the order you should implement them.</p>

<h2>1. Authentication — Verify Identity First</h2>
<p>Every protected route should verify the caller's identity before doing anything else. Use httpOnly cookies with JWT tokens — they are not accessible from JavaScript, which eliminates XSS-based token theft.</p>
<pre><code>import { jwtVerify } from "jose";
import { cookies } from "next/headers";

export async function requireAuth() {
  const cookieStore = await cookies();
  const token = cookieStore.get("session")?.value;
  if (!token) throw new Error("Unauthorised");

  const secret = new TextEncoder().encode(process.env.JWT_SECRET);
  const { payload } = await jwtVerify(token, secret);
  return payload;
}

// In your route handler:
export async function GET() {
  try {
    const user = await requireAuth();
    // proceed with authenticated request
  } catch {
    return Response.json({ error: "Unauthorised" }, { status: 401 });
  }
}</code></pre>

<h2>2. Input Validation — Trust Nothing</h2>
<p>Never trust data from the client. Validate every request body, query parameter, and URL segment with a schema library like Zod before touching your database.</p>
<pre><code>const schema = z.object({
  email:   z.string().email().max(254),
  message: z.string().min(10).max(5000),
});

const parsed = schema.safeParse(await req.json());
if (!parsed.success) {
  return Response.json(
    { error: parsed.error.issues[0].message },
    { status: 400 }
  );
}</code></pre>

<h2>3. Rate Limiting — Prevent Abuse</h2>
<p>Without rate limiting, your API is vulnerable to brute-force attacks, credential stuffing, and abuse. Implement per-IP limits on sensitive endpoints like login and contact forms.</p>
<pre><code>const attempts = new Map&lt;string, { count: number; resetAt: number }&gt;();

function rateLimit(ip: string, limit = 5, windowMs = 60_000): boolean {
  const now  = Date.now();
  const data = attempts.get(ip);

  if (!data || now > data.resetAt) {
    attempts.set(ip, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (data.count >= limit) return false;
  data.count++;
  return true;
}</code></pre>

<h2>4. Security Headers</h2>
<p>Set security headers in <code>next.config.ts</code> to protect against clickjacking, MIME sniffing, and XSS. At minimum:</p>
<ul>
<li><code>X-Frame-Options: DENY</code> — prevents clickjacking</li>
<li><code>X-Content-Type-Options: nosniff</code> — prevents MIME sniffing</li>
<li><code>Referrer-Policy: strict-origin-when-cross-origin</code></li>
<li><code>Content-Security-Policy</code> — controls which resources can load</li>
</ul>

<h2>5. SQL Injection — Use Parameterised Queries</h2>
<p>If you are using Prisma or another ORM, you are protected from SQL injection by default — all queries are parameterised. Never interpolate user input into raw SQL strings.</p>
<pre><code>// ❌ Never do this
await prisma.$queryRaw\`SELECT * FROM users WHERE email = '\${email}'\`;

// ✅ Safe — Prisma parameterises automatically
await prisma.user.findUnique({ where: { email } });</code></pre>

<h2>6. CORS Configuration</h2>
<p>Next.js API routes do not set CORS headers by default, meaning only same-origin requests are allowed. If you need cross-origin access, be explicit about which origins are allowed — never use a wildcard (<code>*</code>) for authenticated routes.</p>

<h2>Security Checklist</h2>
<ul>
<li>✅ Authentication verified on every protected route</li>
<li>✅ All inputs validated with Zod before use</li>
<li>✅ Rate limiting on login, registration, and contact endpoints</li>
<li>✅ Security headers set in next.config.ts</li>
<li>✅ ORM used for all database queries — no raw SQL interpolation</li>
<li>✅ Sensitive config in environment variables, not source code</li>
<li>✅ HTTPS enforced in production</li>
<li>✅ Error messages do not expose internal details to the client</li>
</ul>
<p>Security is not a feature you add at the end — it is a discipline you apply throughout. Most breaches exploit basic, well-known issues. Following this checklist eliminates the vast majority of them.</p>
    `,
  },
  "state-management-2024": {
    title: "Choosing the Right State Management in 2024",
    excerpt:
      "Zustand, Jotai, Redux Toolkit, or just React context? A pragmatic comparison to help you pick the right tool for your project's actual needs.",
    coverImageUrl: "https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?w=1200&q=80",
    category: { name: "React" },
    tags: ["React", "State Management", "Zustand", "Redux"],
    readTimeMinutes: 8,
    publishedAt: "2024-06-08",
    seoDescription: "A pragmatic comparison of state management options in React 2024 — Zustand, Jotai, Redux Toolkit, and React Context.",
    content: `
<h2>The State Management Paradox</h2>
<p>State management is one of the most debated topics in frontend development, yet the answer is almost always simpler than the debate suggests. Most applications do not need a global state library at all. When they do, the right choice depends on a few key factors — not on trends or Twitter opinions.</p>

<h2>Start Here: Do You Even Need It?</h2>
<p>Before reaching for a library, exhaust the built-in options:</p>
<ul>
<li><strong>Local state</strong> (<code>useState</code>) — for component-level UI state</li>
<li><strong>Lifted state</strong> — pass state up to the nearest common ancestor</li>
<li><strong>Server state</strong> — TanStack Query or SWR for async server data</li>
<li><strong>URL state</strong> — use query params for filterable/shareable state</li>
</ul>
<p>If none of these fit, then reach for a global state library. But be specific about <em>what</em> you need to share globally — it is usually far less than you think.</p>

<h2>React Context — When It's Enough</h2>
<p>Context is built in, zero-dependency, and perfectly suited for low-frequency global state: theme, locale, authenticated user, feature flags. The criticism that "Context causes unnecessary re-renders" is mostly true only when misused. Split contexts by concern, and it is rarely a problem.</p>
<pre><code>const ThemeContext = createContext&lt;Theme&gt;("light");

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState&lt;Theme&gt;("light");
  return (
    &lt;ThemeContext.Provider value={{ theme, setTheme }}&gt;
      {children}
    &lt;/ThemeContext.Provider&gt;
  );
}</code></pre>

<h2>Zustand — The Sweet Spot</h2>
<p>Zustand is the library I reach for most often. It is tiny (1.1kb), has zero boilerplate, works outside React (useful for utilities and tests), and is trivially simple to learn. Stores are plain JavaScript objects with actions collocated.</p>
<pre><code>import { create } from "zustand";

type CartStore = {
  items: CartItem[];
  addItem:    (item: CartItem) => void;
  removeItem: (id: string) => void;
  clear:      () => void;
};

export const useCart = create&lt;CartStore&gt;((set) => ({
  items: [],
  addItem:    (item) => set((s) => ({ items: [...s.items, item] })),
  removeItem: (id)   => set((s) => ({ items: s.items.filter((i) => i.id !== id) })),
  clear:      ()     => set({ items: [] }),
}));</code></pre>
<p>No actions, reducers, selectors, or providers required. Use it anywhere with <code>useCart()</code>.</p>

<h2>Jotai — Atomic State</h2>
<p>Jotai uses an atomic model inspired by Recoil. Individual state atoms replace a single global store. Components subscribe only to the atoms they use, so re-renders are surgical. Best suited for complex UIs with many independent pieces of state — spreadsheet editors, canvas tools, form builders.</p>
<pre><code>import { atom, useAtom } from "jotai";

const countAtom    = atom(0);
const doubleAtom   = atom((get) => get(countAtom) * 2); // derived atom

function Counter() {
  const [count, setCount] = useAtom(countAtom);
  return &lt;button onClick={() => setCount(c => c + 1)}&gt;{count}&lt;/button&gt;;
}</code></pre>

<h2>Redux Toolkit — When Scale Demands It</h2>
<p>Redux gets a bad reputation for boilerplate, but Redux Toolkit (RTK) has eliminated most of it. RTK is the right choice when you need: time-travel debugging, a complex middleware chain, or a large team where explicit actions and reducers provide audit trails.</p>
<p>RTK Query (bundled with RTK) is also excellent for server state management with built-in caching, invalidation, and optimistic updates.</p>

<h2>Decision Framework</h2>
<ul>
<li><strong>Infrequent global state</strong> (theme, user): React Context</li>
<li><strong>Client state shared across routes</strong>: Zustand</li>
<li><strong>Many independent atoms of state</strong>: Jotai</li>
<li><strong>Server / async state</strong>: TanStack Query</li>
<li><strong>Large team, complex domain, debugging tools needed</strong>: Redux Toolkit</li>
</ul>
<p>The worst choice is always the one made for the wrong reason — picking Redux because it is "enterprise", or Zustand because it is trendy. Match the tool to the actual problem, and refactor when your needs change.</p>
    `,
  },
};

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = POSTS[slug];
  if (!post) return { title: "Article Not Found" };
  return {
    title: post.title,
    description: post.seoDescription ?? post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [{ url: post.coverImageUrl, width: 1200, height: 630, alt: post.title }],
      type: "article",
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = POSTS[slug];
  if (!post) notFound();

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-12 gradient-hero">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-text-primary transition-colors mb-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 rounded"
          >
            <FiArrowLeft className="w-4 h-4" aria-hidden="true" />
            Back to Blog
          </Link>

          <div className="flex items-center gap-3 mb-5">
            <Badge variant="brand">{post.category.name}</Badge>
            <span className="flex items-center gap-1.5 text-xs text-text-muted">
              <FiClock className="w-3 h-3" aria-hidden="true" />
              {post.readTimeMinutes} min read
            </span>
            <span className="flex items-center gap-1.5 text-xs text-text-muted">
              <FiCalendar className="w-3 h-3" aria-hidden="true" />
              {formatDate(post.publishedAt)}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary leading-tight mb-5">
            {post.title}
          </h1>
          <p className="text-lg text-text-secondary leading-relaxed mb-8">{post.excerpt}</p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-8">
            {post.tags.map((tag) => (
              <span key={tag} className="text-xs border border-surface-400/40 rounded-full px-3 py-1 text-text-muted">
                #{tag}
              </span>
            ))}
          </div>

          {/* Share */}
          <div className="flex items-center gap-3">
            <span className="text-xs text-text-muted">Share:</span>
            <a
              href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Share on Twitter"
              className="flex items-center justify-center w-8 h-8 rounded-lg border border-surface-400/30 text-text-muted hover:text-brand-400 hover:border-brand-500/40 transition-all duration-200"
            >
              <FiTwitter className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <a
              href="https://www.linkedin.com/sharing/share-offsite/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Share on LinkedIn"
              className="flex items-center justify-center w-8 h-8 rounded-lg border border-surface-400/30 text-text-muted hover:text-brand-400 hover:border-brand-500/40 transition-all duration-200"
            >
              <FiLinkedin className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Cover image */}
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 -mt-8 mb-12">
        <div className="relative aspect-video rounded-2xl overflow-hidden border border-surface-400/30">
          <Image
            src={post.coverImageUrl}
            alt={`Cover image for ${post.title}`}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 1280px) 100vw, 1280px"
          />
        </div>
      </div>

      {/* Content */}
      <article
        className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 pb-20 prose-mco"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />

      {/* Author card */}
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 mb-20">
        <div className="rounded-2xl border border-surface-400/30 bg-surface-700/30 p-6 flex items-center gap-5">
          <div className="w-14 h-14 rounded-full bg-brand-600/30 flex items-center justify-center text-brand-400 text-xl font-bold shrink-0">
            M
          </div>
          <div>
            <p className="text-sm font-semibold text-text-primary">Written by MCODev</p>
            <p className="text-sm text-text-secondary mt-1">
              Premium frontend developer specialising in React, Next.js, and modern web experiences.
            </p>
          </div>
        </div>
      </div>

      <CTASection />
    </>
  );
}
