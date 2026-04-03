"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import toast from "react-hot-toast";
import {
  FiHome, FiFolder, FiMessageSquare, FiFileText,
  FiInbox, FiSettings, FiLogOut, FiExternalLink,
} from "react-icons/fi";

const NAV = [
  { label: "Overview",     href: "/admin",             Icon: FiHome },
  { label: "Projects",     href: "/admin/projects",     Icon: FiFolder },
  { label: "Testimonials", href: "/admin/testimonials", Icon: FiMessageSquare },
  { label: "Blog Posts",   href: "/admin/blog",         Icon: FiFileText },
  { label: "Enquiries",    href: "/admin/enquiries",    Icon: FiInbox },
  { label: "Settings",     href: "/admin/settings",     Icon: FiSettings },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const router   = useRouter();

  const handleLogout = async () => {
    try {
      await fetch("/api/admin/auth", { method: "DELETE" });
      toast.success("Signed out.");
      router.push("/admin/login");
      router.refresh();
    } catch {
      toast.error("Failed to sign out.");
    }
  };

  const isActive = (href: string) =>
    href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);

  return (
    <aside
      aria-label="Admin navigation"
      className="flex w-56 shrink-0 flex-col border-r border-surface-600/40 bg-surface-800/80 min-h-screen"
    >
      {/* Logo */}
      <div className="flex items-center gap-2 px-5 py-5 border-b border-surface-600/40">
        <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-brand-600 shadow-lg">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M2 12L5 4L8 9L11 6L14 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </span>
          <span className="text-sm font-bold text-text-primary">
            MCO<span className="text-brand-400">Dev</span>
          </span>
        </Link>
        <span className="ml-auto text-xs text-text-muted border border-surface-400/40 rounded px-1.5 py-0.5">
          Admin
        </span>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-3">
        <ul role="list" className="space-y-1">
          {NAV.map(({ label, href, Icon }) => (
            <li key={href}>
              <Link
                href={href}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500",
                  isActive(href)
                    ? "bg-brand-600/20 text-brand-300 border border-brand-500/20"
                    : "text-text-secondary hover:text-text-primary hover:bg-surface-600/50"
                )}
                aria-current={isActive(href) ? "page" : undefined}
              >
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Footer actions */}
      <div className="p-3 border-t border-surface-600/40 space-y-1">
        <Link
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-text-muted hover:text-text-secondary hover:bg-surface-600/50 transition-all duration-200"
        >
          <FiExternalLink className="w-4 h-4" aria-hidden="true" />
          View Site
        </Link>
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-text-muted hover:text-red-400 hover:bg-red-500/10 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
        >
          <FiLogOut className="w-4 h-4" aria-hidden="true" />
          Sign Out
        </button>
      </div>
    </aside>
  );
}
