import { NextRequest } from "next/server";
import prisma from "@/lib/db";
import { apiError, apiSuccess } from "@/lib/utils";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const featured = searchParams.get("featured");

  try {
    const items = await prisma.testimonial.findMany({
      where: {
        published: true,
        ...(featured === "true" && { featured: true }),
      },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
    });
    return apiSuccess(items);
  } catch (error) {
    console.error("[testimonials] GET error:", error);
    return apiError("Failed to fetch testimonials.", 500);
  }
}
