import { NextRequest } from "next/server";
import prisma from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { testimonialSchema } from "@/lib/validation";
import { apiError, apiSuccess } from "@/lib/utils";

export async function GET(req: NextRequest) {
  try { await requireAdmin(); } catch { return apiError("Unauthorised.", 401); }
  const { searchParams } = new URL(req.url);
  const page = Math.max(1, parseInt(searchParams.get("page") ?? "1", 10));
  const pageSize = Math.min(50, parseInt(searchParams.get("pageSize") ?? "20", 10));
  try {
    const [items, total] = await Promise.all([
      prisma.testimonial.findMany({
        orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
        skip: (page - 1) * pageSize,
        take: pageSize,
      }),
      prisma.testimonial.count(),
    ]);
    return apiSuccess({ items, total, page, pageSize, totalPages: Math.ceil(total / pageSize) });
  } catch (error) {
    console.error("[admin/testimonials] GET error:", error);
    return apiError("Failed to fetch testimonials.", 500);
  }
}

export async function POST(req: NextRequest) {
  try { await requireAdmin(); } catch { return apiError("Unauthorised.", 401); }
  let body: unknown;
  try { body = await req.json(); } catch { return apiError("Invalid request body."); }
  const parsed = testimonialSchema.safeParse(body);
  if (!parsed.success) return apiError(parsed.error.issues[0]?.message ?? "Validation failed.", 422);
  try {
    const item = await prisma.testimonial.create({ data: parsed.data });
    return apiSuccess(item, 201);
  } catch (error) {
    console.error("[admin/testimonials] POST error:", error);
    return apiError("Failed to create testimonial.", 500);
  }
}

export async function PUT(req: NextRequest) {
  try { await requireAdmin(); } catch { return apiError("Unauthorised.", 401); }
  const id = parseInt(new URL(req.url).searchParams.get("id") ?? "", 10);
  if (!id) return apiError("Missing ID.");
  let body: unknown;
  try { body = await req.json(); } catch { return apiError("Invalid request body."); }
  const parsed = testimonialSchema.partial().safeParse(body);
  if (!parsed.success) return apiError(parsed.error.issues[0]?.message ?? "Validation failed.", 422);
  try {
    const item = await prisma.testimonial.update({ where: { id }, data: parsed.data });
    return apiSuccess(item);
  } catch (error) {
    console.error("[admin/testimonials] PUT error:", error);
    return apiError("Failed to update testimonial.", 500);
  }
}

export async function DELETE(req: NextRequest) {
  try { await requireAdmin(); } catch { return apiError("Unauthorised.", 401); }
  const id = parseInt(new URL(req.url).searchParams.get("id") ?? "", 10);
  if (!id) return apiError("Missing ID.");
  try {
    await prisma.testimonial.delete({ where: { id } });
    return apiSuccess({ message: "Testimonial deleted." });
  } catch (error) {
    console.error("[admin/testimonials] DELETE error:", error);
    return apiError("Failed to delete testimonial.", 500);
  }
}
