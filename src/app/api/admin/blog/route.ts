import { NextRequest } from "next/server";
import prisma from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { blogPostSchema } from "@/lib/validation";
import { apiError, apiSuccess, estimateReadTime } from "@/lib/utils";

export async function GET(req: NextRequest) {
  try { await requireAdmin(); } catch { return apiError("Unauthorised.", 401); }
  const { searchParams } = new URL(req.url);
  const page = Math.max(1, parseInt(searchParams.get("page") ?? "1", 10));
  const pageSize = Math.min(50, parseInt(searchParams.get("pageSize") ?? "20", 10));
  try {
    const [items, total] = await Promise.all([
      prisma.blogPost.findMany({
        include: { category: true },
        orderBy: { createdAt: "desc" },
        skip: (page - 1) * pageSize,
        take: pageSize,
      }),
      prisma.blogPost.count(),
    ]);
    return apiSuccess({ items, total, page, pageSize, totalPages: Math.ceil(total / pageSize) });
  } catch (error) {
    console.error("[admin/blog] GET error:", error);
    return apiError("Failed to fetch posts.", 500);
  }
}

export async function POST(req: NextRequest) {
  try { await requireAdmin(); } catch { return apiError("Unauthorised.", 401); }
  let body: unknown;
  try { body = await req.json(); } catch { return apiError("Invalid request body."); }
  const parsed = blogPostSchema.safeParse(body);
  if (!parsed.success) return apiError(parsed.error.issues[0]?.message ?? "Validation failed.", 422);
  try {
    const post = await prisma.blogPost.create({
      data: {
        ...parsed.data,
        readTimeMinutes: estimateReadTime(parsed.data.content),
      },
    });
    return apiSuccess(post, 201);
  } catch (error: unknown) {
    if ((error as { code?: string })?.code === "P2002") return apiError("A post with this slug already exists.", 409);
    console.error("[admin/blog] POST error:", error);
    return apiError("Failed to create post.", 500);
  }
}

export async function PUT(req: NextRequest) {
  try { await requireAdmin(); } catch { return apiError("Unauthorised.", 401); }
  const id = parseInt(new URL(req.url).searchParams.get("id") ?? "", 10);
  if (!id) return apiError("Missing ID.");
  let body: unknown;
  try { body = await req.json(); } catch { return apiError("Invalid request body."); }
  const parsed = blogPostSchema.partial().safeParse(body);
  if (!parsed.success) return apiError(parsed.error.issues[0]?.message ?? "Validation failed.", 422);
  try {
    const post = await prisma.blogPost.update({
      where: { id },
      data:  {
        ...parsed.data,
        ...(parsed.data.content && { readTimeMinutes: estimateReadTime(parsed.data.content) }),
      },
    });
    return apiSuccess(post);
  } catch (error) {
    console.error("[admin/blog] PUT error:", error);
    return apiError("Failed to update post.", 500);
  }
}

export async function DELETE(req: NextRequest) {
  try { await requireAdmin(); } catch { return apiError("Unauthorised.", 401); }
  const id = parseInt(new URL(req.url).searchParams.get("id") ?? "", 10);
  if (!id) return apiError("Missing ID.");
  try {
    await prisma.blogPost.delete({ where: { id } });
    return apiSuccess({ message: "Post deleted." });
  } catch (error) {
    console.error("[admin/blog] DELETE error:", error);
    return apiError("Failed to delete post.", 500);
  }
}
