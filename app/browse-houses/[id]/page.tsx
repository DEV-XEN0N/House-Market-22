"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { fetchListingById, type Listing, getPublicUrl } from "@/lib/supabase";
import InterestForm from "@/components/InterestForm";

interface PageProps {
  params: { id: string };
}

// ── Posted success banner ──────────────────────────────────────────────────────
function PostedBanner({ onDismiss }: { onDismiss: () => void }) {
  return (
    <div
      role="alert"
      className="mb-6 flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-4"
    >
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-100">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          fill="currentColor"
          className="h-5 w-5 text-emerald-600"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z"
            clipRule="evenodd"
          />
        </svg>
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-bold text-emerald-800">
          🎉 Your listing is now live!
        </p>
        <p className="mt-0.5 text-sm text-emerald-700">
          Your property has been published and is immediately visible to
          everyone on Browse Houses and your Dashboard.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <Link
            href="/browse-houses"
            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700 transition-colors"
          >
            View All Listings
          </Link>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-300 bg-white px-3 py-1.5 text-xs font-semibold text-emerald-700 hover:bg-emerald-50 transition-colors"
          >
            Go to Dashboard
          </Link>
        </div>
      </div>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss"
        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-emerald-500 hover:bg-emerald-100 transition-colors"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 16 16"
          fill="currentColor"
          className="h-4 w-4"
          aria-hidden="true"
        >
          <path d="M5.28 4.22a.75.75 0 0 0-1.06 1.06L6.94 8l-2.72 2.72a.75.75 0 1 0 1.06 1.06L8 9.06l2.72 2.72a.75.75 0 1 0 1.06-1.06L9.06 8l2.72-2.72a.75.75 0 0 0-1.06-1.06L8 6.94 5.28 4.22Z" />
        </svg>
      </button>
    </div>
  );
}

