import { NextRequest } from "next/server";
import { hash } from "bcryptjs";
import { z } from "zod";
import prisma from "@/lib/db";
import { apiError, apiSuccess, rateLimit } from "@/lib/utils";

const setupSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name must be under 100 characters"),
  email: z
    .string()
    .email("Please enter a valid email address")
    .max(254),
  password: z
    .string()
    .min(10, "Password must be at least 10 characters")
    .max(128)
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?])/,
      "Password must contain uppercase, lowercase, a number, and a special character"
    ),
  confirmPassword: z.string(),
}).refine((d) => d.password === d.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

/** Check whether setup has already been completed */
export async function GET() {
  try {
    const count = await prisma.adminUser.count();
    return apiSuccess({ setupRequired: count === 0 });
  } catch (error) {
    console.error("[setup] GET error:", error);
    return apiError("Failed to check setup status.", 500);
  }
}

/** Create the first admin account — locked once any admin exists */
export async function POST(req: NextRequest) {
  // Rate limit: 5 attempts per hour per IP
  const ip = req.headers.get("x-forwarded-for") ?? req.headers.get("x-real-ip") ?? "unknown";
  const rl = rateLimit(`admin-setup:${ip}`, 5, 60 * 60 * 1000);
  if (!rl.allowed) {
    return apiError("Too many requests. Please try again later.", 429);
  }

  // Lock out if any admin already exists
  try {
    const count = await prisma.adminUser.count();
    if (count > 0) {
      return apiError("Setup has already been completed. Please use the login page.", 403);
    }
  } catch (error) {
    console.error("[setup] count error:", error);
    return apiError("Failed to verify setup status.", 500);
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return apiError("Invalid request body.");
  }

  const parsed = setupSchema.safeParse(body);
  if (!parsed.success) {
    return apiError(parsed.error.issues[0]?.message ?? "Validation failed.", 422);
  }

  const { name, email, password } = parsed.data;

  try {
    // Double-check inside the same try block to guard against race conditions
    const existingCount = await prisma.adminUser.count();
    if (existingCount > 0) {
      return apiError("Setup has already been completed.", 403);
    }

    const passwordHash = await hash(password, 12);

    await prisma.adminUser.create({
      data: { name, email, passwordHash, role: "admin" },
    });

    return apiSuccess({ message: "Admin account created. You can now sign in." }, 201);
  } catch (error: unknown) {
    if ((error as { code?: string })?.code === "P2002") {
      return apiError("An account with this email already exists.", 409);
    }
    console.error("[setup] POST error:", error);
    return apiError("Failed to create admin account.", 500);
  }
}
