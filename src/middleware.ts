import { withAuth, NextRequestWithAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req: NextRequestWithAuth) {
    const token = req.nextauth.token?.accessToken;
    const path = req.nextUrl.pathname;
    if (!token && (path.startsWith("/admin") || path == "/")) {
      return NextResponse.redirect(new URL("/login", req.url));
    }
    if (token && path === "/login") {
      return NextResponse.redirect(new URL("/admin", req.url));
    }
    return NextResponse.next();
  },
  {
    callbacks: {
        authorized:({token}) => {
            return true
        },
    },
  }
);
export const config = {
  matcher: ["/admin/:path*", "/login", "/"],
};