export default function ListingDetailPage({ params }: PageProps) {
  const searchParams = useSearchParams();
  const justPosted = searchParams.get("posted") === "1";
  const [listing, setListing] = useState<Listing | null>(null);
  const [loading, setLoading] = useState(true);
  const [showBanner, setShowBanner] = useState(justPosted);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);

  // 1. Compute all image URLs once
  const allImageUrls = useMemo(() => {
    if (!listing) return [];
    // Combine the 'images' array and the single 'image_url' (if it's not already in the array)
    const paths = [...(listing.images || [])];
    if (listing.image_url && !paths.includes(listing.image_url)) {
      paths.unshift(listing.image_url);
    }
    return paths.map((path) => getPublicUrl(path));
  }, [listing]);

  useEffect(() => {
    async function loadListing() {
      try {
        setLoading(true);
        const data = await fetchListingById(params.id);
        setListing(data);
      } catch (error) {
        console.error("Failed to fetch:", error);
      } finally {
        setLoading(false);
      }
    }
    loadListing();
  }, [params.id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 animate-pulse">
        <div className="bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 py-4 max-w-7xl mx-auto">
          <div className="h-3 w-64 rounded-full bg-slate-200" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col xl:flex-row gap-8">
          <div className="flex-1 space-y-6">
            <div className="h-96 rounded-2xl bg-slate-200" />
            <div className="h-40 rounded-2xl bg-slate-200" />
            <div className="h-32 rounded-2xl bg-slate-200" />
          </div>
          <div className="w-full xl:w-96 shrink-0">
            <div className="h-80 rounded-2xl bg-slate-200" />
          </div>
        </div>
      </div>
    );
  }

  if (!listing) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center rounded-2xl bg-white border border-slate-200 shadow-sm p-10">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-slate-100">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-9 w-9 text-slate-300"
              aria-hidden="true"
            >
              <path d="M11.47 3.841a.75.75 0 0 1 1.06 0l8.69 8.69a.75.75 0 1 0 1.06-1.061l-8.689-8.69a2.25 2.25 0 0 0-3.182 0l-8.69 8.69a.75.75 0 1 0 1.061 1.06l8.69-8.689Z" />
              <path d="m12 5.432 8.159 8.159c.03.03.06.058.091.086v6.198c0 1.035-.84 1.875-1.875 1.875H15a.75.75 0 0 1-.75-.75v-4.5a.75.75 0 0 0-.75-.75h-3a.75.75 0 0 0-.75.75V21a.75.75 0 0 1-.75.75H5.625a1.875 1.875 0 0 1-1.875-1.875v-6.198a2.29 2.29 0 0 0 .091-.086L12 5.432Z" />
            </svg>
          </div>
          <h2 className="text-xl font-bold text-slate-900">
            Listing Not Found
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            This listing may have been removed or the link is incorrect.
          </p>
          <Link
            href="/browse-houses"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-primary-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-700 transition-colors"
          >
            Back to Browse Houses
          </Link>
        </div>
      </div>
    );
  }

  const formattedPrice = new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(listing.price);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* ── Breadcrumb ─────────────────────────────────────────────── */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav
            className="flex items-center gap-2 text-xs text-slate-500"
            aria-label="Breadcrumb"
          >
            <Link href="/" className="hover:text-primary-600 transition-colors">
              Home
            </Link>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 16 16"
              fill="currentColor"
              className="w-3 h-3"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M6.22 4.22a.75.75 0 0 1 1.06 0l3.25 3.25a.75.75 0 0 1 0 1.06l-3.25 3.25a.75.75 0 0 1-1.06-1.06L9.19 8 6.22 5.03a.75.75 0 0 1 0-1.06Z"
                clipRule="evenodd"
              />
            </svg>
            <Link
              href="/browse-houses"
              className="hover:text-primary-600 transition-colors"
            >
              Browse Houses
            </Link>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 16 16"
              fill="currentColor"
              className="w-3 h-3"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M6.22 4.22a.75.75 0 0 1 1.06 0l3.25 3.25a.75.75 0 0 1 0 1.06l-3.25 3.25a.75.75 0 0 1-1.06-1.06L9.19 8 6.22 5.03a.75.75 0 0 1 0-1.06Z"
                clipRule="evenodd"
              />
            </svg>
            <span className="font-medium text-slate-700 truncate max-w-[200px]">
              {listing.title}
            </span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Success banner shown when redirected from post-house */}
        {showBanner && <PostedBanner onDismiss={() => setShowBanner(false)} />}

        <div className="flex flex-col xl:flex-row gap-8">
          {/* Hero Image Section */}
          <div className="grid grid-cols-1 w-full gap-4 h-[400px] md:h-[500px]">
            {/* 1. Large Main Image Display */}
            <div className="relative md:col-span-2 h-full rounded-2xl overflow-hidden bg-slate-200 group">
              {allImageUrls.length > 0 ? (
                <Image
                  src={allImageUrls[selectedImageIndex]}
                  alt={listing.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  priority
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center text-slate-400">
                  No images available
                </div>
              )}

              {/* Overlay Badges */}
              <div className="absolute top-4 left-4 flex gap-2">
                {listing.price_type && (
                  <span className="rounded-full bg-orange-500 backdrop-blur-md px-3 py-1 text-[10px] font-bold text-white uppercase tracking-wider">
                    For {listing.price_type}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* 2. Sidebar Thumbnail Grid */}
          {allImageUrls.length > 0 && (
            <div className="flex gap-3 h-20 w-full" role="listbox">
              {(() => {
                const remainingCount = allImageUrls.length - 4; // Calculated once
                return allImageUrls.slice(0, 4).map((url, index) => {
                  const isSelected = selectedImageIndex === index;
                  return (
                    <button // Better for accessibility than a div with onClick
                      key={index}
                      type="button"
                      aria-selected={isSelected}
                      className={`relative flex-1 h-full rounded-xl overflow-hidden transition-all duration-300 ${
                        isSelected
                          ? "ring-2 ring-primary-600 ring-offset-2"
                          : "opacity-70 hover:opacity-100"
                      }`}
                      onClick={() => setSelectedImageIndex(index)}
                    >
                      <Image
                        src={url}
                        alt="" // Decorative since we have context
                        fill
                        sizes="100px" // Optimization: load small versions
                        className="object-cover"
                      />
                      {index === 3 && remainingCount > 0 ? (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation(); // Prevent the parent button's onClick from firing
                            setIsGalleryOpen(true);
                          }}
                          className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center text-white hover:bg-black/40 transition-colors"
                        >
                          <span className="text-sm font-bold">
                            +{remainingCount}
                          </span>
                          <span className="text-[10px] uppercase">
                            View All
                          </span>
                        </button>
                      ) : null}
                    </button>
                  );
                });
              })()}
            </div>
          )}

          {/*/////////////////////////////////////////////////////////*/}

          {/* ── Full Gallery Modal ────────────────────────────────────────── */}
          {isGalleryOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 md:p-10">
              <div
                className="relative w-full max-w-5xl max-h-full overflow-y-auto rounded-2xl bg-slate-900 p-6 shadow-2xl
                [&::-webkit-scrollbar]:w-1
                [&::-webkit-scrollbar-track]:bg-transparent
                [&::-webkit-scrollbar-thumb]:bg-slate-600
                [&::-webkit-scrollbar-thumb]:rounded-full"
              >
                {/* Header */}
                <div className="sticky -top-4 z-10 flex items-center justify-between border-b border-slate-800 bg-slate-900 pb-4">
                  <h2 className="text-xl font-bold text-white">
                    Property Images
                  </h2>
                  <button
                    onClick={() => setIsGalleryOpen(false)}
                    className="rounded-full bg-slate-800 p-2 text-slate-400 hover:text-white transition-colors"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={2}
                      stroke="currentColor"
                      className="w-6 h-6"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </button>
                </div>

                {/* Grid of All Images */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {allImageUrls.map((url, idx) => (
                    <div
                      key={idx}
                      className="relative aspect-video rounded-lg overflow-hidden cursor-pointer hover:ring-2 ring-primary-500 transition-all"
                      onClick={() => {
                        setSelectedImageIndex(idx);
                        setIsGalleryOpen(false);
                      }}
                    >
                      <Image
                        src={url}
                        alt={`Property image ${idx + 1}`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/*/////////////////////////////////////////////////////////*/}
          {/* ── Left Column — Listing Details ───────────────────────── */}
          <div className="flex-1 min-w-0 space-y-6">
            {/* Title + Price Card */}
            <div className="rounded-2xl bg-white border border-slate-100 shadow-sm p-6">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                <div className="flex-1 min-w-0">
                  {listing.type && (
                    <span className="inline-flex items-center rounded-full bg-primary-50 px-2.5 py-0.5 text-xs font-semibold text-primary-700 ring-1 ring-primary-100 mb-2">
                      {listing.type}
                    </span>
                  )}
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
                    {listing.title}
                  </h1>
                  {listing.location && (
                    <p className="mt-2 flex items-center gap-1.5 text-sm text-slate-500">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        className="w-4 h-4 text-primary-400 shrink-0"
                        aria-hidden="true"
                      >
                        <path
                          fillRule="evenodd"
                          d="M9.69 18.933l.003.001C9.89 19.02 10 19 10 19s.11.02.308-.066l.002-.001.006-.003.018-.008a5.741 5.741 0 0 0 .281-.14c.186-.096.446-.24.757-.433.62-.384 1.445-.966 2.274-1.765C15.302 14.988 17 12.493 17 9A7 7 0 1 0 3 9c0 3.492 1.698 5.988 3.355 7.584a13.731 13.731 0 0 0 2.273 1.765 11.842 11.842 0 0 0 .976.544l.062.029.018.008.006.003ZM10 11.25a2.25 2.25 0 1 0 0-4.5 2.25 2.25 0 0 0 0 4.5Z"
                          clipRule="evenodd"
                        />
                      </svg>
                      {listing.location}
                    </p>
                  )}
                </div>

                <div className="text-left sm:text-right shrink-0">
                  <p className="text-3xl font-extrabold text-primary-700">
                    {formattedPrice}
                  </p>
                  {listing.price_type === "rent" && (
                    <p className="text-xs text-slate-400 mt-0.5">per month</p>
                  )}
                </div>
              </div>

              {/* Stats row */}
              {(listing.beds || listing.baths || listing.sqft) && (
                <div className="mt-5 flex flex-wrap items-center gap-4 pt-5 border-t border-slate-100">
                  {listing.beds != null && listing.beds > 0 && (
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-50">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 16 16"
                          fill="currentColor"
                          className="w-4 h-4 text-slate-500"
                          aria-hidden="true"
                        >
                          <path d="M2 6.342a3.375 3.375 0 0 1 6-.027 3.375 3.375 0 0 1 6 .027V12.5a.5.5 0 0 1-.5.5h-4a.5.5 0 0 1-.5-.5V9.315a1.378 1.378 0 0 0-2 0V12.5a.5.5 0 0 1-.5.5h-4a.5.5 0 0 1-.5-.5V6.342Z" />
                        </svg>
                      </div>
                      <span className="font-semibold">{listing.beds}</span>{" "}
                      {listing.beds === 1 ? "Bedroom" : "Bedrooms"}
                    </div>
                  )}
                  {listing.baths != null && listing.baths > 0 && (
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-50">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 16 16"
                          fill="currentColor"
                          className="w-4 h-4 text-slate-500"
                          aria-hidden="true"
                        >
                          <path
                            fillRule="evenodd"
                            d="M1 9a.75.75 0 0 1 .75-.75H8V3.56L6.78 4.78a.75.75 0 0 1-1.06-1.06l2.5-2.5a.75.75 0 0 1 1.06 0l2.5 2.5a.75.75 0 1 1-1.06 1.06L9.5 3.56v4.69h6.25a.75.75 0 0 1 0 1.5H9.5v.75a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V9Z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                      <span className="font-semibold">{listing.baths}</span>{" "}
                      {listing.baths === 1 ? "Bathroom" : "Bathrooms"}
                    </div>
                  )}
                  {listing.sqft != null && listing.sqft > 0 && (
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-50">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 16 16"
                          fill="currentColor"
                          className="w-4 h-4 text-slate-500"
                          aria-hidden="true"
                        >
                          <path d="M1 2.75A.75.75 0 0 1 1.75 2h12.5a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-1.5 0V3.5h-4.75v9h1.25a.75.75 0 0 1 0 1.5H6a.75.75 0 0 1 0-1.5h1.25v-9H2.5v.75a.75.75 0 0 1-1.5 0v-1.5Z" />
                        </svg>
                      </div>
                      <span className="font-semibold">
                        {listing.sqft.toLocaleString()}
                      </span>{" "}
                      sqft
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Description */}
            {listing.description && (
              <div className="rounded-2xl bg-white border border-slate-100 shadow-sm p-6">
                <h2 className="text-base font-bold text-slate-900 mb-3">
                  About This Property
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">
                  {listing.description}
                </p>
              </div>
            )}

            {/* Back link */}
            <div className="pb-4">
              <Link
                href="/browse-houses"
                className="inline-flex items-center gap-2 text-sm font-medium text-primary-600 hover:text-primary-800 transition-colors"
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
                Back to Browse Houses
              </Link>
            </div>
          </div>

          {/* ── Right Column — Interest Form ─────────────────────────── */}
          <div className="w-full xl:w-96 shrink-0">
            <div className="sticky top-24">
              <InterestForm
                listingId={listing.id}
                listingTitle={listing.title}
              />

              {/* Listing ID note for reference */}
              <p className="mt-3 text-center text-xs text-slate-400">
                Listing ID:{" "}
                <span className="font-mono">{listing.id.slice(0, 8)}…</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
