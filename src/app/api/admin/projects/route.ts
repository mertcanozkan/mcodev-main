import { NextRequest } from "next/server";
import prisma from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { projectSchema } from "@/lib/validation";
import { apiError, apiSuccess } from "@/lib/utils";

export async function GET(req: NextRequest) {
  try { await requireAdmin(); } catch { return apiError("Unauthorised.", 401); }

  const { searchParams } = new URL(req.url);
  const page     = Math.max(1, parseInt(searchParams.get("page") ?? "1", 10));
  const pageSize = Math.min(50, parseInt(searchParams.get("pageSize") ?? "20", 10));

  try {
    const [items, total] = await Promise.all([
      prisma.project.findMany({
        orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
        include: { images: { take: 1, orderBy: { sortOrder: "asc" } } },
        skip:  (page - 1) * pageSize,
        take:  pageSize,
      }),
      prisma.project.count(),
    ]);
    return apiSuccess({ items, total, page, pageSize, totalPages: Math.ceil(total / pageSize) });
  } catch (error) {
    console.error("[admin/projects] GET error:", error);
    return apiError("Failed to fetch projects.", 500);
  }
}

export async function POST(req: NextRequest) {
  try { await requireAdmin(); } catch { return apiError("Unauthorised.", 401); }

  let body: unknown;
  try { body = await req.json(); } catch { return apiError("Invalid request body."); }

  const parsed = projectSchema.safeParse(body);
  if (!parsed.success) {
    return apiError(parsed.error.issues[0]?.message ?? "Validation failed.", 422);
  }

  try {
    const project = await prisma.project.create({ data: parsed.data });
    return apiSuccess(project, 201);
  } catch (error: unknown) {
    if ((error as { code?: string })?.code === "P2002") return apiError("A project with this slug already exists.", 409);
    console.error("[admin/projects] POST error:", error);
    return apiError("Failed to create project.", 500);
  }
}

export async function PUT(req: NextRequest) {
  try { await requireAdmin(); } catch { return apiError("Unauthorised.", 401); }

  const { searchParams } = new URL(req.url);
  const id = parseInt(searchParams.get("id") ?? "", 10);
  if (!id) return apiError("Missing project ID.");

  let body: unknown;
  try { body = await req.json(); } catch { return apiError("Invalid request body."); }

  const parsed = projectSchema.partial().safeParse(body);
  if (!parsed.success) {
    return apiError(parsed.error.issues[0]?.message ?? "Validation failed.", 422);
  }

  try {
    const project = await prisma.project.update({ where: { id }, data: parsed.data });
    return apiSuccess(project);
  } catch (error) {
    console.error("[admin/projects] PUT error:", error);
    return apiError("Failed to update project.", 500);
  }
}

export async function DELETE(req: NextRequest) {
  try { await requireAdmin(); } catch { return apiError("Unauthorised.", 401); }

  const { searchParams } = new URL(req.url);
  const id = parseInt(searchParams.get("id") ?? "", 10);
  if (!id) return apiError("Missing project ID.");

  try {
    await prisma.project.delete({ where: { id } });
    return apiSuccess({ message: "Project deleted." });
  } catch (error) {
    console.error("[admin/projects] DELETE error:", error);
    return apiError("Failed to delete project.", 500);
  }
}
