"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

export default function NotFoundPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4 py-16">
      <div className="max-w-lg w-full text-center">

        {/* Illustration */}
        <div className="relative mx-auto mb-8 flex h-48 w-48 items-center justify-center">
          <div className="absolute inset-0 rounded-full bg-primary-50 animate-pulse" />
          <div className="relative flex flex-col items-center gap-1">
            <span className="text-7xl select-none" role="img" aria-label="Lost house">🏚️</span>
            <span className="inline-flex items-center justify-center rounded-full bg-rose-100 px-3 py-1 text-xs font-bold text-rose-600 ring-1 ring-rose-200">
              404 — Not Found
            </span>
          </div>
        </div>

        {/* Heading */}
        <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">
          Page Not Found
        </h1>
        <p className="mt-4 text-slate-500 leading-relaxed max-w-sm mx-auto">
          Looks like this page packed up and moved away. The URL you visited
          doesn&apos;t exist or may have been removed.
        </p>

        {/* Actions */}
        <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
          <button
            type="button"
            onClick={() => router.back()}
            className="btn-secondary gap-2"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              className="w-4 h-4"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M17 10a.75.75 0 0 1-.75.75H5.612l4.158 3.96a.75.75 0 1 1-1.04 1.08l-5.5-5.25a.75.75 0 0 1 0-1.08l5.5-5.25a.75.75 0 1 1 1.04 1.08L5.612 9.25H16.25A.75.75 0 0 1 17 10Z"
                clipRule="evenodd"
              />
            </svg>
            Go Back
          </button>
          <Link href="/" className="btn-primary gap-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              className="w-4 h-4"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M9.293 2.293a1 1 0 0 1 1.414 0l7 7A1 1 0 0 1 17 11h-1v6a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1v-3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-6H3a1 1 0 0 1-.707-1.707l7-7Z"
                clipRule="evenodd"
              />
            </svg>
            Back to Home
          </Link>
        </div>

        {/* Suggestions */}
        <div className="mt-12 rounded-2xl border border-slate-200 bg-white p-6 text-left shadow-card">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-4">
            You might be looking for
          </p>
          <nav className="space-y-1" aria-label="Suggested pages">
            {[
              {
                href: "/browse-houses",
                label: "Browse Houses",
                description: "Explore thousands of verified listings",
                icon: "🔍",
              },
              {
                href: "/post-house",
                label: "Post a House",
                description: "List your property in minutes",
                icon: "🏠",
              },
              {
                href: "/dashboard",
                label: "My Dashboard",
                description: "Manage your listings and account",
                icon: "📊",
              },
            ].map(({ href, label, description, icon }) => (
              <Link
                key={href}
                href={href}
                className="flex items-center gap-4 rounded-xl px-4 py-3 hover:bg-slate-50 transition-colors duration-150 group"
              >
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-xl group-hover:bg-primary-100 transition-colors"
                  role="img"
                  aria-hidden="true"
                >
                  {icon}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-slate-800 group-hover:text-primary-700 transition-colors">
                    {label}
                  </p>
                  <p className="text-xs text-slate-400 mt-0.5 truncate">
                    {description}
                  </p>
                </div>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 16 16"
                  fill="currentColor"
                  className="w-4 h-4 text-slate-300 group-hover:text-primary-400 transition-colors shrink-0"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M6.22 4.22a.75.75 0 0 1 1.06 0l3.25 3.25a.75.75 0 0 1 0 1.06l-3.25 3.25a.75.75 0 0 1-1.06-1.06L9.19 8 6.22 5.03a.75.75 0 0 1 0-1.06Z"
                    clipRule="evenodd"
                  />
                </svg>
              </Link>
            ))}
          </nav>
        </div>

        {/* Help link */}
        <p className="mt-8 text-xs text-slate-400">
          Still lost?{" "}
          <a
            href="mailto:support@housemarket.com"
            className="font-semibold text-primary-600 hover:underline"
          >
            Contact support
          </a>{" "}
          and we&apos;ll help you find your way.
        </p>
      </div>
    </div>
  );
}
