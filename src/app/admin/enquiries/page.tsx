"use client";

import { useEffect, useState } from "react";
import { redirect } from "next/navigation";
import { formatDate } from "@/lib/utils";
import Button from "@/components/ui/Button";
import toast from "react-hot-toast";
import { FiMail, FiArchive, FiCheck, FiRefreshCw } from "react-icons/fi";

interface Enquiry {
  id: number; name: string; email: string;
  subject?: string | null; message: string;
  read: boolean; archived: boolean; createdAt: string;
}

export default function AdminEnquiriesPage() {
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [loading,   setLoading]   = useState(true);
  const [selected,  setSelected]  = useState<Enquiry | null>(null);

  const load = async () => {
    setLoading(true);
    try {
      const res  = await fetch("/api/admin/enquiries");
      const json = await res.json();
      if (res.ok) setEnquiries(json.data?.items ?? []);
    } catch { toast.error("Failed to load enquiries."); }
    finally   { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  const markRead = async (id: number, read: boolean) => {
    try {
      const res = await fetch("/api/admin/enquiries", {
        method:  "PATCH",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify({ id, read }),
      });
      if (res.ok) {
        setEnquiries((e) => e.map((x) => (x.id === id ? { ...x, read } : x)));
        if (selected?.id === id) setSelected((s) => s ? { ...s, read } : s);
        toast.success(read ? "Marked as read." : "Marked as unread.");
      }
    } catch { toast.error("Failed to update."); }
  };

  const archive = async (id: number) => {
    try {
      const res = await fetch("/api/admin/enquiries", {
        method:  "PATCH",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify({ id, archived: true }),
      });
      if (res.ok) {
        setEnquiries((e) => e.filter((x) => x.id !== id));
        if (selected?.id === id) setSelected(null);
        toast.success("Enquiry archived.");
      }
    } catch { toast.error("Failed to archive."); }
  };

  const handleSelect = (e: Enquiry) => {
    setSelected(e);
    if (!e.read) markRead(e.id, true);
  };

  return (
    <div className="max-w-6xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Enquiries</h1>
          <p className="text-sm text-text-secondary mt-1">
            {enquiries.filter((e) => !e.read).length} unread
          </p>
        </div>
        <Button variant="ghost" size="sm" onClick={load} leftIcon={<FiRefreshCw className="w-4 h-4" />}>
          Refresh
        </Button>
      </div>

      <div className="grid lg:grid-cols-5 gap-5">
        {/* List */}
        <div className="lg:col-span-2 rounded-2xl border border-surface-400/30 bg-surface-700/20 overflow-hidden">
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <span className="w-6 h-6 border-2 border-brand-500 border-t-transparent rounded-full animate-spin" />
            </div>
          ) : enquiries.length === 0 ? (
            <div className="py-20 text-center">
              <FiMail className="w-8 h-8 text-text-muted mx-auto mb-3" aria-hidden="true" />
              <p className="text-sm text-text-muted">No enquiries found.</p>
            </div>
          ) : (
            <ul role="list" className="divide-y divide-surface-600/30">
              {enquiries.map((e) => (
                <li key={e.id}>
                  <button
                    onClick={() => handleSelect(e)}
                    className={`w-full text-left p-4 hover:bg-surface-600/30 transition-colors ${
                      selected?.id === e.id ? "bg-brand-600/10 border-l-2 border-brand-500" : ""
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      {!e.read && <span className="w-1.5 h-1.5 rounded-full bg-brand-400 shrink-0" />}
                      <span className={`text-sm font-semibold truncate ${!e.read ? "text-text-primary" : "text-text-secondary"}`}>
                        {e.name}
                      </span>
                      <span className="ml-auto text-xs text-text-muted shrink-0">
                        {formatDate(e.createdAt, "short")}
                      </span>
                    </div>
                    <p className="text-xs text-text-muted truncate">{e.email}</p>
                    {e.subject && <p className="text-xs text-text-secondary truncate mt-0.5">{e.subject}</p>}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Detail */}
        <div className="lg:col-span-3 rounded-2xl border border-surface-400/30 bg-surface-700/20 p-6">
          {selected ? (
            <div>
              <div className="flex items-start justify-between gap-4 mb-6">
                <div>
                  <h2 className="text-lg font-bold text-text-primary">{selected.name}</h2>
                  <a href={`mailto:${selected.email}`} className="text-sm text-brand-400 hover:text-brand-300 transition-colors">
                    {selected.email}
                  </a>
                  {selected.subject && (
                    <p className="text-sm text-text-secondary mt-1">Re: {selected.subject}</p>
                  )}
                  <p className="text-xs text-text-muted mt-1">{formatDate(selected.createdAt)}</p>
                </div>
                <div className="flex gap-2 shrink-0">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => markRead(selected.id, !selected.read)}
                    leftIcon={<FiCheck className="w-4 h-4" />}
                  >
                    {selected.read ? "Mark Unread" : "Mark Read"}
                  </Button>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => archive(selected.id)}
                    leftIcon={<FiArchive className="w-4 h-4" />}
                  >
                    Archive
                  </Button>
                </div>
              </div>
              <div className="rounded-xl border border-surface-400/30 bg-surface-600/20 p-5">
                <p className="text-sm text-text-secondary leading-relaxed whitespace-pre-wrap">
                  {selected.message}
                </p>
              </div>
              <div className="mt-5">
                <a
                  href={`mailto:${selected.email}?subject=Re: ${selected.subject ?? "Your Enquiry"}`}
                  className="inline-flex items-center gap-2 text-sm font-medium text-brand-400 hover:text-brand-300 transition-colors"
                >
                  <FiMail className="w-4 h-4" aria-hidden="true" />
                  Reply via email
                </a>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full min-h-[300px] text-center">
              <FiMail className="w-10 h-10 text-text-muted mb-4" aria-hidden="true" />
              <p className="text-sm text-text-muted">Select an enquiry to read it.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
