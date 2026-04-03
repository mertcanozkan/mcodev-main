import { redirect } from "next/navigation";
import Link from "next/link";
import { getSessionFromCookie } from "@/lib/auth";
import prisma from "@/lib/db";
import { formatDate } from "@/lib/utils";
import { FiFolder, FiMessageSquare, FiFileText, FiInbox, FiArrowRight, FiMail } from "react-icons/fi";

export default async function AdminOverviewPage() {
  const session = await getSessionFromCookie();
  if (!session) redirect("/admin/login");

  // Fetch overview stats
  const [projectCount, testimonialCount, postCount, enquiryCount, unreadCount, recentEnquiries] =
    await Promise.all([
      prisma.project.count(),
      prisma.testimonial.count(),
      prisma.blogPost.count(),
      prisma.enquiry.count({ where: { archived: false } }),
      prisma.enquiry.count({ where: { read: false, archived: false } }),
      prisma.enquiry.findMany({
        where:   { archived: false },
        orderBy: { createdAt: "desc" },
        take:    5,
      }),
    ]);

  const STATS = [
    { label: "Projects",     value: projectCount,     Icon: FiFolder,        href: "/admin/projects",     color: "text-brand-400" },
    { label: "Testimonials", value: testimonialCount, Icon: FiMessageSquare, href: "/admin/testimonials", color: "text-accent-400" },
    { label: "Blog Posts",   value: postCount,        Icon: FiFileText,      href: "/admin/blog",         color: "text-emerald-400" },
    { label: "Enquiries",    value: enquiryCount,     Icon: FiInbox,         href: "/admin/enquiries",    color: "text-amber-400",
      badge: unreadCount > 0 ? unreadCount : undefined },
  ];

  return (
    <div className="max-w-6xl">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-text-primary">Dashboard</h1>
        <p className="text-sm text-text-secondary mt-1">
          Welcome back, {session.name}. Here&apos;s your site overview.
        </p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {STATS.map(({ label, value, Icon, href, color, badge }) => (
          <Link
            key={label}
            href={href}
            className="group relative rounded-2xl border border-surface-400/30 bg-surface-700/30 p-5 hover:border-brand-500/40 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
          >
            <div className="flex items-start justify-between mb-3">
              <Icon className={`w-5 h-5 ${color}`} aria-hidden="true" />
              {badge !== undefined && (
                <span className="rounded-full bg-amber-500 px-2 py-0.5 text-xs font-bold text-white">
                  {badge} new
                </span>
              )}
            </div>
            <p className="text-2xl font-bold text-text-primary">{value}</p>
            <p className="text-xs text-text-muted mt-1">{label}</p>
            <FiArrowRight
              aria-hidden="true"
              className="absolute bottom-4 right-4 w-4 h-4 text-text-muted opacity-0 group-hover:opacity-100 transition-opacity"
            />
          </Link>
        ))}
      </div>

      {/* Recent enquiries */}
      <div className="rounded-2xl border border-surface-400/30 bg-surface-700/30">
        <div className="flex items-center justify-between p-5 border-b border-surface-600/40">
          <h2 className="text-base font-semibold text-text-primary">Recent Enquiries</h2>
          <Link
            href="/admin/enquiries"
            className="text-sm text-brand-400 hover:text-brand-300 transition-colors flex items-center gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 rounded"
          >
            View all
            <FiArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
        {recentEnquiries.length === 0 ? (
          <div className="p-8 text-center">
            <FiMail className="w-8 h-8 text-text-muted mx-auto mb-3" aria-hidden="true" />
            <p className="text-sm text-text-muted">No enquiries yet.</p>
          </div>
        ) : (
          <ul role="list" className="divide-y divide-surface-600/40">
            {recentEnquiries.map((e) => (
              <li key={e.id} className="flex items-start gap-4 p-5">
                <div
                  className={`shrink-0 mt-0.5 w-2 h-2 rounded-full ${
                    !e.read ? "bg-brand-400" : "bg-surface-400"
                  }`}
                  aria-label={!e.read ? "Unread" : "Read"}
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold text-text-primary truncate">{e.name}</p>
                    <span className="text-xs text-text-muted shrink-0">{formatDate(e.createdAt, "short")}</span>
                  </div>
                  <p className="text-xs text-text-muted truncate">{e.email}</p>
                  {e.subject && (
                    <p className="text-xs text-text-secondary truncate mt-0.5">{e.subject}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
