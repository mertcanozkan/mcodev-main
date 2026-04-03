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
  const d = parsed.data;
  try {
    const post = await prisma.blogPost.create({
      data: {
        title:           d.title,
        slug:            d.slug,
        excerpt:         d.excerpt,
        content:         d.content,
        status:          d.status,
        featured:        d.featured,
        tags:            d.tags,
        categoryId:      d.categoryId ?? null,
        coverImageUrl:   d.coverImageUrl  || null,
        seoTitle:        d.seoTitle        || null,
        seoDescription:  d.seoDescription  || null,
        readTimeMinutes: estimateReadTime(d.content),
      },
    });
    return apiSuccess(post, 201);
  } catch (error: unknown) {
    const e = error as { code?: string; message?: string };
    if (e?.code === "P2002") return apiError("A post with this slug already exists.", 409);
    if (e?.code === "P2003") return apiError("Selected category does not exist.", 422);
    console.error("[admin/blog] POST error:", e?.message ?? error);
    return apiError(`Failed to create post: ${e?.message ?? "unknown error"}`, 500);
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
  const d = parsed.data;
  try {
    const post = await prisma.blogPost.update({
      where: { id },
      data: {
        ...(d.title          !== undefined && { title:          d.title }),
        ...(d.slug           !== undefined && { slug:           d.slug }),
        ...(d.excerpt        !== undefined && { excerpt:        d.excerpt }),
        ...(d.status         !== undefined && { status:         d.status }),
        ...(d.featured       !== undefined && { featured:       d.featured }),
        ...(d.tags           !== undefined && { tags:           d.tags }),
        ...(d.categoryId     !== undefined && { categoryId:     d.categoryId ?? null }),
        ...(d.coverImageUrl  !== undefined && { coverImageUrl:  d.coverImageUrl  || null }),
        ...(d.seoTitle       !== undefined && { seoTitle:       d.seoTitle       || null }),
        ...(d.seoDescription !== undefined && { seoDescription: d.seoDescription || null }),
        ...(d.content        !== undefined && {
          content:         d.content,
          readTimeMinutes: estimateReadTime(d.content),
        }),
      },
    });
    return apiSuccess(post);
  } catch (error) {
    const e = error as { code?: string; message?: string };
    if (e?.code === "P2002") return apiError("A post with this slug already exists.", 409);
    console.error("[admin/blog] PUT error:", e?.message ?? error);
    return apiError(`Failed to update post: ${e?.message ?? "unknown error"}`, 500);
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
