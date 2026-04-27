import { createClient } from "@supabase/supabase-js";

// ── Supabase Client ────────────────────────────────────────────────────────────
// Falls back to placeholder strings so the module loads at build-time even
// when real env vars are not yet set (e.g. CI / local without .env.local).
// At runtime the real values from .env.local are used.
const supabaseUrl =
  process.env.NEXT_PUBLIC_SUPABASE_URL ?? "https://placeholder.supabase.co";
const supabaseAnonKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "placeholder-anon-key";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// ── Types ──────────────────────────────────────────────────────────────────────

export interface Listing {
  id: string;
  title: string;
  price: number;
  description: string | null;
  location: string | null;
  type: string | null;
  beds: number | null;
  baths: number | null;
  sqft: number | null;
  image_url: string | null;
  images: string[] | null;
  price_type: "sale" | "rent" | null;
  is_featured: boolean | null;
  user_id: string;
  created_at: string;
  amenities: string[] | null;
  parking: number | null;
  year_built: number | null;
  negotiable: boolean | null;
  available_from: string | null;
  contact_name: string | null;
  contact_email: string | null;
  contact_phone: string | null;
  address: string | null;
  city: string | null;
  state: string | null;
  country: string | null;
  zip_code: string | null;
  lga: string | null;
}

export interface Interest {
  id: string;
  listing_id: string;
  student_name: string;
  student_phone: string;
  created_at: string;
  listings?: Pick<
    Listing,
    "id" | "title" | "price" | "location" | "price_type"
  >;
}

// ── Database helpers ───────────────────────────────────────────────────────────

/** Fetch every listing (used on the Browse Houses page) */
export async function fetchListings(): Promise<Listing[]> {
  const { data, error } = await supabase
    .from("listings")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("[supabase] fetchListings:", error.message);
    return [];
  }
  return data ?? [];
}

/** Fetch a single listing by its primary key */
export async function fetchListingById(id: string): Promise<Listing | null> {
  const { data, error } = await supabase
    .from("listings")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    console.error("[supabase] fetchListingById:", error.message);
    return null;
  }
  return data;
}

/** Fetch all listings that belong to a specific Clerk user */
export async function fetchListingsByUser(userId: string): Promise<Listing[]> {
  const { data, error } = await supabase
    .from("listings")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("[supabase] fetchListingsByUser:", error.message);
    return [];
  }
  return data ?? [];
}

/**
 * Fetch all interest submissions that belong to a given user's listings.
 * The join pulls the listing title / price / location alongside each interest.
 */
export async function fetchInterestsByUser(
  userId: string,
): Promise<Interest[]> {
  // Step 1 – get the IDs of every listing owned by this user
  const { data: userListings, error: listingsError } = await supabase
    .from("listings")
    .select("id")
    .eq("user_id", userId);

  if (listingsError) {
    console.error(
      "[supabase] fetchInterestsByUser (listings):",
      listingsError.message,
    );
    return [];
  }

  if (!userListings || userListings.length === 0) return [];

  const listingIds = userListings.map((l) => l.id);

  // Step 2 – get every interest row that references one of those listing IDs
  const { data: interests, error: interestsError } = await supabase
    .from("interests")
    .select(
      `
      *,
      listings (
        id,
        title,
        price,
        location,
        price_type
      )
    `,
    )
    .in("listing_id", listingIds)
    .order("created_at", { ascending: false });

  if (interestsError) {
    console.error(
      "[supabase] fetchInterestsByUser (interests):",
      interestsError.message,
    );
    return [];
  }

  return interests ?? [];
}

/** Insert a new interest / enquiry row */
export async function submitInterest(
  listingId: string,
  studentName: string,
  studentPhone: string,
): Promise<{ success: boolean; error?: string }> {
  const { error } = await supabase.from("interests").insert({
    listing_id: listingId,
    student_name: studentName,
    student_phone: studentPhone,
  });

  if (error) {
    console.error("[supabase] submitInterest:", error.message);
    return { success: false, error: error.message };
  }

  return { success: true };
}

// @/lib/utils.ts or @/lib/supabase.ts
export const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80";

export function getPublicUrl(path: string | null | undefined): string {
  if (!path) return FALLBACK_IMAGE;

  // If it's already a full URL (like an Unsplash link), return it
  if (path.startsWith("http")) return path;

  const PROJECT_ID = "ccppkgfgomrnonpujmlp";
  const BUCKET = "listing-images";

  // Remove leading slashes to prevent double slashes in the final URL
  const cleanPath = path.replace(/^\/+/, "");

  return `https://${PROJECT_ID}.supabase.co/storage/v1/object/public/${BUCKET}/${cleanPath}`;
}
