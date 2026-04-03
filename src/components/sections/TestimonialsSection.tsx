"use client";

import { useState } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import { FiStar, FiChevronLeft, FiChevronRight } from "react-icons/fi";

const TESTIMONIALS = [
  {
    id: 1,
    name: "Sarah Mitchell",
    role: "Head of Product",
    company: "TechFlow Ltd",
    content:
      "Working with MCODev was an absolute pleasure. The attention to detail, clean code, and premium finish exceeded our expectations. Our conversion rate improved by 34% after the redesign. Highly recommended.",
    rating: 5,
    avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&q=80",
  },
  {
    id: 2,
    name: "James Lawson",
    role: "Founder & CEO",
    company: "Launchpad Studio",
    content:
      "Exceptional quality, delivered on time and to budget. The Next.js application built by MCODev has a Lighthouse score of 98 and our users love the experience. We will definitely work together again.",
    rating: 5,
    avatarUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&q=80",
  },
  {
    id: 3,
    name: "Priya Sharma",
    role: "Marketing Director",
    company: "Elevate Brands",
    content:
      "The landing page MCODev built for our campaign was stunning and performed brilliantly. Fast load times, beautiful animations, and a clear conversion path — exactly what we needed.",
    rating: 5,
    avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&q=80",
  },
  {
    id: 4,
    name: "Thomas Clarke",
    role: "CTO",
    company: "Nexus Digital",
    content:
      "Technical depth, clear communication, and genuine care for the end user. MCODev delivered a complex SaaS dashboard that our team is proud of. The code quality is outstanding.",
    rating: 5,
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&q=80",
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

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c === 0 ? TESTIMONIALS.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === TESTIMONIALS.length - 1 ? 0 : c + 1));

  return (
    <section aria-label="Client testimonials" className="section-padding">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Client Feedback"
          title="What Clients Say"
          subtitle="Real words from real clients who have experienced the MCODev difference."
          className="mb-14"
        />

        {/* Desktop grid */}
        <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {TESTIMONIALS.map((t) => (
            <figure key={t.id} className="flex flex-col rounded-2xl border border-surface-400/30 bg-surface-700/30 p-5">
              <StarRating rating={t.rating} />
              <blockquote className="mt-4 flex-1 text-sm text-text-secondary leading-relaxed">
                &ldquo;{t.content}&rdquo;
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                {t.avatarUrl ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={t.avatarUrl}
                    alt={t.name}
                    className="w-10 h-10 rounded-full object-cover border border-surface-400/40"
                    loading="lazy"
                    width={40}
                    height={40}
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

        {/* Mobile carousel */}
        <div className="sm:hidden">
          <figure className="flex flex-col rounded-2xl border border-surface-400/30 bg-surface-700/30 p-6">
            <StarRating rating={TESTIMONIALS[current].rating} />
            <blockquote className="mt-4 text-sm text-text-secondary leading-relaxed">
              &ldquo;{TESTIMONIALS[current].content}&rdquo;
            </blockquote>
            <figcaption className="mt-5 flex items-center gap-3">
              {TESTIMONIALS[current].avatarUrl && (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={TESTIMONIALS[current].avatarUrl}
                  alt={TESTIMONIALS[current].name}
                  className="w-10 h-10 rounded-full object-cover border border-surface-400/40"
                  width={40}
                  height={40}
                />
              )}
              <div>
                <p className="text-sm font-semibold text-text-primary">{TESTIMONIALS[current].name}</p>
                <p className="text-xs text-text-muted">{TESTIMONIALS[current].role}, {TESTIMONIALS[current].company}</p>
              </div>
            </figcaption>
          </figure>
          <div className="flex items-center justify-center gap-4 mt-5">
            <button
              onClick={prev}
              aria-label="Previous testimonial"
              className="flex items-center justify-center w-9 h-9 rounded-full border border-surface-400/30 text-text-secondary hover:text-text-primary hover:border-brand-500/40 transition-all duration-200"
            >
              <FiChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <div className="flex gap-1.5">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className={`w-1.5 h-1.5 rounded-full transition-all duration-200 ${i === current ? "w-4 bg-brand-500" : "bg-surface-400"}`}
                />
              ))}
            </div>
            <button
              onClick={next}
              aria-label="Next testimonial"
              className="flex items-center justify-center w-9 h-9 rounded-full border border-surface-400/30 text-text-secondary hover:text-text-primary hover:border-brand-500/40 transition-all duration-200"
            >
              <FiChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
