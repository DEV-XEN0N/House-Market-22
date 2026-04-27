"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function DashboardError({ error, reset }: ErrorProps) {
  const router = useRouter();

  useEffect(() => {
    console.error("[DashboardError]", error);
  }, [error]);

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4 py-16">
      <div className="max-w-lg w-full text-center">

        {/* Illustration */}
        <div className="relative mx-auto mb-8 flex h-44 w-44 items-center justify-center">
          <div className="absolute inset-0 rounded-full bg-rose-50 animate-pulse" />
          <div className="relative flex flex-col items-center gap-2">
            <span className="text-6xl select-none" role="img" aria-label="Dashboard error">
              📊
            </span>
            <span className="inline-flex items-center justify-center rounded-full bg-rose-100 px-3 py-1 text-xs font-bold text-rose-600 ring-1 ring-rose-200">
              Dashboard unavailable
            </span>
          </div>
        </div>

        {/* Heading */}
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
          Dashboard Failed to Load
        </h1>
        <p className="mt-3 text-slate-500 leading-relaxed max-w-sm mx-auto">
          We couldn&apos;t load your dashboard. This might be a temporary issue —
          try again or come back in a moment.
        </p>

        {/* Error detail */}
        {error.message && (
          <div className="mt-5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-left">
            <p className="text-xs font-semibold text-rose-700 mb-1">
              Error details:
            </p>
            <p className="text-xs font-mono text-rose-600 break-all leading-relaxed">
              {error.message}
            </p>
          </div>
        )}

        {error.digest && (
          <div className="mt-3 inline-flex items-center gap-2 rounded-lg bg-slate-100 px-4 py-2 text-xs font-mono text-slate-500">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 16 16"
              fill="currentColor"
              className="w-3.5 h-3.5 text-slate-400 shrink-0"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M15 8A7 7 0 1 1 1 8a7 7 0 0 1 14 0ZM9 5a1 1 0 1 1-2 0 1 1 0 0 1 2 0ZM6.75 8a.75.75 0 0 0 0 1.5h.75v1.75a.75.75 0 0 0 1.5 0v-2.5A.75.75 0 0 0 8.25 8h-1.5Z"
                clipRule="evenodd"
              />
            </svg>
            Error ID: {error.digest}
          </div>
        )}

        {/* Actions */}
        <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
          {/* Retry */}
          <button
            type="button"
            onClick={reset}
            className="btn-primary gap-2"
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
                d="M15.312 11.424a5.5 5.5 0 0 1-9.201 2.466l-.312-.311h2.433a.75.75 0 0 0 0-1.5H3.989a.75.75 0 0 0-.75.75v4.242a.75.75 0 0 0 1.5 0v-2.43l.31.31a7 7 0 0 0 11.712-3.138.75.75 0 0 0-1.449-.39Zm1.23-3.723a.75.75 0 0 0 .219-.53V2.929a.75.75 0 0 0-1.5 0V5.36l-.31-.31A7 7 0 0 0 3.239 8.188a.75.75 0 1 0 1.448.389A5.5 5.5 0 0 1 13.89 6.11l.311.31h-2.432a.75.75 0 0 0 0 1.5h4.243a.75.75 0 0 0 .53-.219Z"
                clipRule="evenodd"
              />
            </svg>
            Try Again
          </button>

          {/* Go Back */}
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

          {/* Home */}
          <Link href="/" className="btn-secondary gap-2">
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
            Home
          </Link>
        </div>

        {/* Divider + Alternative navigation */}
        <div className="mt-10 border-t border-slate-200 pt-8">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-4">
            While you wait, try these
          </p>
          <nav
            className="flex flex-col sm:flex-row gap-3 justify-center"
            aria-label="Alternative dashboard pages"
          >
            <Link
              href="/browse-houses"
              className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 hover:border-primary-300 hover:bg-primary-50 transition-colors duration-150 group"
            >
              <span className="text-xl" role="img" aria-hidden="true">🔍</span>
              <div className="text-left">
                <p className="text-sm font-semibold text-slate-800 group-hover:text-primary-700 transition-colors">
                  Browse Houses
                </p>
                <p className="text-xs text-slate-400">Explore listings</p>
              </div>
            </Link>
            <Link
              href="/post-house"
              className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 hover:border-primary-300 hover:bg-primary-50 transition-colors duration-150 group"
            >
              <span className="text-xl" role="img" aria-hidden="true">🏠</span>
              <div className="text-left">
                <p className="text-sm font-semibold text-slate-800 group-hover:text-primary-700 transition-colors">
                  Post a House
                </p>
                <p className="text-xs text-slate-400">Create a new listing</p>
              </div>
            </Link>
          </nav>
        </div>

        {/* Sign out suggestion */}
        <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3">
          <p className="text-xs text-amber-700 leading-relaxed">
            <span className="font-semibold">Tip:</span> If this error persists,
            try signing out and signing back in. Your session may have expired.
          </p>
        </div>

        {/* Support */}
        <p className="mt-8 text-xs text-slate-400">
          Still having trouble?{" "}
          <a
            href="mailto:support@housemarket.com"
            className="font-semibold text-primary-600 hover:underline"
          >
            Contact support
          </a>
          {error.digest && (
            <>
              {" "}and quote Error ID{" "}
              <span className="font-mono font-bold">{error.digest}</span>
            </>
          )}
          .
        </p>
      </div>
    </div>
  );
}
