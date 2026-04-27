"use client";

import { useState, useMemo, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { supabase, type Listing, getPublicUrl } from "@/lib/supabase";

// ── Types ──────────────────────────────────────────────────────────────────────
interface House {
  id: string;
  title: string;
  location: string;
  city: string;
  price: number;
  priceType: "sale" | "rent";
  beds: number;
  baths: number;
  sqft: number;
  type: string;
  rating: number;
  reviews: number;
  isFeatured?: boolean;
  isNew?: boolean;
  image: string;
}

const PRICE_LIMIT = 100000000;
// ── Map a Supabase Listing row → local House shape ─────────────────────────────
function mapListingToHouse(listing: Listing): House {
  // Use the new utility for consistent image resolution
  const rawPath =
    Array.isArray(listing.images) && listing.images.length > 0
      ? listing.images[0]
      : (listing.image_url as string);

  const finalImage = getPublicUrl(rawPath);

  // Improved City parsing logic
  const locationParts = listing.location?.split(",") ?? [];
  const rawCity =
    locationParts.length > 1
      ? locationParts[locationParts.length - 1].trim()
      : listing.location || "Nigeria";

  return {
    id: listing.id,
    title: listing.title,
    location: listing.location ?? "Nigeria",
    city: rawCity,
    price: listing.price,
    priceType: (listing.price_type as "sale" | "rent") ?? "sale",
    beds: listing.beds ?? 0,
    baths: listing.baths ?? 0,
    sqft: listing.sqft ?? 0,
    type: listing.type ?? "Villa",
    rating: 0,
    reviews: 0,
    isFeatured: listing.is_featured ?? false,
    isNew: false,
    image: finalImage,
  };
}
const PROPERTY_TYPES = [
  "All",
  "Villa",
  "Apartment",
  "Townhouse",
  "Studio",
  "Duplex",
  "Commercial",
];
const CITIES = [
  "All Cities",
  "Lagos",
  "Abuja",
  "Port Harcourt",
  "Ibadan",
  "Kano",
  "Enugu",
  "Benin City",
  "Calabar",
  "Uyo",
];
const SORT_OPTIONS = [
  { value: "default", label: "Default" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Highest Rated" },
  { value: "newest", label: "Newest First" },
];

// ── Helpers ────────────────────────────────────────────────────────────────────
function formatPrice(price: number, priceType: "sale" | "rent") {
  const formatted =
    price >= 1000
      ? `₦${(price / 1000).toFixed(price % 1000 === 0 ? 0 : 1)}k`
      : `₦${price.toLocaleString()}`;
  return priceType === "rent" ? `${formatted}/mo` : formatted;
}

// ── Sub-components ─────────────────────────────────────────────────────────────
function SearchBar({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="relative">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 20 20"
        fill="currentColor"
        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400"
        aria-hidden="true"
      >
        <path
          fillRule="evenodd"
          d="M9 3.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11ZM2 9a7 7 0 1 1 12.452 4.391l3.328 3.329a.75.75 0 1 1-1.06 1.06l-3.329-3.328A7 7 0 0 1 2 9Z"
          clipRule="evenodd"
        />
      </svg>
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search by title or location…"
        className="input pl-10 pr-4 py-3 text-sm"
        aria-label="Search houses"
      />
    </div>
  );
}

interface FilterSidebarProps {
  selectedType: string;
  onTypeChange: (t: string) => void;
  selectedCity: string;
  onCityChange: (c: string) => void;
  priceRange: [number, number];
  onPriceRangeChange: (r: [number, number]) => void;
  listingMode: "all" | "sale" | "rent";
  onListingModeChange: (m: "all" | "sale" | "rent") => void;
  minBeds: number;
  onMinBedsChange: (b: number) => void;
  onReset: () => void;
}

function FilterSidebar({
  selectedType,
  onTypeChange,
  selectedCity,
  onCityChange,
  priceRange,
  onPriceRangeChange,
  listingMode,
  onListingModeChange,
  minBeds,
  onMinBedsChange,
  onReset,
}: FilterSidebarProps) {
  return (
    <aside className="w-full lg:w-72 shrink-0" aria-label="Filter listings">
      <div className="card p-5 space-y-6 sticky top-24">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
            Filters
          </h2>
          <button
            onClick={onReset}
            className="text-xs font-medium text-primary-600 hover:text-primary-800 transition-colors"
          >
            Reset all
          </button>
        </div>

        {/* Listing mode */}
        <div>
          <p className="label">Listing Type</p>
          <div className="flex rounded-lg overflow-hidden border border-slate-200">
            {(["all", "sale", "rent"] as const).map((mode) => (
              <button
                key={mode}
                onClick={() => onListingModeChange(mode)}
                className={[
                  "flex-1 py-2 text-xs font-semibold transition-colors duration-150 capitalize",
                  listingMode === mode
                    ? "bg-primary-600 text-white"
                    : "bg-white text-slate-600 hover:bg-slate-50",
                ].join(" ")}
              >
                {mode === "all"
                  ? "All"
                  : `For ${mode.charAt(0).toUpperCase() + mode.slice(1)}`}
              </button>
            ))}
          </div>
        </div>

        {/* Property Type */}
        <div>
          <p className="label">Property Type</p>
          <div className="flex flex-wrap gap-2">
            {PROPERTY_TYPES.map((type) => (
              <button
                key={type}
                onClick={() => onTypeChange(type)}
                className={[
                  "rounded-full px-3 py-1 text-xs font-medium border transition-colors duration-150",
                  selectedType === type
                    ? "bg-primary-600 text-white border-primary-600"
                    : "bg-white text-slate-600 border-slate-200 hover:border-primary-300 hover:text-primary-600",
                ].join(" ")}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* City */}
        <div>
          <label htmlFor="city-select" className="label">
            City
          </label>
          <select
            id="city-select"
            value={selectedCity}
            onChange={(e) => onCityChange(e.target.value)}
            className="input text-sm"
          >
            {CITIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        {/* Price range */}
        <div>
          <p className="label">
            Max Price:{" "}
            <span className="font-bold text-primary-600">
              {priceRange[1] >= 1000000
                ? "₦1M+"
                : `₦${priceRange[1].toLocaleString()}`}
            </span>
          </p>
          <input
            type="range"
            min={0}
            max={1000000}
            step={5000}
            value={priceRange[1]}
            onChange={(e) =>
              onPriceRangeChange([priceRange[0], Number(e.target.value)])
            }
            className="w-full accent-primary-600 mt-1"
            aria-label="Maximum price"
          />
          <div className="flex justify-between text-xs text-slate-400 mt-1">
            <span>₦0</span>
            <span>₦1M+</span>
          </div>
        </div>

        {/* Min bedrooms */}
        <div>
          <p className="label">Min. Bedrooms</p>
          <div className="flex items-center gap-2">
            {[0, 1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                onClick={() => onMinBedsChange(n)}
                className={[
                  "h-9 w-9 rounded-lg text-sm font-semibold border transition-colors duration-150",
                  minBeds === n
                    ? "bg-primary-600 text-white border-primary-600"
                    : "bg-white text-slate-600 border-slate-200 hover:border-primary-300",
                ].join(" ")}
              >
                {n === 0 ? "Any" : n === 5 ? "5+" : n}
              </button>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
}

interface HouseCardProps {
  house: House;
}

function HouseCard({ house }: HouseCardProps) {
  return (
    <article className="card group hover:shadow-md hover:-translate-y-1 transition-all duration-200">
      {/* Real house image */}
      <div className="relative h-52 overflow-hidden">
        <Image
          src={house.image}
          alt={house.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
        />

        {/* Dark gradient overlay at bottom for readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

        {/* Badges top-left */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {house.isFeatured && (
            <span className="badge bg-primary-600 text-white text-[10px] font-bold shadow-sm">
              ⭐ Featured
            </span>
          )}
          {house.isNew && (
            <span className="badge bg-emerald-500 text-white text-[10px] font-bold shadow-sm">
              ✦ New
            </span>
          )}
        </div>

        {/* Price type pill top-right */}
        <span
          className={[
            "absolute top-3 right-3 badge text-[11px] font-bold shadow-sm",
            house.priceType === "sale"
              ? "bg-accent-500 text-white"
              : "bg-sky-500 text-white",
          ].join(" ")}
        >
          For {house.priceType === "sale" ? "Sale" : "Rent"}
        </span>
      </div>

      {/* Body */}
      <div className="p-4">
        {/* Type + rating */}
        <div className="flex items-center justify-between mb-2">
          <span className="badge-primary text-[11px]">{house.type}</span>
          <span className="flex items-center gap-1 text-xs font-semibold text-amber-500">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 16 16"
              fill="currentColor"
              className="w-3.5 h-3.5"
              aria-hidden="true"
            >
              <path d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.75.75 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25Z" />
            </svg>
            {house.rating.toFixed(1)}
            <span className="text-slate-400 font-normal">
              ({house.reviews})
            </span>
          </span>
        </div>

        {/* Title */}
        <h3 className="text-base font-bold text-slate-900 leading-snug group-hover:text-primary-700 transition-colors duration-150 line-clamp-1">
          {house.title}
        </h3>

        {/* Location */}
        <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 16 16"
            fill="currentColor"
            className="w-3.5 h-3.5 text-primary-400 shrink-0"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="m7.539 14.841.003.003.002.002a.755.755 0 0 0 .912 0l.002-.002.003-.003.012-.009a5.57 5.57 0 0 0 .19-.153 15.588 15.588 0 0 0 2.046-2.082c1.101-1.362 2.291-3.342 2.291-5.597a5 5 0 0 0-10 0c0 2.255 1.19 4.235 2.29 5.597a15.591 15.591 0 0 0 2.046 2.082 8.916 8.916 0 0 0 .189.153l.012.01ZM8 8.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"
              clipRule="evenodd"
            />
          </svg>
          {house.location}
        </p>

        {/* Amenities */}
        <div className="mt-3 flex items-center gap-3 text-xs text-slate-500 border-t border-slate-100 pt-3">
          {house.beds > 0 && (
            <span className="flex items-center gap-1">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 16 16"
                fill="currentColor"
                className="w-3.5 h-3.5 text-slate-400"
                aria-hidden="true"
              >
                <path d="M2 6.342a3.375 3.375 0 0 1 6-.027 3.375 3.375 0 0 1 6 .027V12.5a.5.5 0 0 1-.5.5h-4a.5.5 0 0 1-.5-.5V9.315a1.378 1.378 0 0 0-2 0V12.5a.5.5 0 0 1-.5.5h-4a.5.5 0 0 1-.5-.5V6.342Z" />
              </svg>
              {house.beds} {house.beds === 1 ? "Bed" : "Beds"}
            </span>
          )}
          <span className="flex items-center gap-1">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 16 16"
              fill="currentColor"
              className="w-3.5 h-3.5 text-slate-400"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M1 9a.75.75 0 0 1 .75-.75H8V3.56L6.78 4.78a.75.75 0 0 1-1.06-1.06l2.5-2.5a.75.75 0 0 1 1.06 0l2.5 2.5a.75.75 0 1 1-1.06 1.06L9.5 3.56v4.69h6.25a.75.75 0 0 1 0 1.5H9.5v.75a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V9Z"
                clipRule="evenodd"
              />
            </svg>
            {house.baths} {house.baths === 1 ? "Bath" : "Baths"}
          </span>
          <span className="flex items-center gap-1">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 16 16"
              fill="currentColor"
              className="w-3.5 h-3.5 text-slate-400"
              aria-hidden="true"
            >
              <path d="M1 2.75A.75.75 0 0 1 1.75 2h12.5a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-1.5 0V3.5h-4.75v9h1.25a.75.75 0 0 1 0 1.5H6a.75.75 0 0 1 0-1.5h1.25v-9H2.5v.75a.75.75 0 0 1-1.5 0v-1.5Z" />
            </svg>
            {house.sqft.toLocaleString()} sqft
          </span>
        </div>

        {/* Price + CTA */}
        <div className="mt-4 flex items-center justify-between">
          <div>
            <p className="text-xl font-extrabold text-primary-700">
              {formatPrice(house.price, house.priceType)}
            </p>
            {house.priceType === "rent" && (
              <p className="text-[10px] text-slate-400">per month</p>
            )}
          </div>
          <Link
            href={`/browse-houses/${house.id}`}
            className="btn-primary text-xs px-4 py-2"
            aria-label={`View details for ${house.title}`}
          >
            View Details
          </Link>
        </div>
      </div>
    </article>
  );
}

// ── Page ───────────────────────────────────────────────────────────────────────
export default function BrowseHousesPage() {
  // ── Supabase state ───────────────────────────────────────────────────────────
  const [allHouses, setAllHouses] = useState<House[]>([]);
  const [fetchLoading, setFetchLoading] = useState(true);
  const [fetchError, setFetchError] = useState<string | null>(null);

  useEffect(() => {
    const loadListings = async () => {
      setFetchLoading(true);
      setFetchError(null);

      const { data, error } = await supabase
        .from("listings")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        console.error("[BrowseHouses] fetch error:", error.message);
        setFetchError(error.message);
      } else {
        setAllHouses((data ?? []).map(mapListingToHouse));
      }
      setFetchLoading(false);
    };

    loadListings();
  }, []);

  // ── Filter / sort state ──────────────────────────────────────────────────────
  const [search, setSearch] = useState("");
  const [selectedType, setSelectedType] = useState("All");
  const [selectedCity, setSelectedCity] = useState("All Cities");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000000]);
  const [listingMode, setListingMode] = useState<"all" | "sale" | "rent">(
    "all",
  );
  const [minBeds, setMinBeds] = useState(0);
  const [sortBy, setSortBy] = useState("default");
  const [showFilters, setShowFilters] = useState(false);

  const handleReset = () => {
    setSearch("");
    setSelectedType("All");
    setSelectedCity("All Cities");
    setPriceRange([0, 1000000]);
    setListingMode("all");
    setMinBeds(0);
    setSortBy("default");
  };

  useEffect(() => {
    handleReset();
  }, [handleReset]);

  const filteredHouses = useMemo(() => {
    let result = [...allHouses];

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (h) =>
          h.title.toLowerCase().includes(q) ||
          h.location.toLowerCase().includes(q) ||
          h.city.toLowerCase().includes(q),
      );
    }

    if (selectedType !== "All") {
      result = result.filter((h) => h.type === selectedType);
    }

    if (selectedCity !== "All Cities") {
      result = result.filter((h) => h.city === selectedCity);
    }

    result = result.filter((h) => h.price <= priceRange[1]);

    if (listingMode !== "all") {
      result = result.filter((h) => h.priceType === listingMode);
    }

    if (minBeds > 0) {
      result = result.filter((h) => h.beds >= minBeds);
    }

    switch (sortBy) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
      case "newest":
        result = result
          .filter((h) => h.isNew)
          .concat(result.filter((h) => !h.isNew));
        break;
      default:
        result.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
    }

    return result;
  }, [
    search,
    selectedType,
    selectedCity,
    priceRange,
    listingMode,
    minBeds,
    sortBy,
  ]);

  // ── Global fetch loading skeleton ───────────────────────────────────────────
  if (fetchLoading) {
    return (
      <div className="min-h-screen bg-slate-50 animate-pulse">
        <div className="bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 py-10 max-w-7xl mx-auto space-y-4">
          <div className="h-4 w-32 rounded-full bg-slate-200" />
          <div className="h-8 w-52 rounded-xl bg-slate-200" />
          <div className="h-4 w-48 rounded-full bg-slate-200" />
          <div className="h-11 max-w-xl rounded-lg bg-slate-200" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex gap-8">
          <div className="hidden lg:block w-72 shrink-0 rounded-2xl bg-slate-200 h-96" />
          <div className="flex-1 grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="rounded-2xl bg-slate-200 h-72" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  // ── Global fetch error ───────────────────────────────────────────────────────
  if (fetchError) {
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
          <h2 className="text-xl font-bold text-slate-900">
            Failed to Load Listings
          </h2>
          <p className="mt-2 text-sm text-slate-500 font-mono break-all">
            {fetchError}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Check your Supabase URL and Anon Key in{" "}
            <span className="font-mono">.env.local</span>
          </p>
          <button
            onClick={() => window.location.reload()}
            className="mt-6 btn-primary"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* ── Page Header ──────────────────────────────────────────── */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <nav
                className="flex items-center gap-2 text-xs text-slate-500 mb-2"
                aria-label="Breadcrumb"
              >
                <Link
                  href="/"
                  className="hover:text-primary-600 transition-colors"
                >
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
                <span className="font-medium text-slate-700">
                  Browse Houses
                </span>
              </nav>
              <h1 className="text-3xl font-extrabold text-slate-900">
                Browse Houses
              </h1>
              <p className="mt-1 text-slate-500 text-sm">
                {filteredHouses.length}{" "}
                {filteredHouses.length === 1 ? "property" : "properties"} found
                across Nigeria
              </p>
            </div>

            {/* Sort + mobile filter toggle */}
            <div className="flex items-center gap-3">
              {/* Mobile filter button */}
              <button
                onClick={() => setShowFilters((v) => !v)}
                className="btn-secondary lg:hidden gap-2"
                aria-expanded={showFilters}
                aria-controls="mobile-filters"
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
                    d="M2.628 1.601C5.028 1.206 7.49 1 10 1s4.973.206 7.372.601a.75.75 0 0 1 .628.74v2.288a2.25 2.25 0 0 1-.659 1.59l-4.682 4.683a2.25 2.25 0 0 0-.659 1.59v3.037c0 .684-.31 1.33-.844 1.757l-1.937 1.55A.75.75 0 0 1 8 18.25v-5.757a2.25 2.25 0 0 0-.659-1.591L2.659 6.22A2.25 2.25 0 0 1 2 4.629V2.34a.75.75 0 0 1 .628-.74Z"
                    clipRule="evenodd"
                  />
                </svg>
                Filters
              </button>

              {/* Sort */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="input text-sm w-auto"
                aria-label="Sort listings"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Search bar */}
          <div className="mt-4 max-w-xl">
            <SearchBar value={search} onChange={setSearch} />
          </div>
        </div>
      </div>

      {/* ── Body ─────────────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Mobile filter panel */}
          {showFilters && (
            <div id="mobile-filters" className="lg:hidden">
              <FilterSidebar
                selectedType={selectedType}
                onTypeChange={setSelectedType}
                selectedCity={selectedCity}
                onCityChange={setSelectedCity}
                priceRange={priceRange}
                onPriceRangeChange={setPriceRange}
                listingMode={listingMode}
                onListingModeChange={setListingMode}
                minBeds={minBeds}
                onMinBedsChange={setMinBeds}
                onReset={handleReset}
              />
            </div>
          )}

          {/* Desktop filter sidebar */}
          <div className="hidden lg:block">
            <FilterSidebar
              selectedType={selectedType}
              onTypeChange={setSelectedType}
              selectedCity={selectedCity}
              onCityChange={setSelectedCity}
              priceRange={priceRange}
              onPriceRangeChange={setPriceRange}
              listingMode={listingMode}
              onListingModeChange={setListingMode}
              minBeds={minBeds}
              onMinBedsChange={setMinBeds}
              onReset={handleReset}
            />
          </div>

          {/* Listings grid */}
          <div className="flex-1 min-w-0">
            {filteredHouses.length > 0 ? (
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredHouses.map((house) => (
                  <HouseCard key={house.id} house={house} />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-24 text-center">
                <div className="relative h-24 w-24 mb-6">
                  <Image
                    src="https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=200&q=60"
                    alt="No results"
                    fill
                    className="object-cover rounded-2xl opacity-30"
                  />
                </div>
                <h2 className="text-xl font-bold text-slate-800">
                  No properties found
                </h2>
                <p className="mt-2 text-slate-500 max-w-sm">
                  Try adjusting your search terms or filters to find what
                  you&apos;re looking for across Nigeria.
                </p>
                <button onClick={handleReset} className="btn-primary mt-6">
                  Clear All Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
