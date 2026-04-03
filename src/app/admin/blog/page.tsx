"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { blogPostSchema, type BlogPostInput } from "@/lib/validation";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import Modal from "@/components/ui/Modal";
import { formatDate } from "@/lib/utils";
import { FiPlus, FiEdit2, FiTrash2, FiRefreshCw, FiFileText, FiClock, FiChevronDown } from "react-icons/fi";

type PostStatus = "draft" | "active" | "disabled";

interface BlogPost {
  id: number; slug: string; title: string; excerpt: string;
  status: PostStatus; featured: boolean; readTimeMinutes: number;
  coverImageUrl?: string | null; tags: string[];
  seoTitle?: string | null; seoDescription?: string | null;
  category?: { id: number; name: string } | null; createdAt: string;
}

interface Category { id: number; name: string; }

const STATUS_META: Record<PostStatus, { label: string; variant: "success" | "warning" | "default" }> = {
  active:   { label: "Active",    variant: "success" },
  draft:    { label: "Draft",     variant: "warning" },
  disabled: { label: "Disabled",  variant: "default" },
};

const STATUSES: PostStatus[] = ["active", "draft", "disabled"];

const EMPTY: BlogPostInput = {
  title: "", slug: "", excerpt: "", content: "",
  coverImageUrl: "", categoryId: null, tags: [],
  status: "draft", featured: false,
  seoTitle: "", seoDescription: "",
};

