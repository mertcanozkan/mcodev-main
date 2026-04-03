import { NextRequest } from "next/server";
import prisma from "@/lib/db";
import { contactSchema } from "@/lib/validation";
import { apiError, apiSuccess, rateLimit } from "@/lib/utils";
import { sendContactEmail } from "@/lib/email";

export async function POST(req: NextRequest) {
  // Rate limiting: 5 submissions per 15 minutes per IP
  const ip = req.headers.get("x-forwarded-for") ?? req.headers.get("x-real-ip") ?? "unknown";
  const rl = rateLimit(`contact:${ip}`, 5, 15 * 60 * 1000);
  if (!rl.allowed) {
    return apiError("Too many requests. Please try again later.", 429);
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return apiError("Invalid request body.");
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const firstError = parsed.error.issues[0]?.message ?? "Validation failed.";
    return apiError(firstError, 422);
  }

  const { name, email, subject, message } = parsed.data;

  try {
    const enquiry = await prisma.enquiry.create({
      data: { name, email, subject, message },
    });

    // Send email notification — non-blocking, failure doesn't affect the response
    sendContactEmail({ name, email, subject, message }).catch((err) => {
      console.error("[contact] Email error:", err);
    });

    return apiSuccess({ id: enquiry.id }, 201);
  } catch (error) {
    console.error("[contact] DB error:", error);
    return apiError("Failed to save your message. Please try again.", 500);
  }
}
