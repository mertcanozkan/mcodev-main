import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { config } from "./config";

const SECRET = new TextEncoder().encode(config.jwtSecret);
const COOKIE_NAME = "mco_admin_token";
const TOKEN_EXPIRY = "8h";

export interface AdminTokenPayload {
  id: number;
  email: string;
  name: string;
  role: string;
}

/** Sign a new JWT for an admin session */
export async function signToken(payload: AdminTokenPayload): Promise<string> {
  return new SignJWT({ ...payload })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(TOKEN_EXPIRY)
    .sign(SECRET);
}

/** Verify a JWT and return the payload, or null if invalid */
export async function verifyToken(token: string): Promise<AdminTokenPayload | null> {
  try {
    const { payload } = await jwtVerify(token, SECRET);
    return payload as unknown as AdminTokenPayload;
  } catch {
    return null;
  }
}

/** Read and verify the auth cookie from the incoming request */
export async function getSessionFromCookie(): Promise<AdminTokenPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) return null;
  return verifyToken(token);
}

/** Helper used in API route handlers to guard admin endpoints */
export async function requireAdmin(): Promise<AdminTokenPayload> {
  const session = await getSessionFromCookie();
  if (!session) {
    throw new Error("UNAUTHORISED");
  }
  return session;
}

export { COOKIE_NAME };
