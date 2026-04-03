import type { Metadata } from "next";
import SectionHeading from "@/components/ui/SectionHeading";
import CTASection from "@/components/sections/CTASection";
import { FiStar } from "react-icons/fi";

export const metadata: Metadata = {
  title: "Testimonials",
  description:
    "Read what clients say about working with MCODev — real feedback from real projects.",
};

const TESTIMONIALS = [
  {
    id: 1,
    name: "Sarah Mitchell",
    role: "Head of Product",
    company: "TechFlow Ltd",
    content:
      "Working with MCODev was an absolute pleasure. The attention to detail, clean code, and premium finish exceeded our expectations. Our conversion rate improved by 34% after the redesign. I would not hesitate to recommend MCODev to any business looking for top-tier frontend development.",
    rating: 5,
    avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&q=80",
    project: "E-Commerce Redesign",
  },
  {
    id: 2,
    name: "James Lawson",
    role: "Founder & CEO",
    company: "Launchpad Studio",
    content:
      "Exceptional quality, delivered on time and to budget. The Next.js application built by MCODev has a Lighthouse score of 98 and our users love the experience. The communication was excellent throughout — always responsive and transparent about progress.",
    rating: 5,
    avatarUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&q=80",
    project: "SaaS Platform",
  },
  {
    id: 3,
    name: "Priya Sharma",
    role: "Marketing Director",
    company: "Elevate Brands",
    content:
      "The landing page MCODev built for our campaign was stunning and performed brilliantly. Fast load times, beautiful animations, and a clear conversion path — exactly what we needed. The project was delivered ahead of schedule.",
    rating: 5,
    avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&q=80",
    project: "Campaign Landing Page",
  },
  {
    id: 4,
    name: "Thomas Clarke",
    role: "CTO",
    company: "Nexus Digital",
    content:
      "Technical depth, clear communication, and genuine care for the end user. MCODev delivered a complex SaaS dashboard that our team is proud of. The codebase is clean, well-documented, and easy to extend. Exactly what we were looking for in a development partner.",
    rating: 5,
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&q=80",
    project: "Analytics Dashboard",
  },
  {
    id: 5,
    name: "Emma Rodriguez",
    role: "E-Commerce Manager",
    company: "StyleCraft UK",
    content:
      "MCODev transformed our clunky online store into a fast, beautiful experience that our customers love. The mobile experience in particular is outstanding. Page speed scores went from the 40s to 94 — remarkable work.",
    rating: 5,
    avatarUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=80&q=80",
    project: "Fashion E-Commerce",
  },
  {
    id: 6,
    name: "David Park",
    role: "Product Owner",
    company: "HealthTrack",
    content:
      "We needed a developer who understood both design and engineering. MCODev hit the brief perfectly — the UI is polished and the code is rock-solid. The accessibility work alone was worth the investment.",
    rating: 5,
    avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&q=80",
    project: "Healthcare Web App",
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <FiStar
          key={i}
          aria-hidden="true"
          className={`w-4 h-4 ${i < rating ? "text-amber-400 fill-amber-400" : "text-surface-400"}`}
        />
      ))}
    </div>
  );
}

export default function TestimonialsPage() {
  const avgRating = (TESTIMONIALS.reduce((s, t) => s + t.rating, 0) / TESTIMONIALS.length).toFixed(1);

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-16 overflow-hidden gradient-hero">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block mb-4 text-xs font-semibold uppercase tracking-widest text-brand-400">
              Client Feedback
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold text-text-primary leading-tight mb-5">
              What Clients Say
            </h1>
            <p className="text-lg text-text-secondary leading-relaxed mb-8">
              Honest feedback from real clients who have experienced the MCODev
              standard of work.
            </p>
            {/* Summary stats */}
            <div className="flex flex-wrap gap-6">
              <div>
                <p className="text-3xl font-bold gradient-brand-text">{avgRating}</p>
                <div className="mt-1"><StarRating rating={5} /></div>
                <p className="text-xs text-text-muted mt-1">Average rating</p>
              </div>
              <div>
                <p className="text-3xl font-bold gradient-brand-text">{TESTIMONIALS.length}+</p>
                <p className="text-xs text-text-muted mt-1">Client reviews</p>
              </div>
              <div>
                <p className="text-3xl font-bold gradient-brand-text">100%</p>
                <p className="text-xs text-text-muted mt-1">Satisfaction rate</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials grid */}
      <section aria-label="All testimonials" className="section-padding">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <figure
                key={t.id}
                className="flex flex-col rounded-2xl border border-surface-400/30 bg-surface-700/30 p-6"
              >
                <div className="flex items-start justify-between mb-4">
                  <StarRating rating={t.rating} />
                  {t.project && (
                    <span className="text-xs text-text-muted border border-surface-400/30 rounded-full px-2 py-0.5">
                      {t.project}
                    </span>
                  )}
                </div>
                <blockquote className="flex-1 text-sm text-text-secondary leading-relaxed mb-5">
                  &ldquo;{t.content}&rdquo;
                </blockquote>
                <figcaption className="flex items-center gap-3 border-t border-surface-600/40 pt-4">
                  {t.avatarUrl ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={t.avatarUrl}
                      alt={t.name}
                      width={40}
                      height={40}
                      className="w-10 h-10 rounded-full object-cover border border-surface-400/40"
                      loading="lazy"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-brand-600/30 flex items-center justify-center text-brand-400 font-semibold">
                      {t.name[0]}
                    </div>
                  )}
                  <div>
                    <p className="text-sm font-semibold text-text-primary">{t.name}</p>
                    <p className="text-xs text-text-muted">{t.role}, {t.company}</p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
