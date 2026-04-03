import { NextRequest } from "next/server";
import prisma from "@/lib/db";
import { apiError, apiSuccess } from "@/lib/utils";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const featured    = searchParams.get("featured");
  const categorySlug = searchParams.get("category");
  const page         = Math.max(1, parseInt(searchParams.get("page") ?? "1", 10));
  const pageSize     = Math.min(20, parseInt(searchParams.get("pageSize") ?? "9", 10));

  try {
    const where = {
      status: "active",
      ...(featured === "true" && { featured: true }),
      ...(categorySlug && { category: { slug: categorySlug } }),
    };

    const [items, total] = await Promise.all([
      prisma.blogPost.findMany({
        where,
        include: { category: { select: { id: true, name: true, slug: true } } },
        orderBy: { createdAt: "desc" },
        skip:  (page - 1) * pageSize,
        take:  pageSize,
      }),
      prisma.blogPost.count({ where }),
    ]);

    return apiSuccess({ items, total, page, pageSize, totalPages: Math.ceil(total / pageSize) });
  } catch (error) {
    console.error("[blog] GET error:", error);
    return apiError("Failed to fetch blog posts.", 500);
  }
}
