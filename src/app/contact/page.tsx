"use client";

import { useState } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { contactSchema, type ContactInput } from "@/lib/validation";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import { FiMail, FiLinkedin, FiGithub, FiTwitter, FiCheck } from "react-icons/fi";

const SUBJECTS = [
  "General Question",
  "Website Redesign",
  "Performance Optimisation",
  "Maintenance & Support",
  "Partnership",
  "Other",
];

const CONTACT_DETAILS = [
  {
    icon: FiMail,
    label: "Email",
    value: "hello@mcodev.co.uk",
    href: "mailto:hello@mcodev.co.uk",
  },
  {
    icon: FiLinkedin,
    label: "LinkedIn",
    value: "/in/mcodev",
    href: "https://linkedin.com",
  },
  {
    icon: FiGithub,
    label: "GitHub",
    value: "github.com/mcodev",
    href: "https://github.com",
  },
  {
    icon: FiTwitter,
    label: "Twitter",
    value: "@mcodev",
    href: "https://twitter.com",
  },
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactInput) => {
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Something went wrong");
      setSubmitted(true);
      reset();
      toast.success("Your message has been sent!");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to send message. Please try again.");
    }
  };

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-16 overflow-hidden gradient-hero">
        <div aria-hidden="true" className="absolute -top-20 left-1/4 w-96 h-96 bg-brand-600/15 rounded-full blur-[100px]" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block mb-4 text-xs font-semibold uppercase tracking-widest text-brand-400">
              Contact
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold text-text-primary leading-tight mb-5">
              Let&apos;s Work Together
            </h1>
            <p className="text-lg text-text-secondary leading-relaxed mb-4">
              Have a question, feedback, or just want to say hello? Fill in the
              form below and I&apos;ll get back to you within one business day.
            </p>
            <p className="text-sm text-text-muted">
              Looking to hire me for a project?{" "}
              <Link href="/hire" className="text-brand-400 hover:text-brand-300 transition-colors font-medium">
                Use the Hire Me page instead →
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
            {/* Form */}
            <div className="lg:col-span-3">
              {submitted ? (
                <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-10 text-center">
                  <div className="mx-auto mb-5 flex items-center justify-center w-14 h-14 rounded-full bg-emerald-500/20 border border-emerald-500/30">
                    <FiCheck className="w-6 h-6 text-emerald-400" aria-hidden="true" />
                  </div>
                  <h2 className="text-xl font-bold text-text-primary mb-3">Message Sent!</h2>
                  <p className="text-text-secondary mb-6">
                    Thank you for getting in touch. I&apos;ll review your message and respond
                    within one business day.
                  </p>
                  <Button variant="outline" onClick={() => setSubmitted(false)}>
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <form
                  id="contact-form"
                  onSubmit={handleSubmit(onSubmit)}
                  noValidate
                  aria-label="Contact form"
                  className="space-y-6"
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
                      placeholder="jane@example.com"
                      required
                      error={errors.email?.message}
                      autoComplete="email"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="subject" className="text-sm font-medium text-text-primary">
                      Subject
                    </label>
                    <select
                      id="subject"
                      {...register("subject")}
                      className="w-full rounded-xl border border-surface-400/50 bg-surface-700/60 px-4 py-2.5 text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500 transition-all duration-200"
                    >
                      <option value="">Select a subject (optional)</option>
                      {SUBJECTS.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>

                  <Textarea
                    {...register("message")}
                    label="Message"
                    placeholder="Tell me about your project, timeline, and budget…"
                    required
                    error={errors.message?.message}
                    rows={6}
                  />

                  <Button
                    type="submit"
                    size="lg"
                    loading={isSubmitting}
                    className="w-full sm:w-auto justify-center"
                  >
                    {isSubmitting ? "Sending…" : "Send Message"}
                  </Button>

                  <p className="text-xs text-text-muted">
                    Your information is kept strictly confidential. I will never share your
                    details with third parties.
                  </p>
                </form>
              )}
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-2">
              <div className="sticky top-28 space-y-6">
                {/* Availability */}
                <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                    </span>
                    <span className="text-sm font-semibold text-emerald-400">Currently Available</span>
                  </div>
                  <p className="text-sm text-text-secondary">
                    Taking on new projects. Typical response time is within 24 hours on business days.
                  </p>
                </div>

                {/* Contact details */}
                <div className="rounded-2xl border border-surface-400/30 bg-surface-700/30 p-6">
                  <h2 className="text-sm font-semibold uppercase tracking-wider text-brand-400 mb-5">
                    Other Ways to Reach Me
                  </h2>
                  <ul className="space-y-4">
                    {CONTACT_DETAILS.map(({ icon: Icon, label, value, href }) => (
                      <li key={label}>
                        <a
                          href={href}
                          target={href.startsWith("http") ? "_blank" : undefined}
                          rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                          className="flex items-center gap-3 text-sm text-text-secondary hover:text-brand-400 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 rounded"
                        >
                          <Icon className="w-4 h-4 text-brand-400 shrink-0" aria-hidden="true" />
                          <span className="sr-only">{label}:</span>
                          {value}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* FAQ */}
                <div className="rounded-2xl border border-surface-400/30 bg-surface-700/30 p-6">
                  <h2 className="text-sm font-semibold uppercase tracking-wider text-brand-400 mb-5">
                    Quick FAQ
                  </h2>
                  <div className="space-y-4">
                    {[
                      {
                        q: "How quickly do you respond?",
                        a: "Within 24 hours on business days.",
                      },
                      {
                        q: "Do you work with clients outside the UK?",
                        a: "Yes — I work with clients across Europe and internationally.",
                      },
                      {
                        q: "What information do you need to quote?",
                        a: "A brief overview, timeline, and any designs or references are a great start.",
                      },
                    ].map(({ q, a }) => (
                      <div key={q}>
                        <p className="text-sm font-medium text-text-primary mb-1">{q}</p>
                        <p className="text-sm text-text-secondary">{a}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
