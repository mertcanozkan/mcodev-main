import { NextRequest } from "next/server";
import prisma from "@/lib/db";
import { newsletterSchema } from "@/lib/validation";
import { apiError, apiSuccess, rateLimit } from "@/lib/utils";

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for") ?? "unknown";
  const rl = rateLimit(`newsletter:${ip}`, 3, 60 * 60 * 1000);
  if (!rl.allowed) {
    return apiError("Too many requests. Please try again later.", 429);
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    // Also support form POST
    try {
      const formData = await req.formData();
      body = { email: formData.get("email") };
    } catch {
      return apiError("Invalid request body.");
    }
  }

  const parsed = newsletterSchema.safeParse(body);
  if (!parsed.success) {
    return apiError(parsed.error.issues[0]?.message ?? "Invalid email address.", 422);
  }

  const { email } = parsed.data;

  try {
    await prisma.newsletterSubscriber.upsert({
      where:  { email },
      update: { active: true },
      create: { email },
    });
    return apiSuccess({ message: "You have been subscribed successfully." }, 201);
  } catch (error) {
    console.error("[newsletter] DB error:", error);
    return apiError("Failed to subscribe. Please try again.", 500);
  }
}
