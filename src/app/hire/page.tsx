"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import toast from "react-hot-toast";
import { hireSchema, type HireInput } from "@/lib/validation";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import {
  FiCheck,
  FiArrowRight,
  FiCode,
  FiLayout,
  FiRefreshCw,
  FiZap,
  FiShield,
  FiUsers,
} from "react-icons/fi";

const PROJECT_TYPES = [
  "New Website / Web App",
  "E-Commerce Store",
  "SaaS Dashboard",
  "Landing Page / Marketing Site",
  "Website Redesign",
  "Performance Optimisation",
  "Ongoing Maintenance & Support",
  "Other",
];

const BUDGETS = [
  "Under £1,000",
  "£1,000 – £3,000",
  "£3,000 – £7,500",
  "£7,500 – £15,000",
  "£15,000 – £30,000",
  "£30,000+",
  "Not sure yet",
];

const TIMELINES = [
  "ASAP (1–2 weeks)",
  "1 month",
  "2–3 months",
  "3–6 months",
  "6+ months",
  "Flexible",
];

const ENGAGEMENT_TYPES = [
  {
    icon: FiCode,
    title: "Project-Based",
    description:
      "A fixed scope, fixed price engagement. Ideal for new builds, redesigns, and clearly scoped features. You get a detailed proposal upfront with no surprises.",
    best: "New projects, redesigns",
  },
  {
    icon: FiRefreshCw,
    title: "Retainer",
    description:
      "A set number of hours per month at a preferred rate. Perfect for businesses that need ongoing development, updates, and a dedicated developer on call.",
    best: "Ongoing support, product teams",
  },
  {
    icon: FiZap,
    title: "Consultation",
    description:
      "A focused session to review your codebase, architecture, or performance. You leave with a clear action plan and expert recommendations.",
    best: "Audits, technical strategy",
  },
];

const PROCESS_STEPS = [
  {
    number: "01",
    title: "Discovery Call",
    description:
      "We start with a 30-minute call to understand your project, goals, timeline, and budget. No obligation, no sales pitch.",
  },
  {
    number: "02",
    title: "Proposal & Scope",
    description:
      "I'll send a detailed written proposal within 48 hours: scope, deliverables, timeline, and fixed price. Everything in writing before any work begins.",
  },
  {
    number: "03",
    title: "Design & Build",
    description:
      "Development begins with regular check-ins and a staging environment so you can review progress throughout. No black-box delivery.",
  },
  {
    number: "04",
    title: "Launch & Handover",
    description:
      "A smooth launch with full documentation, source code ownership, and a 30-day support window to handle any post-launch questions.",
  },
];

const GUARANTEES = [
  { icon: FiShield, text: "Fixed-price quotes — no hidden costs" },
  { icon: FiCheck,  text: "Source code ownership — it is yours" },
  { icon: FiUsers,  text: "You work directly with me, not a junior" },
  { icon: FiLayout, text: "30-day post-launch support included" },
];

const FAQS = [
  {
    q: "How quickly can you start?",
    a: "Typically within 1–2 weeks of signing off the proposal, depending on my current schedule. Get in touch early to reserve your spot.",
  },
  {
    q: "Do you work with clients outside the UK?",
    a: "Yes — I work with clients across Europe, the US, and internationally. All communication is async-friendly.",
  },
  {
    q: "What if my requirements change mid-project?",
    a: "Change requests are handled transparently. Minor changes are absorbed where possible; larger scope changes are scoped and quoted separately.",
  },
  {
    q: "Do you offer payment plans?",
    a: "Projects are typically split 50% upfront and 50% on completion. For larger engagements, milestone-based payment schedules can be arranged.",
  },
  {
    q: "Will I own the code?",
    a: "Absolutely. Full source code ownership is transferred on final payment. No licensing fees, no lock-in.",
  },
];

