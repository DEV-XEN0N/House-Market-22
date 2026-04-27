import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

// ── Protected route patterns ───────────────────────────────────────────────────
// Any path that starts with /dashboard (including nested routes like
// /dashboard/settings, /dashboard/my-listings, etc.) requires authentication.
const isProtectedRoute = createRouteMatcher(["/dashboard(.*)"]);

// ── Middleware ─────────────────────────────────────────────────────────────────
// clerkMiddleware runs on every request matched by the `config.matcher` below.
// For protected routes, auth().protect() will automatically redirect
// unauthenticated users to the Clerk sign-in page defined by
// NEXT_PUBLIC_CLERK_SIGN_IN_URL in .env.local.
export default clerkMiddleware((auth, req) => {
  if (isProtectedRoute(req)) {
    auth().protect();
  }
});

// ── Matcher config ─────────────────────────────────────────────────────────────
// This tells Next.js which requests the middleware should run on.
// The pattern below (recommended by Clerk) excludes:
//   • Next.js internals (_next/static, _next/image)
//   • Static asset files (favicon.ico, images, fonts, etc.)
// Everything else — including all /dashboard/* routes — will pass through
// the middleware for auth evaluation.
export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon\\.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|woff2?|ttf|otf|eot|ico)$).*)",
    "/(api|trpc)(.*)",
  ],
};
