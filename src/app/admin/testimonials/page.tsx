"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { testimonialSchema, type TestimonialInput } from "@/lib/validation";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import Modal from "@/components/ui/Modal";
import { formatDate } from "@/lib/utils";
import { FiPlus, FiTrash2, FiRefreshCw, FiMessageSquare, FiStar, FiEdit2 } from "react-icons/fi";

interface Testimonial {
  id: number; name: string; role: string; company?: string | null;
  content: string; rating: number; avatarUrl?: string | null;
  featured: boolean; published: boolean; sortOrder: number; createdAt: string;
}

const EMPTY: TestimonialInput = {
  name: "", role: "", company: "", content: "", rating: 5,
  avatarUrl: "", featured: false, published: true, sortOrder: 0,
};

export default function AdminTestimonialsPage() {
  const [items,   setItems]   = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [modal,   setModal]   = useState(false);
  const [editing, setEditing] = useState<Testimonial | null>(null);
  const [saving,  setSaving]  = useState(false);

  const { register, handleSubmit, reset, formState: { errors } } = useForm<TestimonialInput>({
    resolver: zodResolver(testimonialSchema),
    defaultValues: EMPTY,
  });

  const load = async () => {
    setLoading(true);
    try {
      const res  = await fetch("/api/admin/testimonials");
      const json = await res.json();
      if (res.ok) setItems(json.data?.items ?? []);
    } catch { toast.error("Failed to load testimonials."); }
    finally   { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  const openAdd = () => { setEditing(null); reset(EMPTY); setModal(true); };

  const openEdit = (t: Testimonial) => {
    setEditing(t);
    reset({
      name:      t.name,
      role:      t.role,
      company:   t.company   ?? "",
      content:   t.content,
      rating:    t.rating,
      avatarUrl: t.avatarUrl ?? "",
      featured:  t.featured,
      published: t.published,
      sortOrder: t.sortOrder,
    });
    setModal(true);
  };

  const closeModal = () => { setModal(false); setEditing(null); };

  const onSubmit = async (data: TestimonialInput) => {
    setSaving(true);
    try {
      const url    = editing ? `/api/admin/testimonials?id=${editing.id}` : "/api/admin/testimonials";
      const method = editing ? "PUT" : "POST";
      const res    = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Failed to save.");
      toast.success(editing ? "Testimonial updated." : "Testimonial created.");
      closeModal();
      load();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to save.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number, name: string) => {
    if (!confirm(`Delete testimonial from "${name}"?`)) return;
    try {
      const res = await fetch(`/api/admin/testimonials?id=${id}`, { method: "DELETE" });
      if (res.ok) {
        setItems((i) => i.filter((x) => x.id !== id));
        toast.success("Testimonial deleted.");
      }
    } catch { toast.error("Failed to delete."); }
  };

  const toggle = async (id: number, field: "published" | "featured", value: boolean) => {
    try {
      const res = await fetch(`/api/admin/testimonials?id=${id}`, {
        method:  "PUT",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify({ [field]: !value }),
      });
      if (res.ok) {
        setItems((i) => i.map((x) => (x.id === id ? { ...x, [field]: !value } : x)));
        toast.success("Updated.");
      }
    } catch { toast.error("Failed to update."); }
  };

  return (
    <div className="max-w-6xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Testimonials</h1>
          <p className="text-sm text-text-secondary mt-1">{items.length} total</p>
        </div>
        <div className="flex gap-3">
          <Button variant="ghost" size="sm" onClick={load} leftIcon={<FiRefreshCw className="w-4 h-4" />}>Refresh</Button>
          <Button size="sm" leftIcon={<FiPlus className="w-4 h-4" />} onClick={openAdd}>Add Testimonial</Button>
        </div>
      </div>

      <div className="rounded-2xl border border-surface-400/30 bg-surface-700/20 overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <span className="w-6 h-6 border-2 border-brand-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : items.length === 0 ? (
          <div className="py-20 text-center">
            <FiMessageSquare className="w-8 h-8 text-text-muted mx-auto mb-3" aria-hidden="true" />
            <p className="text-sm text-text-muted">No testimonials yet.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-surface-600/40">
                  <th className="text-left px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-text-muted">Name</th>
                  <th className="text-left px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-text-muted hidden md:table-cell">Rating</th>
                  <th className="text-left px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-text-muted hidden sm:table-cell">Status</th>
                  <th className="text-left px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-text-muted hidden lg:table-cell">Added</th>
                  <th className="px-5 py-3.5" />
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-600/30">
                {items.map((t) => (
                  <tr key={t.id} className="hover:bg-surface-600/20 transition-colors">
                    <td className="px-5 py-4">
                      <p className="font-medium text-text-primary">{t.name}</p>
                      <p className="text-xs text-text-muted">{t.role}{t.company ? `, ${t.company}` : ""}</p>
                    </td>
                    <td className="px-5 py-4 hidden md:table-cell">
                      <span className="flex items-center gap-1">
                        <FiStar className="w-3.5 h-3.5 text-amber-400 fill-amber-400" aria-hidden="true" />
                        <span className="text-text-secondary">{t.rating}/5</span>
                      </span>
                    </td>
                    <td className="px-5 py-4 hidden sm:table-cell">
                      <div className="flex gap-1.5">
                        <button onClick={() => toggle(t.id, "published", t.published)}>
                          <Badge variant={t.published ? "success" : "warning"}>
                            {t.published ? "Published" : "Hidden"}
                          </Badge>
                        </button>
                        {t.featured && <Badge variant="brand">Featured</Badge>}
                      </div>
                    </td>
                    <td className="px-5 py-4 text-text-muted text-xs hidden lg:table-cell">
                      {formatDate(t.createdAt, "short")}
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <Button variant="ghost" size="sm" onClick={() => openEdit(t)} leftIcon={<FiEdit2 className="w-3.5 h-3.5" />}>Edit</Button>
                        <Button variant="danger" size="sm" onClick={() => handleDelete(t.id, t.name)} leftIcon={<FiTrash2 className="w-3.5 h-3.5" />}>Delete</Button>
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
      <Modal open={modal} onClose={closeModal} title={editing ? "Edit Testimonial" : "Add Testimonial"} size="lg">
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <Input {...register("name")} label="Full Name" placeholder="Jane Smith" required error={errors.name?.message} />
            <Input {...register("role")} label="Role / Title" placeholder="Head of Product" required error={errors.role?.message} />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <Input {...register("company")} label="Company" placeholder="TechFlow Ltd" error={errors.company?.message} />
            <div className="flex flex-col gap-1.5">
              <label htmlFor="rating" className="text-sm font-medium text-text-primary">Rating</label>
              <select id="rating" {...register("rating", { valueAsNumber: true })} className="w-full rounded-xl border border-surface-400/50 bg-surface-700/60 px-4 py-2.5 text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500 transition-all">
                {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} star{n !== 1 ? "s" : ""}</option>)}
              </select>
            </div>
          </div>
          <Textarea {...register("content")} label="Testimonial" placeholder="What did they say about working with you?" required rows={4} error={errors.content?.message} />
          <Input {...register("avatarUrl")} label="Avatar URL" placeholder="https://..." error={errors.avatarUrl?.message} />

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
            <Button type="submit" loading={saving}>{saving ? "Saving…" : editing ? "Save Changes" : "Add Testimonial"}</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
