import { z } from "zod";

// ─── Contact Enquiry ──────────────────────────────────────────────────
export const contactSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name must be under 100 characters")
    .regex(/^[\w\s'\-.,]+$/i, "Name contains invalid characters"),
  email: z
    .string()
    .email("Please enter a valid email address")
    .max(254, "Email address is too long"),
  subject: z
    .string()
    .max(200, "Subject must be under 200 characters")
    .optional(),
  message: z
    .string()
    .min(10, "Message must be at least 10 characters")
    .max(5000, "Message must be under 5,000 characters"),
});

export type ContactInput = z.infer<typeof contactSchema>;

// ─── Newsletter ───────────────────────────────────────────────────────
export const newsletterSchema = z.object({
  email: z
    .string()
    .email("Please enter a valid email address")
    .max(254, "Email address is too long"),
});

export type NewsletterInput = z.infer<typeof newsletterSchema>;

// ─── Hire Enquiry ─────────────────────────────────────────────────────
export const hireSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name must be under 100 characters"),
  email: z
    .string()
    .email("Please enter a valid email address")
    .max(254, "Email address is too long"),
  company: z
    .string()
    .max(100, "Company name must be under 100 characters")
    .optional(),
  projectType: z
    .string()
    .min(1, "Please select a project type"),
  budget: z
    .string()
    .min(1, "Please select a budget range"),
  timeline: z
    .string()
    .min(1, "Please select a timeline"),
  description: z
    .string()
    .min(20, "Please describe your project in at least 20 characters")
    .max(5000, "Description must be under 5,000 characters"),
});

export type HireInput = z.infer<typeof hireSchema>;

// ─── Admin Login ──────────────────────────────────────────────────────
export const adminLoginSchema = z.object({
  email:    z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export type AdminLoginInput = z.infer<typeof adminLoginSchema>;

// ─── Project ──────────────────────────────────────────────────────────
export const projectSchema = z.object({
  title:        z.string().min(2).max(200),
  slug:         z.string().min(2).max(200).regex(/^[a-z0-9-]+$/, "Slug must be lowercase with hyphens"),
  overview:     z.string().min(10).max(500),
  description:  z.string().min(10),
  techStack:    z.array(z.string()).min(1),
  features:     z.array(z.string()),
  challenges:   z.string().optional(),
  solution:     z.string().optional(),
  results:      z.string().optional(),
  liveDemoUrl:  z.string().url().optional().or(z.literal("")),
  repoUrl:      z.string().url().optional().or(z.literal("")),
  category:     z.string().min(1),
  type:         z.string().min(1),
  featured:     z.boolean().default(false),
  published:    z.boolean().default(true),
  sortOrder:    z.number().int().default(0),
  thumbnailUrl: z.string().url().optional().or(z.literal("")),
});

export type ProjectInput = z.infer<typeof projectSchema>;

// ─── Testimonial ──────────────────────────────────────────────────────
export const testimonialSchema = z.object({
  name:      z.string().min(2).max(100),
  role:      z.string().min(2).max(100),
  company:   z.string().max(100).optional(),
  content:   z.string().min(10).max(2000),
  rating:    z.number().int().min(1).max(5).default(5),
  avatarUrl: z.string().url().optional().or(z.literal("")),
  featured:  z.boolean().default(false),
  published: z.boolean().default(true),
  sortOrder: z.number().int().default(0),
});

export type TestimonialInput = z.infer<typeof testimonialSchema>;

// ─── Blog Post ────────────────────────────────────────────────────────
export const blogPostSchema = z.object({
  title:          z.string().min(5).max(300),
  slug:           z.string().min(2).max(300).regex(/^[a-z0-9-]+$/),
  excerpt:        z.string().min(10).max(500),
  content:        z.string().min(50),
  coverImageUrl:  z.string().url().optional().or(z.literal("")),
  categoryId:     z.number().int().positive().optional().nullable(),
  tags:           z.array(z.string()).default([]),
  status:         z.enum(["draft", "active", "disabled"]).default("draft"),
  featured:       z.boolean().default(false),
  seoTitle:       z.string().max(70).optional(),
  seoDescription: z.string().max(160).optional(),
});

export type BlogPostInput = z.infer<typeof blogPostSchema>;
