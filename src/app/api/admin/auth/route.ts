import { NextRequest } from "next/server";
import { compare } from "bcryptjs";
import { cookies } from "next/headers";
import prisma from "@/lib/db";
import { signToken, COOKIE_NAME, getSessionFromCookie } from "@/lib/auth";
import { adminLoginSchema } from "@/lib/validation";
import { apiError, apiSuccess, rateLimit } from "@/lib/utils";

// POST /api/admin/auth — login
export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for") ?? "unknown";
  const rl = rateLimit(`admin-login:${ip}`, 10, 15 * 60 * 1000);
  if (!rl.allowed) {
    return apiError("Too many login attempts. Please try again later.", 429);
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return apiError("Invalid request body.");
  }

  const parsed = adminLoginSchema.safeParse(body);
  if (!parsed.success) {
    return apiError("Invalid credentials.", 401);
  }

  const { email, password } = parsed.data;

  try {
    const user = await prisma.adminUser.findUnique({ where: { email } });

    // Use constant-time comparison to avoid timing attacks
    const dummyHash = "$2a$12$dummy.hash.for.timing.attack.prevention.only";
    const hash = user?.passwordHash ?? dummyHash;
    const valid = await compare(password, hash);

    if (!user || !valid) {
      return apiError("Invalid email or password.", 401);
    }

    const token = await signToken({
      id:    user.id,
      email: user.email,
      name:  user.name,
      role:  user.role,
    });

    const cookieStore = await cookies();
    cookieStore.set(COOKIE_NAME, token, {
      httpOnly: true,
      secure:   process.env.NODE_ENV === "production",
      sameSite: "lax",
      path:     "/",
      maxAge:   8 * 60 * 60, // 8 hours
    });

    return apiSuccess({ name: user.name, email: user.email, role: user.role }, 200);
  } catch (error) {
    console.error("[admin/auth] login error:", error);
    return apiError("An error occurred. Please try again.", 500);
  }
}

// DELETE /api/admin/auth — logout
export async function DELETE() {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
  return apiSuccess({ message: "Logged out." });
}

// GET /api/admin/auth — check session
export async function GET() {
  const session = await getSessionFromCookie();
  if (!session) return apiError("Not authenticated.", 401);
  return apiSuccess({ name: session.name, email: session.email, role: session.role });
}
