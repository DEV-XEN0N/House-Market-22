"use client";

import { useUser } from "@clerk/nextjs";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  fetchListingsByUser,
  fetchInterestsByUser,
  type Listing,
  type Interest,
} from "@/lib/supabase";

// ── Helpers ────────────────────────────────────────────────────────────────────
function formatPrice(price: number, priceType: "sale" | "rent" | null): string {
  const formatted =
    price >= 1_000_000
      ? `₦${(price / 1_000_000).toFixed(1)}M`
      : price >= 1_000
        ? `₦${(price / 1_000).toFixed(price % 1_000 === 0 ? 0 : 1)}k`
        : `₦${price.toLocaleString()}`;
  return priceType === "rent" ? `${formatted}/mo` : formatted;
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-NG", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

// ── Skeleton ───────────────────────────────────────────────────────────────────
function Skeleton() {
  return (
    <div className="min-h-screen bg-slate-50 animate-pulse">
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center gap-4">
            <div className="h-14 w-14 rounded-2xl bg-slate-200" />
            <div className="space-y-2">
              <div className="h-3 w-24 rounded-full bg-slate-200" />
              <div className="h-6 w-48 rounded-lg bg-slate-200" />
              <div className="h-3 w-36 rounded-full bg-slate-200" />
            </div>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-32 rounded-2xl bg-slate-200" />
          ))}
        </div>
        <div className="h-64 rounded-2xl bg-slate-200" />
        <div className="h-96 rounded-2xl bg-slate-200" />
      </div>
    </div>
  );
}

// ── Stat Card ──────────────────────────────────────────────────────────────────
interface StatCardProps {
  label: string;
  value: string | number;
  sub?: string;
  color: string;
  icon: React.ReactNode;
}

function StatCard({ label, value, sub, color, icon }: StatCardProps) {
  return (
    <div className="rounded-2xl bg-white border border-slate-100 shadow-sm p-5 flex flex-col gap-3">
      <div
        className={`flex h-11 w-11 items-center justify-center rounded-xl ${color}`}
      >
        {icon}
      </div>
      <div>
        <p className="text-2xl font-extrabold text-slate-900">{value}</p>
        <p className="text-sm text-slate-500 mt-0.5">{label}</p>
        {sub && <p className="text-xs text-slate-400 mt-0.5">{sub}</p>}
      </div>
    </div>
  );
}

// ── Interest Card ──────────────────────────────────────────────────────────────
function InterestCard({ interest }: { interest: Interest }) {
  return (
    <div className="rounded-xl border border-slate-100 bg-white p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:shadow-sm transition-shadow duration-150">
      {/* Student info */}
      <div className="flex items-center gap-4 min-w-0">
        {/* Avatar initial */}
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary-100 text-primary-700 text-base font-bold uppercase">
          {interest.student_name.charAt(0)}
        </div>
        <div className="min-w-0">
          <p className="text-sm font-bold text-slate-900 truncate">
            {interest.student_name}
          </p>
          <a
            href={`tel:${interest.student_phone}`}
            className="inline-flex items-center gap-1.5 mt-0.5 text-sm font-semibold text-primary-600 hover:text-primary-800 transition-colors"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 16 16"
              fill="currentColor"
              className="w-3.5 h-3.5 shrink-0"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M2 2.5A1.5 1.5 0 0 1 3.5 1h1.148a1.5 1.5 0 0 1 1.465 1.175l.716 3.223a1.5 1.5 0 0 1-1.052 1.767l-.933.267c-.41.117-.643.555-.48.95a11.542 11.542 0 0 0 6.254 6.254c.395.163.833-.07.95-.48l.267-.933a1.5 1.5 0 0 1 1.767-1.052l3.223.716A1.5 1.5 0 0 1 15 15.352V16.5a1.5 1.5 0 0 1-1.5 1.5H12c-1.149 0-2.263-.15-3.326-.43A13.022 13.022 0 0 1 .43 9.326 13.019 13.019 0 0 1 0 6V4.5A1.5 1.5 0 0 1 1.5 3h.5Z"
                clipRule="evenodd"
              />
            </svg>
            {interest.student_phone}
          </a>
        </div>
      </div>

      {/* Listing info */}
      <div className="flex flex-col items-start sm:items-end gap-1 shrink-0">
        {interest.listings?.title && (
          <p className="text-xs font-semibold text-slate-700 truncate max-w-[200px]">
            {interest.listings.title}
          </p>
        )}
        {interest.listings && (
          <p className="text-xs text-primary-600 font-bold">
            {formatPrice(
              interest.listings.price,
              interest.listings.price_type ?? null,
            )}
          </p>
        )}
        <p className="text-xs text-slate-400">
          {formatDate(interest.created_at)}
        </p>
      </div>
    </div>
  );
}

