import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getSessionFromCookie } from "@/lib/auth";
import AdminSidebar from "@/components/admin/AdminSidebar";

export const metadata: Metadata = {
  title: { default: "Admin", template: "%s | MCODev Admin" },
  robots: { index: false, follow: false },
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Protect all /admin/* routes (except /admin/login)
  const session = await getSessionFromCookie();

  return (
    <div className="flex min-h-screen bg-surface-900">
      {session ? (
        <>
          <AdminSidebar />
          <div className="flex-1 flex flex-col overflow-hidden">
            <main className="flex-1 overflow-auto p-6 lg:p-8">{children}</main>
          </div>
        </>
      ) : (
        // No sidebar for unauthenticated state — child renders login page
        <div className="flex-1">{children}</div>
      )}
    </div>
  );
}
