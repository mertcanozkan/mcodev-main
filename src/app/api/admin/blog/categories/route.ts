import prisma from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { apiError, apiSuccess } from "@/lib/utils";

export async function GET() {
  try { await requireAdmin(); } catch { return apiError("Unauthorised.", 401); }
  try {
    const items = await prisma.blogCategory.findMany({ orderBy: { name: "asc" } });
    return apiSuccess({ items });
  } catch (error) {
    console.error("[admin/blog/categories] GET error:", error);
    return apiError("Failed to fetch categories.", 500);
  }
}
