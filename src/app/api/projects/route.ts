import { NextRequest } from "next/server";
import prisma from "@/lib/db";
import { apiError, apiSuccess } from "@/lib/utils";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const featured  = searchParams.get("featured");
  const category  = searchParams.get("category");
  const page      = Math.max(1, parseInt(searchParams.get("page") ?? "1", 10));
  const pageSize  = Math.min(20, parseInt(searchParams.get("pageSize") ?? "9", 10));

  try {
    const where = {
      published: true,
      ...(featured === "true" && { featured: true }),
      ...(category && { category }),
    };

    const [items, total] = await Promise.all([
      prisma.project.findMany({
        where,
        include: { images: { orderBy: { sortOrder: "asc" }, take: 1 } },
        orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
        skip:  (page - 1) * pageSize,
        take:  pageSize,
      }),
      prisma.project.count({ where }),
    ]);

    return apiSuccess({ items, total, page, pageSize, totalPages: Math.ceil(total / pageSize) });
  } catch (error) {
    console.error("[projects] GET error:", error);
    return apiError("Failed to fetch projects.", 500);
  }
}
