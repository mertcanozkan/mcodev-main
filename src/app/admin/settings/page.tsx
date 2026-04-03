"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { FiSave } from "react-icons/fi";

const SETTING_FIELDS = [
  { key: "site_title",        label: "Site Title",          placeholder: "MCODev" },
  { key: "site_tagline",      label: "Site Tagline",        placeholder: "Premium Frontend Developer" },
  { key: "contact_email",     label: "Contact Email",       placeholder: "hello@mcodev.co.uk" },
  { key: "twitter_handle",    label: "Twitter Handle",      placeholder: "@mcodev" },
  { key: "github_url",        label: "GitHub URL",          placeholder: "https://github.com/mcodev" },
  { key: "linkedin_url",      label: "LinkedIn URL",        placeholder: "https://linkedin.com/in/mcodev" },
  { key: "availability_text", label: "Availability Status", placeholder: "Available for new projects" },
];

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<Record<string, string>>({});
  const [loading,  setLoading]  = useState(true);
  const [saving,   setSaving]   = useState(false);

  useEffect(() => {
    fetch("/api/admin/settings")
      .then((r) => r.json())
      .then((j) => { if (j.success) setSettings(j.data ?? {}); })
      .catch(() => toast.error("Failed to load settings."))
      .finally(() => setLoading(false));
  }, []);

  const handleChange = (key: string, value: string) => {
    setSettings((s) => ({ ...s, [key]: value }));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const res  = await fetch("/api/admin/settings", {
        method:  "PUT",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify(settings),
      });
      if (res.ok) toast.success("Settings saved.");
      else        toast.error("Failed to save settings.");
    } catch { toast.error("Failed to save settings."); }
    finally  { setSaving(false); }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <span className="w-6 h-6 border-2 border-brand-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-2xl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-text-primary">Site Settings</h1>
        <p className="text-sm text-text-secondary mt-1">Manage global site configuration.</p>
      </div>

      <div className="rounded-2xl border border-surface-400/30 bg-surface-700/20 p-6 space-y-5">
        {SETTING_FIELDS.map(({ key, label, placeholder }) => (
          <Input
            key={key}
            label={label}
            value={settings[key] ?? ""}
            onChange={(e) => handleChange(key, e.target.value)}
            placeholder={placeholder}
          />
        ))}

        <div className="pt-3 border-t border-surface-600/40">
          <Button
            onClick={handleSave}
            loading={saving}
            leftIcon={<FiSave className="w-4 h-4" />}
          >
            {saving ? "Saving…" : "Save Settings"}
          </Button>
        </div>
      </div>
    </div>
  );
}
