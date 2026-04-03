import { NextResponse } from "next/server";

export function proxy(request: Request) {
  const url = new URL(request.url);
  const response = NextResponse.next();
  response.headers.set("x-pathname", url.pathname);
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