export default function HirePage() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<HireInput>({
    resolver: zodResolver(hireSchema),
  });

  const onSubmit = async (data: HireInput) => {
    try {
      const res = await fetch("/api/hire", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Something went wrong");
      setSubmitted(true);
      reset();
      toast.success("Enquiry sent! I'll be in touch within one business day.");
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to send. Please try again."
      );
    }
  };

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section className="relative pt-32 pb-20 overflow-hidden gradient-hero">
        <div aria-hidden="true" className="absolute -top-20 right-1/4 w-96 h-96 bg-brand-600/15 rounded-full blur-[120px]" />
        <div aria-hidden="true" className="absolute top-40 left-10 w-64 h-64 bg-accent-500/10 rounded-full blur-[80px]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            {/* Availability badge */}
            <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full border border-emerald-500/30 bg-emerald-500/10">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span className="text-xs font-semibold text-emerald-400">
                Available for new projects
              </span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-text-primary leading-tight mb-6">
              Let&apos;s Build
              <span className="gradient-brand-text"> Something</span>
              <br />Great Together
            </h1>
            <p className="text-xl text-text-secondary leading-relaxed mb-10 max-w-2xl">
              I partner with businesses and founders to design and build premium
              web experiences — fast, accessible, and built to last. Tell me
              about your project and I&apos;ll get back to you within one business day.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#hire-form">
                <Button size="lg">
                  Start Your Project
                  <FiArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
                </Button>
              </a>
              <Link href="/portfolio">
                <Button variant="secondary" size="lg">View My Work</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Guarantees ───────────────────────────────────────────── */}
      <section aria-label="Guarantees" className="border-y border-surface-600/40 bg-surface-800/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
          <ul className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {GUARANTEES.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3">
                <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-brand-600/20 text-brand-400 shrink-0">
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </span>
                <span className="text-sm text-text-secondary">{text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Engagement Types ─────────────────────────────────────── */}
      <section aria-label="Engagement types" className="section-padding">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="inline-block mb-3 text-xs font-semibold uppercase tracking-widest text-brand-400">
              How We Work Together
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-text-primary">
              Choose Your Engagement
            </h2>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {ENGAGEMENT_TYPES.map(({ icon: Icon, title, description, best }) => (
              <div
                key={title}
                className="group relative rounded-2xl border border-surface-400/30 bg-surface-700/30 p-8 hover:border-brand-500/40 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-brand-600/20 text-brand-400 mb-5">
                  <Icon className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-text-primary mb-3">{title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed mb-5">{description}</p>
                <div className="inline-flex items-center gap-1.5 text-xs text-brand-400 border border-brand-500/30 rounded-full px-3 py-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-400" aria-hidden="true" />
                  Best for: {best}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Process ──────────────────────────────────────────────── */}
      <section aria-label="Working process" className="section-padding bg-surface-800/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="inline-block mb-3 text-xs font-semibold uppercase tracking-widest text-brand-400">
              The Process
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-text-primary">
              From Enquiry to Launch
            </h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((step) => (
              <div key={step.number} className="relative">
                <div className="mb-4">
                  <span className="text-5xl font-bold gradient-brand-text opacity-60">
                    {step.number}
                  </span>
                </div>
                <h3 className="text-base font-bold text-text-primary mb-2">{step.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Hire Form + FAQ ──────────────────────────────────────── */}
      <section id="hire-form" aria-label="Hire enquiry form" className="section-padding">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">

            {/* Form */}
            <div className="lg:col-span-3">
              <div className="mb-8">
                <span className="inline-block mb-3 text-xs font-semibold uppercase tracking-widest text-brand-400">
                  Get Started
                </span>
                <h2 className="text-3xl font-bold text-text-primary mb-3">
                  Tell Me About Your Project
                </h2>
                <p className="text-text-secondary">
                  Fill in the form below and I&apos;ll come back to you with a detailed
                  response within one business day.
                </p>
              </div>

              {submitted ? (
                <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-10 text-center">
                  <div className="mx-auto mb-5 flex items-center justify-center w-14 h-14 rounded-full bg-emerald-500/20 border border-emerald-500/30">
                    <FiCheck className="w-6 h-6 text-emerald-400" aria-hidden="true" />
                  </div>
                  <h3 className="text-xl font-bold text-text-primary mb-3">Enquiry Received!</h3>
                  <p className="text-text-secondary mb-6">
                    Thank you for reaching out. I&apos;ll review your project details
                    and respond within one business day.
                  </p>
                  <Button variant="outline" onClick={() => setSubmitted(false)}>
                    Submit Another Enquiry
                  </Button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit(onSubmit)}
                  noValidate
                  aria-label="Hire enquiry form"
                  className="space-y-5"
                >
                  <div className="grid sm:grid-cols-2 gap-5">
                    <Input
                      {...register("name")}
                      label="Full Name"
                      placeholder="Jane Smith"
                      required
                      error={errors.name?.message}
                      autoComplete="name"
                    />
                    <Input
                      {...register("email")}
                      type="email"
                      label="Email Address"
                      placeholder="jane@company.com"
                      required
                      error={errors.email?.message}
                      autoComplete="email"
                    />
                  </div>

                  <Input
                    {...register("company")}
                    label="Company / Organisation"
                    placeholder="Acme Ltd (optional)"
                    error={errors.company?.message}
                    autoComplete="organization"
                  />

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="projectType" className="text-sm font-medium text-text-primary">
                      Project Type <span className="text-red-400" aria-hidden="true">*</span>
                    </label>
                    <select
                      id="projectType"
                      {...register("projectType")}
                      className="w-full rounded-xl border border-surface-400/50 bg-surface-700/60 px-4 py-2.5 text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500 transition-all duration-200"
                    >
                      <option value="">Select a project type</option>
                      {PROJECT_TYPES.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                    {errors.projectType && (
                      <p className="text-xs text-red-400 mt-0.5">{errors.projectType.message}</p>
                    )}
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="budget" className="text-sm font-medium text-text-primary">
                        Budget Range <span className="text-red-400" aria-hidden="true">*</span>
                      </label>
                      <select
                        id="budget"
                        {...register("budget")}
                        className="w-full rounded-xl border border-surface-400/50 bg-surface-700/60 px-4 py-2.5 text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500 transition-all duration-200"
                      >
                        <option value="">Select a budget</option>
                        {BUDGETS.map((b) => (
                          <option key={b} value={b}>{b}</option>
                        ))}
                      </select>
                      {errors.budget && (
                        <p className="text-xs text-red-400 mt-0.5">{errors.budget.message}</p>
                      )}
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="timeline" className="text-sm font-medium text-text-primary">
                        Timeline <span className="text-red-400" aria-hidden="true">*</span>
                      </label>
                      <select
                        id="timeline"
                        {...register("timeline")}
                        className="w-full rounded-xl border border-surface-400/50 bg-surface-700/60 px-4 py-2.5 text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500 transition-all duration-200"
                      >
                        <option value="">Select a timeline</option>
                        {TIMELINES.map((t) => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                      {errors.timeline && (
                        <p className="text-xs text-red-400 mt-0.5">{errors.timeline.message}</p>
                      )}
                    </div>
                  </div>

                  <Textarea
                    {...register("description")}
                    label="Project Description"
                    placeholder="Tell me about your project — what you're building, who it's for, any designs or references you have, and what success looks like…"
                    required
                    error={errors.description?.message}
                    rows={6}
                  />

                  <Button
                    type="submit"
                    size="lg"
                    loading={isSubmitting}
                    className="w-full sm:w-auto justify-center"
                  >
                    {isSubmitting ? "Sending…" : "Send Enquiry"}
                    {!isSubmitting && <FiArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />}
                  </Button>

                  <p className="text-xs text-text-muted">
                    Your information is kept strictly confidential and will never be
                    shared with third parties.
                  </p>
                </form>
              )}
            </div>

            {/* Sidebar — FAQ */}
            <aside className="lg:col-span-2">
              <div className="sticky top-28 space-y-6">
                {/* Response time */}
                <div className="rounded-2xl border border-brand-500/20 bg-brand-600/5 p-6">
                  <p className="text-sm font-semibold text-brand-300 mb-1">
                    Typical response time
                  </p>
                  <p className="text-3xl font-bold text-text-primary mb-1">&lt; 24 hrs</p>
                  <p className="text-sm text-text-secondary">on business days</p>
                </div>

                {/* FAQ */}
                <div className="rounded-2xl border border-surface-400/30 bg-surface-700/30 p-6">
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-brand-400 mb-5">
                    Common Questions
                  </h3>
                  <div className="space-y-5">
                    {FAQS.map(({ q, a }) => (
                      <div key={q}>
                        <p className="text-sm font-semibold text-text-primary mb-1">{q}</p>
                        <p className="text-sm text-text-secondary leading-relaxed">{a}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* General contact link */}
                <p className="text-sm text-text-muted text-center">
                  Just have a general question?{" "}
                  <Link href="/contact" className="text-brand-400 hover:text-brand-300 transition-colors">
                    Use the contact page instead
                  </Link>
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