function StatusDropdown({ post, onChange }: { post: BlogPost; onChange: (id: number, status: PostStatus) => void }) {
  const [open, setOpen] = useState(false);
  const meta = STATUS_META[post.status];

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 rounded"
        aria-label={`Change status for ${post.title}`}
        aria-haspopup="true"
        aria-expanded={open}
      >
        <Badge variant={meta.variant}>{meta.label}</Badge>
        <FiChevronDown className="w-3 h-3 text-text-muted" aria-hidden="true" />
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} aria-hidden="true" />
          <div className="absolute left-0 top-full mt-1 z-20 w-32 rounded-xl border border-surface-400/30 bg-surface-700 shadow-xl overflow-hidden">
            {STATUSES.map((s) => {
              const m = STATUS_META[s];
              return (
                <button
                  key={s}
                  onClick={() => { onChange(post.id, s); setOpen(false); }}
                  className={`w-full text-left px-3 py-2 text-xs font-medium transition-colors hover:bg-surface-600/60 ${
                    post.status === s ? "text-brand-300 bg-brand-600/10" : "text-text-secondary"
                  }`}
                >
                  {m.label}
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

export default function AdminBlogPage() {
  const [posts,      setPosts]      = useState<BlogPost[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading,    setLoading]    = useState(true);
  const [modal,      setModal]      = useState(false);
  const [editing,    setEditing]    = useState<BlogPost | null>(null);
  const [saving,     setSaving]     = useState(false);

  const { register, handleSubmit, reset, formState: { errors } } = useForm<BlogPostInput>({
    resolver: zodResolver(blogPostSchema),
    defaultValues: EMPTY,
  });

  const load = async () => {
    setLoading(true);
    try {
      const [postsRes, catsRes] = await Promise.all([
        fetch("/api/admin/blog"),
        fetch("/api/admin/blog/categories").catch(() => null),
      ]);
      const postsJson = await postsRes.json();
      if (postsRes.ok) setPosts(postsJson.data?.items ?? []);
      if (catsRes?.ok) {
        const catsJson = await catsRes.json();
        setCategories(catsJson.data?.items ?? []);
      }
    } catch { toast.error("Failed to load posts."); }
    finally   { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  const openAdd = () => { setEditing(null); reset(EMPTY); setModal(true); };

  const openEdit = (p: BlogPost) => {
    setEditing(p);
    reset({
      title:          p.title,
      slug:           p.slug,
      excerpt:        p.excerpt,
      content:        "",
      coverImageUrl:  p.coverImageUrl  ?? "",
      categoryId:     p.category?.id   ?? null,
      tags:           (p.tags ?? []).join(", ") as unknown as string[],
      status:         p.status,
      featured:       p.featured,
      seoTitle:       p.seoTitle       ?? "",
      seoDescription: p.seoDescription ?? "",
    });
    setModal(true);
  };

  const closeModal = () => { setModal(false); setEditing(null); };

  const changeStatus = async (id: number, status: PostStatus) => {
    try {
      const res = await fetch(`/api/admin/blog?id=${id}`, {
        method:  "PUT",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify({ status }),
      });
      if (res.ok) {
        setPosts((p) => p.map((x) => (x.id === id ? { ...x, status } : x)));
        toast.success(`Post set to ${STATUS_META[status].label}.`);
      } else {
        toast.error("Failed to update status.");
      }
    } catch { toast.error("Failed to update status."); }
  };

  const onSubmit = async (data: BlogPostInput) => {
    setSaving(true);
    try {
      const payload = {
        ...data,
        categoryId: data.categoryId ? Number(data.categoryId) : null,
      };

      const url    = editing ? `/api/admin/blog?id=${editing.id}` : "/api/admin/blog";
      const method = editing ? "PUT" : "POST";
      const res    = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Failed to save.");
      toast.success(editing ? "Post updated." : "Post created.");
      closeModal();
      load();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to save post.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number, title: string) => {
    if (!confirm(`Delete "${title}"?`)) return;
    try {
      const res = await fetch(`/api/admin/blog?id=${id}`, { method: "DELETE" });
      if (res.ok) {
        setPosts((p) => p.filter((x) => x.id !== id));
        toast.success("Post deleted.");
      }
    } catch { toast.error("Failed to delete."); }
  };

  // Counts per status for the summary bar
  const counts = posts.reduce(
    (acc, p) => { acc[p.status] = (acc[p.status] ?? 0) + 1; return acc; },
    {} as Record<PostStatus, number>
  );

  return (
    <div className="max-w-6xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Blog Posts</h1>
          <div className="flex items-center gap-3 mt-1">
            {STATUSES.map((s) => (
              <span key={s} className="text-xs text-text-muted">
                <span className={`font-semibold ${
                  s === "active" ? "text-emerald-400" : s === "draft" ? "text-amber-400" : "text-text-muted"
                }`}>{counts[s] ?? 0}</span> {STATUS_META[s].label}
              </span>
            ))}
          </div>
        </div>
        <div className="flex gap-3">
          <Button variant="ghost" size="sm" onClick={load} leftIcon={<FiRefreshCw className="w-4 h-4" />}>Refresh</Button>
          <Button size="sm" leftIcon={<FiPlus className="w-4 h-4" />} onClick={openAdd}>New Post</Button>
        </div>
      </div>

      <div className="rounded-2xl border border-surface-400/30 bg-surface-700/20 overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <span className="w-6 h-6 border-2 border-brand-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : posts.length === 0 ? (
          <div className="py-20 text-center">
            <FiFileText className="w-8 h-8 text-text-muted mx-auto mb-3" aria-hidden="true" />
            <p className="text-sm text-text-muted">No posts yet.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-surface-600/40">
                  <th className="text-left px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-text-muted">Title</th>
                  <th className="text-left px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-text-muted hidden md:table-cell">Category</th>
                  <th className="text-left px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-text-muted">Status</th>
                  <th className="text-left px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-text-muted hidden lg:table-cell">Created</th>
                  <th className="px-5 py-3.5" />
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-600/30">
                {posts.map((p) => (
                  <tr key={p.id} className="hover:bg-surface-600/20 transition-colors">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-text-primary">{p.title}</span>
                        {p.featured && <Badge variant="brand">Featured</Badge>}
                      </div>
                      <span className="flex items-center gap-1 text-xs text-text-muted mt-0.5">
                        <FiClock className="w-3 h-3" aria-hidden="true" />
                        {p.readTimeMinutes} min read
                      </span>
                    </td>
                    <td className="px-5 py-4 hidden md:table-cell">
                      {p.category
                        ? <Badge variant="accent">{p.category.name}</Badge>
                        : <span className="text-text-muted text-xs">—</span>}
                    </td>
                    <td className="px-5 py-4">
                      <StatusDropdown post={p} onChange={changeStatus} />
                    </td>
                    <td className="px-5 py-4 text-text-muted text-xs hidden lg:table-cell">
                      {formatDate(p.createdAt, "short")}
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <Button variant="ghost" size="sm" onClick={() => openEdit(p)} leftIcon={<FiEdit2 className="w-3.5 h-3.5" />}>Edit</Button>
                        <Button variant="danger" size="sm" onClick={() => handleDelete(p.id, p.title)} leftIcon={<FiTrash2 className="w-3.5 h-3.5" />}>Delete</Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add / Edit Modal */}
      <Modal open={modal} onClose={closeModal} title={editing ? "Edit Post" : "New Post"} size="xl">
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <Input {...register("title")} label="Title" placeholder="My Article Title" required error={errors.title?.message} />
            <Input {...register("slug")}  label="Slug"  placeholder="my-article-title"  required error={errors.slug?.message} />
          </div>

          <Textarea {...register("excerpt")} label="Excerpt" placeholder="One or two sentences describing the article…" required rows={2} error={errors.excerpt?.message} />

          <Textarea
            {...register("content")}
            label={editing ? "Content — HTML (leave blank to keep existing)" : "Content — HTML"}
            placeholder="<h2>Introduction</h2><p>…</p>"
            required={!editing}
            rows={8}
            error={errors.content?.message}
          />

          <div className="grid sm:grid-cols-2 gap-4">
            <Input {...register("coverImageUrl")} label="Cover Image URL" placeholder="https://..." error={errors.coverImageUrl?.message} />
            <div className="flex flex-col gap-1.5">
              <label htmlFor="categoryId" className="text-sm font-medium text-text-primary">Category</label>
              <select
                id="categoryId"
                {...register("categoryId", { setValueAs: (v) => v === "" ? null : Number(v) })}
                className="w-full rounded-xl border border-surface-400/50 bg-surface-700/60 px-4 py-2.5 text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500 transition-all"
              >
                <option value="">No category</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
          </div>

          <Input
            {...register("tags", {
              setValueAs: (v: unknown) =>
                typeof v === "string"
                  ? v.split(",").map((s) => s.trim()).filter(Boolean)
                  : Array.isArray(v) ? v : [],
            })}
            label="Tags (comma-separated)"
            placeholder="React, Next.js, TypeScript"
            error={errors.tags?.message}
          />

          <div className="grid sm:grid-cols-2 gap-4">
            <Input {...register("seoTitle")}       label="SEO Title"       placeholder="Article Title | MCODev" error={errors.seoTitle?.message} />
            <Input {...register("seoDescription")} label="SEO Description" placeholder="Under 160 characters…"  error={errors.seoDescription?.message} />
          </div>

          {/* Status + Featured */}
          <div className="grid sm:grid-cols-2 gap-4 pt-1">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="status" className="text-sm font-medium text-text-primary">Status</label>
              <select
                id="status"
                {...register("status")}
                className="w-full rounded-xl border border-surface-400/50 bg-surface-700/60 px-4 py-2.5 text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500 transition-all"
              >
                <option value="draft">Draft — not visible to the public</option>
                <option value="active">Active — live and published</option>
                <option value="disabled">Disabled — hidden from the public</option>
              </select>
              {errors.status && <p className="text-xs text-red-400">{errors.status.message}</p>}
            </div>

            <div className="flex items-end pb-1">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" {...register("featured")} className="w-4 h-4 rounded border-surface-400 bg-surface-700 accent-brand-500" />
                <span className="text-sm text-text-primary">Mark as Featured</span>
              </label>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-2 border-t border-surface-600/40">
            <Button type="button" variant="ghost" onClick={closeModal}>Cancel</Button>
            <Button type="submit" loading={saving}>{saving ? "Saving…" : editing ? "Save Changes" : "Create Post"}</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
