"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { projectSchema, type ProjectInput } from "@/lib/validation";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import Modal from "@/components/ui/Modal";
import { formatDate } from "@/lib/utils";
import { FiPlus, FiEdit2, FiTrash2, FiRefreshCw, FiFolder } from "react-icons/fi";

interface Project {
  id: number; slug: string; title: string; overview: string; description: string;
  techStack: string[]; features: string[]; challenges?: string | null;
  solution?: string | null; results?: string | null;
  liveDemoUrl?: string | null; repoUrl?: string | null;
  category: string; type: string; featured: boolean; published: boolean;
  sortOrder: number; thumbnailUrl?: string | null; createdAt: string;
}

const EMPTY: ProjectInput = {
  title: "", slug: "", overview: "", description: "",
  techStack: [], features: [], challenges: "", solution: "", results: "",
  liveDemoUrl: "", repoUrl: "", category: "", type: "Full Stack",
  featured: false, published: true, sortOrder: 0, thumbnailUrl: "",
};

export default function AdminProjectsPage() {
  const [projects, setProjects]   = useState<Project[]>([]);
  const [loading,  setLoading]    = useState(true);
  const [modal,    setModal]      = useState(false);
  const [editing,  setEditing]    = useState<Project | null>(null);
  const [saving,   setSaving]     = useState(false);

  const { register, handleSubmit, reset, formState: { errors } } = useForm<ProjectInput>({
    resolver: zodResolver(projectSchema),
    defaultValues: EMPTY,
  });

  const parseArr = (v: unknown): string[] => {
    if (Array.isArray(v)) return v as string[];
    if (typeof v === "string") try { return JSON.parse(v); } catch { return []; }
    return [];
  };

  const load = async () => {
    setLoading(true);
    try {
      const res  = await fetch("/api/admin/projects");
      const json = await res.json();
      if (res.ok) {
        const items = (json.data?.items ?? []).map((p: Project) => ({
          ...p,
          techStack: parseArr(p.techStack),
          features:  parseArr(p.features),
        }));
        setProjects(items);
      }
    } catch { toast.error("Failed to load projects."); }
    finally   { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  const openAdd = () => {
    setEditing(null);
    reset(EMPTY);
    setModal(true);
  };

  const openEdit = (p: Project) => {
    setEditing(p);
    reset({
      title:       p.title,
      slug:        p.slug,
      overview:    p.overview,
      description: p.description,
      techStack:   p.techStack.join(", ") as unknown as string[],
      features:    p.features.join(", ")  as unknown as string[],
      challenges:  p.challenges ?? "",
      solution:    p.solution   ?? "",
      results:     p.results    ?? "",
      liveDemoUrl: p.liveDemoUrl ?? "",
      repoUrl:     p.repoUrl    ?? "",
      category:    p.category,
      type:        p.type,
      featured:    p.featured,
      published:   p.published,
      sortOrder:   p.sortOrder,
      thumbnailUrl: p.thumbnailUrl ?? "",
    });
    setModal(true);
  };

  const closeModal = () => { setModal(false); setEditing(null); };

  const onSubmit = async (data: ProjectInput) => {
    setSaving(true);
    try {
      const payload = { ...data };

      const url    = editing ? `/api/admin/projects?id=${editing.id}` : "/api/admin/projects";
      const method = editing ? "PUT" : "POST";
      const res    = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Failed to save.");

      toast.success(editing ? "Project updated." : "Project created.");
      closeModal();
      load();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to save project.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number, title: string) => {
    if (!confirm(`Delete project "${title}"? This cannot be undone.`)) return;
    try {
      const res = await fetch(`/api/admin/projects?id=${id}`, { method: "DELETE" });
      if (res.ok) {
        setProjects((p) => p.filter((x) => x.id !== id));
        toast.success("Project deleted.");
      } else {
        toast.error("Failed to delete project.");
      }
    } catch { toast.error("Failed to delete project."); }
  };

  const togglePublish = async (id: number, published: boolean) => {
    try {
      const res = await fetch(`/api/admin/projects?id=${id}`, {
        method:  "PUT",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify({ published: !published }),
      });
      if (res.ok) {
        setProjects((p) => p.map((x) => (x.id === id ? { ...x, published: !published } : x)));
        toast.success(!published ? "Project published." : "Project unpublished.");
      }
    } catch { toast.error("Failed to update."); }
  };

  return (
    <div className="max-w-6xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Projects</h1>
          <p className="text-sm text-text-secondary mt-1">{projects.length} total</p>
        </div>
        <div className="flex gap-3">
          <Button variant="ghost" size="sm" onClick={load} leftIcon={<FiRefreshCw className="w-4 h-4" />}>
            Refresh
          </Button>
          <Button size="sm" leftIcon={<FiPlus className="w-4 h-4" />} onClick={openAdd}>
            Add Project
          </Button>
        </div>
      </div>

      <div className="rounded-2xl border border-surface-400/30 bg-surface-700/20 overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <span className="w-6 h-6 border-2 border-brand-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : projects.length === 0 ? (
          <div className="py-20 text-center">
            <FiFolder className="w-8 h-8 text-text-muted mx-auto mb-3" aria-hidden="true" />
            <p className="text-sm text-text-muted">No projects yet.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-surface-600/40">
                  <th className="text-left px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-text-muted">Title</th>
                  <th className="text-left px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-text-muted hidden md:table-cell">Category</th>
                  <th className="text-left px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-text-muted hidden sm:table-cell">Status</th>
                  <th className="text-left px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-text-muted hidden lg:table-cell">Created</th>
                  <th className="px-5 py-3.5" />
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-600/30">
                {projects.map((p) => (
                  <tr key={p.id} className="hover:bg-surface-600/20 transition-colors">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-text-primary">{p.title}</span>
                        {p.featured && <Badge variant="brand" className="text-xs">Featured</Badge>}
                      </div>
                      <span className="text-xs text-text-muted">{p.slug}</span>
                    </td>
                    <td className="px-5 py-4 hidden md:table-cell">
                      <Badge variant="accent">{p.category}</Badge>
                    </td>
                    <td className="px-5 py-4 hidden sm:table-cell">
                      <button
                        onClick={() => togglePublish(p.id, p.published)}
                        className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 rounded"
                        aria-label={`Toggle publish status for ${p.title}`}
                      >
                        <Badge variant={p.published ? "success" : "warning"}>
                          {p.published ? "Published" : "Draft"}
                        </Badge>
                      </button>
                    </td>
                    <td className="px-5 py-4 text-text-muted text-xs hidden lg:table-cell">
                      {formatDate(p.createdAt, "short")}
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => openEdit(p)}
                          aria-label={`Edit ${p.title}`}
                          leftIcon={<FiEdit2 className="w-3.5 h-3.5" />}
                        >
                          Edit
                        </Button>
                        <Button
                          variant="danger"
                          size="sm"
                          onClick={() => handleDelete(p.id, p.title)}
                          aria-label={`Delete ${p.title}`}
                          leftIcon={<FiTrash2 className="w-3.5 h-3.5" />}
                        >
                          Delete
                        </Button>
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
      <Modal
        open={modal}
        onClose={closeModal}
        title={editing ? "Edit Project" : "Add Project"}
        size="xl"
      >
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <Input {...register("title")} label="Title" placeholder="E-Commerce Platform" required error={errors.title?.message} />
            <Input {...register("slug")}  label="Slug"  placeholder="ecommerce-platform"  required error={errors.slug?.message} />
          </div>
          <Input {...register("overview")} label="Overview (short)" placeholder="One-sentence summary" required error={errors.overview?.message} />
          <Textarea {...register("description")} label="Description" rows={3} required error={errors.description?.message} />

          <div className="grid sm:grid-cols-2 gap-4">
            <Input
              {...register("techStack", {
                setValueAs: (v: unknown) =>
                  typeof v === "string"
                    ? v.split(",").map((s) => s.trim()).filter(Boolean)
                    : Array.isArray(v) ? v : [],
              })}
              label="Tech Stack (comma-separated)"
              placeholder="Next.js, TypeScript, Tailwind"
              required
              error={errors.techStack?.message}
            />
            <Input
              {...register("features", {
                setValueAs: (v: unknown) =>
                  typeof v === "string"
                    ? v.split(",").map((s) => s.trim()).filter(Boolean)
                    : Array.isArray(v) ? v : [],
              })}
              label="Features (comma-separated)"
              placeholder="Auth, Payments, Dashboard"
              error={errors.features?.message}
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <Input {...register("category")} label="Category" placeholder="E-Commerce" required error={errors.category?.message} />
            <div className="flex flex-col gap-1.5">
              <label htmlFor="type" className="text-sm font-medium text-text-primary">Type</label>
              <select id="type" {...register("type")} className="w-full rounded-xl border border-surface-400/50 bg-surface-700/60 px-4 py-2.5 text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500 transition-all">
                {["Full Stack", "Frontend", "Backend", "Mobile"].map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <Input {...register("liveDemoUrl")} label="Live Demo URL" placeholder="https://..." error={errors.liveDemoUrl?.message} />
            <Input {...register("repoUrl")}     label="Repo URL"      placeholder="https://github.com/..." error={errors.repoUrl?.message} />
          </div>

          <Input {...register("thumbnailUrl")} label="Thumbnail URL" placeholder="https://..." error={errors.thumbnailUrl?.message} />
          <Textarea {...register("results")} label="Results" placeholder="Key outcomes and metrics" rows={2} error={errors.results?.message} />

          <div className="flex flex-wrap gap-5 pt-1">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" {...register("published")} className="w-4 h-4 rounded border-surface-400 bg-surface-700 accent-brand-500" />
              <span className="text-sm text-text-primary">Published</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" {...register("featured")} className="w-4 h-4 rounded border-surface-400 bg-surface-700 accent-brand-500" />
              <span className="text-sm text-text-primary">Featured</span>
            </label>
          </div>

          <div className="flex justify-end gap-3 pt-2 border-t border-surface-600/40">
            <Button type="button" variant="ghost" onClick={closeModal}>Cancel</Button>
            <Button type="submit" loading={saving}>{saving ? "Saving…" : editing ? "Save Changes" : "Create Project"}</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
