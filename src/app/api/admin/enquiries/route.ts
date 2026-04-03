import { NextRequest } from "next/server";
import prisma from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { apiError, apiSuccess } from "@/lib/utils";

export async function GET(req: NextRequest) {
  try {
    await requireAdmin();
  } catch {
    return apiError("Unauthorised.", 401);
  }

  const { searchParams } = new URL(req.url);
  const page     = Math.max(1, parseInt(searchParams.get("page") ?? "1", 10));
  const pageSize = Math.min(50, parseInt(searchParams.get("pageSize") ?? "20", 10));
  const unread   = searchParams.get("unread") === "true";

  try {
    const where = {
      archived: false,
      ...(unread && { read: false }),
    };
    const [items, total] = await Promise.all([
      prisma.enquiry.findMany({
        where,
        orderBy: { createdAt: "desc" },
        skip:  (page - 1) * pageSize,
        take:  pageSize,
      }),
      prisma.enquiry.count({ where }),
    ]);
    return apiSuccess({ items, total, page, pageSize, totalPages: Math.ceil(total / pageSize) });
  } catch (error) {
    console.error("[admin/enquiries] GET error:", error);
    return apiError("Failed to fetch enquiries.", 500);
  }
}

export async function PATCH(req: NextRequest) {
  try {
    await requireAdmin();
  } catch {
    return apiError("Unauthorised.", 401);
  }

  let body: { id: number; read?: boolean; archived?: boolean };
  try {
    body = await req.json();
  } catch {
    return apiError("Invalid request body.");
  }

  if (!body.id) return apiError("Missing enquiry ID.");

  try {
    const updated = await prisma.enquiry.update({
      where: { id: body.id },
      data:  {
        ...(body.read     !== undefined && { read:     body.read }),
        ...(body.archived !== undefined && { archived: body.archived }),
      },
    });
    return apiSuccess(updated);
  } catch (error) {
    console.error("[admin/enquiries] PATCH error:", error);
    return apiError("Failed to update enquiry.", 500);
  }
}
