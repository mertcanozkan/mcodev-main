import { prisma } from "@/lib/db";
import { hireSchema } from "@/lib/validation";
import { rateLimit, apiError, apiSuccess } from "@/lib/utils";
import { headers } from "next/headers";
import { sendHireEmail } from "@/lib/email";

export async function POST(req: Request) {
  try {
    const headersList = await headers();
    const ip = headersList.get("x-forwarded-for") ?? "unknown";

    if (!rateLimit(ip, 5, 60 * 60 * 1000)) {
      return apiError("Too many requests. Please try again later.", 429);
    }

    const body = await req.json();
    const parsed = hireSchema.safeParse(body);
    if (!parsed.success) {
      return apiError(parsed.error.issues[0]?.message ?? "Invalid input.", 400);
    }

    const { name, email, company, projectType, budget, timeline, description } = parsed.data;

    const message = [
      `Project Type: ${projectType}`,
      `Budget: ${budget}`,
      `Timeline: ${timeline}`,
      company ? `Company: ${company}` : null,
      ``,
      description,
    ]
      .filter((line) => line !== null)
      .join("\n");

    await prisma.enquiry.create({
      data: {
        name,
        email,
        subject: `Hire Enquiry — ${projectType}`,
        message,
      },
    });

    // Send email notification — non-blocking, failure doesn't affect the response
    sendHireEmail({ name, email, company, projectType, budget, timeline, description }).catch((err) => {
      console.error("[hire] Email error:", err);
    });

    return apiSuccess({ message: "Enquiry submitted successfully." }, 201);
  } catch (err) {
    console.error("[POST /api/hire]", err);
    return apiError("Failed to submit enquiry. Please try again.", 500);
  }
}