// ── Listing Row ────────────────────────────────────────────────────────────────
function ListingRow({ listing }: { listing: Listing }) {
  return (
    <div className="flex items-center gap-4 py-3 px-4 rounded-xl hover:bg-slate-50 transition-colors duration-150">
      {/* Thumbnail */}
      <div className="relative h-12 w-12 shrink-0 rounded-xl overflow-hidden bg-slate-100">
        {listing.image_url ? (
          <Image
            src={listing.image_url}
            alt={listing.title}
            fill
            className="object-cover"
            sizes="48px"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              className="w-6 h-6 text-slate-300"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M9.293 2.293a1 1 0 0 1 1.414 0l7 7A1 1 0 0 1 17 11h-1v6a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1v-3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-6H3a1 1 0 0 1-.707-1.707l7-7Z"
                clipRule="evenodd"
              />
            </svg>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-slate-900 truncate">
          {listing.title}
        </p>
        <p className="text-xs text-slate-400 truncate mt-0.5">
          {listing.location ?? "—"} · {listing.type ?? "Property"}
        </p>
      </div>

      {/* Price */}
      <div className="text-right shrink-0">
        <p className="text-sm font-bold text-primary-700">
          {formatPrice(listing.price, listing.price_type ?? null)}
        </p>
        <span
          className={[
            "inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-bold mt-0.5",
            listing.price_type === "rent"
              ? "bg-sky-100 text-sky-700"
              : "bg-accent-100 text-accent-700",
          ].join(" ")}
        >
          {listing.price_type === "rent" ? "Rent" : "Sale"}
        </span>
      </div>

      {/* View button */}
      <Link
        href={`/browse-houses/${listing.id}`}
        className="shrink-0 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 hover:text-primary-600 transition-colors duration-150"
      >
        View
      </Link>
    </div>
  );
}

// ── Page ───────────────────────────────────────────────────────────────────────
export default function DashboardPage() {
  const { user, isLoaded } = useUser();

  const [listings, setListings] = useState<Listing[]>([]);
  const [interests, setInterests] = useState<Interest[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isLoaded || !user) return;

    const loadData = async () => {
      setLoading(true);
      setError(null);

      try {
        const [userListings, userInterests] = await Promise.all([
          fetchListingsByUser(user.id),
          fetchInterestsByUser(user.id),
        ]);
        setListings(userListings);
        setInterests(userInterests);
      } catch (err) {
        setError("Failed to load dashboard data. Please try again.");
        console.error("[Dashboard] load error:", err);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [isLoaded, user]);

  // ── States ───────────────────────────────────────────────────────────────────
  if (!isLoaded || loading) return <Skeleton />;

  if (error) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center rounded-2xl bg-white border border-rose-100 shadow-sm p-8">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-rose-100">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              className="h-7 w-7 text-rose-500"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Zm-8-5a.75.75 0 0 1 .75.75v4.5a.75.75 0 0 1-1.5 0v-4.5A.75.75 0 0 1 10 5Zm0 10a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <h2 className="text-xl font-bold text-slate-900">Dashboard Error</h2>
          <p className="mt-2 text-sm text-slate-500">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-primary-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  // ── Derived stats ────────────────────────────────────────────────────────────
  const totalListings = listings.length;
  const forSale = listings.filter((l) => l.price_type === "sale").length;
  const forRent = listings.filter((l) => l.price_type === "rent").length;
  const totalInterests = interests.length;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* ── Page Header ───────────────────────────────────────────── */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            {/* Greeting */}
            <div className="flex items-center gap-4">
              {user?.imageUrl ? (
                <img
                  src={user.imageUrl}
                  alt={user.fullName ?? "User avatar"}
                  className="h-14 w-14 rounded-2xl object-cover ring-2 ring-primary-100 shadow-sm"
                />
              ) : (
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-600 text-white text-xl font-bold ring-2 ring-primary-100">
                  {user?.firstName?.[0] ?? "U"}
                </div>
              )}
              <div>
                <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">
                  Welcome back
                </p>
                <h1 className="text-2xl font-extrabold text-slate-900">
                  {user?.fullName ?? user?.username ?? "User"} 👋
                </h1>
                <p className="text-sm text-slate-500 mt-0.5">
                  {user?.primaryEmailAddress?.emailAddress}
                </p>
              </div>
            </div>

            {/* CTA */}
            <Link
              href="/post-house"
              className="inline-flex items-center gap-2 rounded-lg bg-accent-500 px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-accent-600 transition-colors duration-200 self-start sm:self-auto"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="w-4 h-4"
                aria-hidden="true"
              >
                <path d="M10.75 4.75a.75.75 0 0 0-1.5 0v4.5h-4.5a.75.75 0 0 0 0 1.5h4.5v4.5a.75.75 0 0 0 1.5 0v-4.5h4.5a.75.75 0 0 0 0-1.5h-4.5v-4.5Z" />
              </svg>
              Post a New House
            </Link>
          </div>
        </div>
      </div>

      {/* ── Body ──────────────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* ── Stats ───────────────────────────────────────────────── */}
        <section aria-label="Account statistics">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard
              label="Total Listings"
              value={totalListings}
              sub="properties you own"
              color="bg-primary-50 text-primary-600"
              icon={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="w-5 h-5"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M9.293 2.293a1 1 0 0 1 1.414 0l7 7A1 1 0 0 1 17 11h-1v6a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1v-3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-6H3a1 1 0 0 1-.707-1.707l7-7Z"
                    clipRule="evenodd"
                  />
                </svg>
              }
            />
            <StatCard
              label="For Sale"
              value={forSale}
              sub={`of ${totalListings} listings`}
              color="bg-accent-50 text-accent-600"
              icon={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="w-5 h-5"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.5 17a4.5 4.5 0 0 1-1.44-8.765 4.5 4.5 0 0 1 8.302-3.046 3.5 3.5 0 0 1 4.504 4.272A4 4 0 0 1 15 17H5.5Zm3.75-2.75a.75.75 0 0 0 1.5 0V9.66l1.95 2.1a.75.75 0 1 0 1.1-1.02l-3.25-3.5a.75.75 0 0 0-1.1 0l-3.25 3.5a.75.75 0 1 0 1.1 1.02l1.95-2.1v4.59Z"
                    clipRule="evenodd"
                  />
                </svg>
              }
            />
            <StatCard
              label="For Rent"
              value={forRent}
              sub={`of ${totalListings} listings`}
              color="bg-sky-50 text-sky-600"
              icon={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="w-5 h-5"
                  aria-hidden="true"
                >
                  <path d="M10.75 10.818v2.614A3.13 3.13 0 0 0 11.888 13c.482-.315.612-.648.612-.875 0-.227-.13-.56-.612-.875a3.13 3.13 0 0 0-1.138-.432ZM8.33 8.62c.053.055.115.11.184.164.208.16.46.284.736.363V6.603a2.45 2.45 0 0 0-.35.13c-.14.065-.27.143-.386.233-.377.292-.514.627-.514.909 0 .184.058.39.33.615Z" />
                  <path
                    fillRule="evenodd"
                    d="M9.75 17.25a7.5 7.5 0 1 0 0-15 7.5 7.5 0 0 0 0 15Zm.75-12.75a.75.75 0 0 0-1.5 0v.538a3.135 3.135 0 0 0-1.99 1.855c-.24.668-.17 1.448.31 2.025.25.301.553.54.881.738V13c-.508-.083-.931-.345-1.17-.687a.75.75 0 1 0-1.22.874A3.633 3.633 0 0 0 9 14.458v.542a.75.75 0 0 0 1.5 0v-.572a3.633 3.633 0 0 0 2.43-1.9c.23-.614.16-1.377-.27-1.96a4.132 4.132 0 0 0-1.16-.992V7.65c.323.068.6.204.796.382a.75.75 0 0 0 1.048-1.074 3.535 3.535 0 0 0-1.844-.952V4.5Z"
                    clipRule="evenodd"
                  />
                </svg>
              }
            />
            <StatCard
              label="Total Interests"
              value={totalInterests}
              sub="student enquiries"
              color="bg-emerald-50 text-emerald-600"
              icon={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="w-5 h-5"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 2c-2.236 0-4.43.18-6.57.524C1.993 2.755 1 4.014 1 5.426v5.148c0 1.413.993 2.67 2.43 2.902 1.168.188 2.352.327 3.55.414.28.02.521.18.642.413l1.713 3.293a.75.75 0 0 0 1.33 0l1.713-3.293a.651.651 0 0 1 .642-.413 41.102 41.102 0 0 0 3.55-.414c1.437-.231 2.43-1.49 2.43-2.902V5.426c0-1.413-.993-2.67-2.43-2.902A41.289 41.289 0 0 0 10 2ZM6.75 6a.75.75 0 0 0 0 1.5h6.5a.75.75 0 0 0 0-1.5h-6.5Zm0 2.5a.75.75 0 0 0 0 1.5h3.5a.75.75 0 0 0 0-1.5h-3.5Z"
                    clipRule="evenodd"
                  />
                </svg>
              }
            />
          </div>
        </section>

        {/* ── My Listings ──────────────────────────────────────────── */}
        <section aria-labelledby="listings-heading">
          <div className="rounded-2xl bg-white border border-slate-100 shadow-sm overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between px-5 sm:px-6 pt-5 pb-4 border-b border-slate-100">
              <div>
                <h2
                  id="listings-heading"
                  className="text-base font-bold text-slate-900"
                >
                  My Listings
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  {totalListings}{" "}
                  {totalListings === 1 ? "property" : "properties"} you have
                  posted
                </p>
              </div>
              <Link
                href="/post-house"
                className="inline-flex items-center gap-1.5 rounded-lg bg-primary-50 px-3 py-1.5 text-xs font-semibold text-primary-700 hover:bg-primary-100 transition-colors"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 16 16"
                  fill="currentColor"
                  className="w-3.5 h-3.5"
                  aria-hidden="true"
                >
                  <path d="M8.75 3.75a.75.75 0 0 0-1.5 0v3.5h-3.5a.75.75 0 0 0 0 1.5h3.5v3.5a.75.75 0 0 0 1.5 0v-3.5h3.5a.75.75 0 0 0 0-1.5h-3.5v-3.5Z" />
                </svg>
                Add Listing
              </Link>
            </div>

            {/* List */}
            <div className="p-3 space-y-1">
              {listings.length > 0 ? (
                listings.map((listing) => (
                  <ListingRow key={listing.id} listing={listing} />
                ))
              ) : (
                <div className="flex flex-col items-center justify-center py-14 text-center px-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 mb-4">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="w-8 h-8 text-slate-300"
                      aria-hidden="true"
                    >
                      <path d="M11.47 3.841a.75.75 0 0 1 1.06 0l8.69 8.69a.75.75 0 1 0 1.06-1.061l-8.689-8.69a2.25 2.25 0 0 0-3.182 0l-8.69 8.69a.75.75 0 1 0 1.061 1.06l8.69-8.689Z" />
                      <path d="m12 5.432 8.159 8.159c.03.03.06.058.091.086v6.198c0 1.035-.84 1.875-1.875 1.875H15a.75.75 0 0 1-.75-.75v-4.5a.75.75 0 0 0-.75-.75h-3a.75.75 0 0 0-.75.75V21a.75.75 0 0 1-.75.75H5.625a1.875 1.875 0 0 1-1.875-1.875v-6.198a2.29 2.29 0 0 0 .091-.086L12 5.432Z" />
                    </svg>
                  </div>
                  <p className="text-base font-semibold text-slate-700">
                    No listings yet
                  </p>
                  <p className="mt-1 text-sm text-slate-400 max-w-xs">
                    You haven&apos;t posted any properties. Create your first
                    listing to get started.
                  </p>
                  <Link
                    href="/post-house"
                    className="mt-5 inline-flex items-center gap-2 rounded-lg bg-primary-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-700 transition-colors"
                  >
                    Post Your First House
                  </Link>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* ── Student Interests ─────────────────────────────────────── */}
        <section aria-labelledby="interests-heading">
          <div className="rounded-2xl bg-white border border-slate-100 shadow-sm overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between px-5 sm:px-6 pt-5 pb-4 border-b border-slate-100">
              <div>
                <h2
                  id="interests-heading"
                  className="text-base font-bold text-slate-900"
                >
                  Student Interests
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Students who submitted enquiries on your listings
                </p>
              </div>
              {/* Badge */}
              {totalInterests > 0 && (
                <span className="inline-flex items-center justify-center rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">
                  {totalInterests}{" "}
                  {totalInterests === 1 ? "enquiry" : "enquiries"}
                </span>
              )}
            </div>

            {/* Interest list */}
            <div className="p-4 space-y-3">
              {interests.length > 0 ? (
                interests.map((interest) => (
                  <InterestCard key={interest.id} interest={interest} />
                ))
              ) : (
                <div className="flex flex-col items-center justify-center py-14 text-center px-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 mb-4">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      className="w-8 h-8 text-slate-300"
                      aria-hidden="true"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 2c-2.236 0-4.43.18-6.57.524C1.993 2.755 1 4.014 1 5.426v5.148c0 1.413.993 2.67 2.43 2.902 1.168.188 2.352.327 3.55.414.28.02.521.18.642.413l1.713 3.293a.75.75 0 0 0 1.33 0l1.713-3.293a.651.651 0 0 1 .642-.413 41.102 41.102 0 0 0 3.55-.414c1.437-.231 2.43-1.49 2.43-2.902V5.426c0-1.413-.993-2.67-2.43-2.902A41.289 41.289 0 0 0 10 2ZM6.75 6a.75.75 0 0 0 0 1.5h6.5a.75.75 0 0 0 0-1.5h-6.5Zm0 2.5a.75.75 0 0 0 0 1.5h3.5a.75.75 0 0 0 0-1.5h-3.5Z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <p className="text-base font-semibold text-slate-700">
                    No interests yet
                  </p>
                  <p className="mt-1 text-sm text-slate-400 max-w-xs">
                    When students express interest in your listings, their name
                    and phone number will appear here.
                  </p>
                </div>
              )}
            </div>

            {/* Footer hint */}
            {interests.length > 0 && (
              <div className="border-t border-slate-100 px-5 py-3 bg-slate-50">
                <p className="text-xs text-slate-500 flex items-center gap-1.5">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 16 16"
                    fill="currentColor"
                    className="w-3.5 h-3.5 text-primary-400 shrink-0"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M15 8A7 7 0 1 1 1 8a7 7 0 0 1 14 0ZM9 5a1 1 0 1 1-2 0 1 1 0 0 1 2 0ZM6.75 8a.75.75 0 0 0 0 1.5h.75v1.75a.75.75 0 0 0 1.5 0v-2.5A.75.75 0 0 0 8.25 8h-1.5Z"
                      clipRule="evenodd"
                    />
                  </svg>
                  Click a phone number to call the student directly from your
                  device.
                </p>
              </div>
            )}
          </div>
        </section>

        {/* ── Quick Links ───────────────────────────────────────────── */}
        <section aria-label="Quick links">
          <div className="rounded-2xl bg-white border border-slate-100 shadow-sm p-5">
            <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wide mb-4">
              Quick Links
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { href: "/post-house", label: "Post a House", emoji: "🏠" },
                {
                  href: "/browse-houses",
                  label: "Browse Listings",
                  emoji: "🔍",
                },
                { href: "/sign-in", label: "Account Settings", emoji: "⚙️" },
                { href: "/", label: "Back to Home", emoji: "🏡" },
              ].map(({ href, label, emoji }) => (
                <Link
                  key={href}
                  href={href}
                  className="flex flex-col items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 p-4 text-center hover:border-primary-200 hover:bg-primary-50 transition-colors duration-150 group"
                >
                  <span className="text-2xl" role="img" aria-hidden="true">
                    {emoji}
                  </span>
                  <span className="text-xs font-semibold text-slate-600 group-hover:text-primary-700 transition-colors">
                    {label}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
