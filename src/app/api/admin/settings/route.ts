import { NextRequest } from "next/server";
import prisma from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { apiError, apiSuccess } from "@/lib/utils";

export async function GET() {
  try { await requireAdmin(); } catch { return apiError("Unauthorised.", 401); }
  try {
    const settings = await prisma.siteSetting.findMany({ orderBy: { key: "asc" } });
    const map = Object.fromEntries(settings.map((s) => [s.key, s.value]));
    return apiSuccess(map);
  } catch (error) {
    console.error("[admin/settings] GET error:", error);
    return apiError("Failed to fetch settings.", 500);
  }
}

export async function PUT(req: NextRequest) {
  try { await requireAdmin(); } catch { return apiError("Unauthorised.", 401); }
  let body: Record<string, string>;
  try { body = await req.json(); } catch { return apiError("Invalid request body."); }
  try {
    const updates = await Promise.all(
      Object.entries(body).map(([key, value]) =>
        prisma.siteSetting.upsert({
          where:  { key },
          update: { value: String(value) },
          create: { key, value: String(value) },
        })
      )
    );
    return apiSuccess(updates);
  } catch (error) {
    console.error("[admin/settings] PUT error:", error);
    return apiError("Failed to update settings.", 500);
  }
}
