// ─── Shared domain types ──────────────────────────────────────────────

export interface Project {
  id: number;
  slug: string;
  title: string;
  overview: string;
  description: string;
  techStack: string[];
  features: string[];
  challenges?: string | null;
  solution?: string | null;
  results?: string | null;
  liveDemoUrl?: string | null;
  repoUrl?: string | null;
  category: string;
  type: string;
  featured: boolean;
  published: boolean;
  sortOrder: number;
  thumbnailUrl?: string | null;
  images?: ProjectImage[];
  createdAt: Date | string;
  updatedAt: Date | string;
}

export interface ProjectImage {
  id: number;
  projectId: number;
  url: string;
  alt?: string | null;
  sortOrder: number;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  company?: string | null;
  content: string;
  rating: number;
  avatarUrl?: string | null;
  featured: boolean;
  published: boolean;
  sortOrder: number;
  createdAt: Date | string;
}

export interface BlogPost {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  coverImageUrl?: string | null;
  categoryId?: number | null;
  category?: BlogCategory | null;
  tags: string[];
  published: boolean;
  featured: boolean;
  readTimeMinutes: number;
  seoTitle?: string | null;
  seoDescription?: string | null;
  createdAt: Date | string;
  updatedAt: Date | string;
}

export interface BlogCategory {
  id: number;
  slug: string;
  name: string;
  description?: string | null;
}

export interface Enquiry {
  id: number;
  name: string;
  email: string;
  subject?: string | null;
  message: string;
  read: boolean;
  archived: boolean;
  createdAt: Date | string;
}

export interface SiteSetting {
  id: number;
  key: string;
  value: string;
  type: string;
  label?: string | null;
}

// ─── API response wrapper ─────────────────────────────────────────────

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// ─── Pagination ───────────────────────────────────────────────────────

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

// ─── Navigation ───────────────────────────────────────────────────────

export interface NavLink {
  label: string;
  href: string;
  children?: NavLink[];
}
