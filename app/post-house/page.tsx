"use client";

import { useState, useCallback, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useUser } from "@clerk/nextjs";
import { supabase } from "@/lib/supabase";

// ── Types ──────────────────────────────────────────────────────────────────────
interface FormData {
  // Step 1 – Basics
  title: string;
  propertyType: string;
  listingType: "sale" | "rent";

  // Step 2 – Details
  beds: string;
  baths: string;
  sqft: string;
  yearBuilt: string;
  parking: string;
  amenities: string[];

  // Step 3 – Location
  address: string;
  city: string;
  state: string;
  country: string;
  zipCode: string;
  lga: string;

  // Step 4 – Pricing
  price: string;
  negotiable: boolean;
  availableFrom: string;

  // Step 5 – Description & Media
  description: string;
  contactName: string;
  contactEmail: string;
  contactPhone: string;
  agreeTerms: boolean;
}

type StepKey = 1 | 2 | 3 | 4 | 5;

// ── Constants ──────────────────────────────────────────────────────────────────
const PROPERTY_TYPES = [
  { value: "Villa", emoji: "🏡" },
  { value: "Apartment", emoji: "🏢" },
  { value: "Townhouse", emoji: "🏘️" },
  { value: "Studio", emoji: "🛋️" },
  { value: "Duplex", emoji: "🏠" },
  { value: "Commercial", emoji: "🏬" },

  { value: "Penthouse", emoji: "🌆" },
];

const AMENITIES_LIST = [
  "Swimming Pool",
  "Gym / Fitness Center",
  "24/7 Security",
  "CCTV Surveillance",
  "Backup Generator",
  "Solar Power",
  "Borehole / Water Tank",
  "Garden / Yard",
  "Garage / Parking",
  "Balcony / Terrace",
  "Air Conditioning",
  "Furnished",
  "Pet Friendly",
  "School Nearby",
  "Internet / WiFi",
];

const STEPS: {
  id: StepKey;
  label: string;
  description: string;
  icon: string;
}[] = [
  {
    id: 1,
    label: "Basics",
    description: "Property type & listing",
    icon: "🏷️",
  },
  { id: 2, label: "Details", description: "Rooms & amenities", icon: "📐" },
  { id: 3, label: "Location", description: "Where is it?", icon: "📍" },
  { id: 4, label: "Pricing", description: "Set your price", icon: "💰" },
  { id: 5, label: "Contact", description: "Description & contact", icon: "✉️" },
];

const INITIAL_FORM: FormData = {
  title: "",
  propertyType: "",
  listingType: "sale",
  beds: "",
  baths: "",
  sqft: "",
  yearBuilt: "",
  parking: "0",
  amenities: [],
  address: "",
  city: "",
  state: "",
  country: "Nigeria",
  zipCode: "",
  lga: "",
  price: "",
  negotiable: false,
  availableFrom: "",
  description: "",
  contactName: "",
  contactEmail: "",
  contactPhone: "",
  agreeTerms: false,
};

// ── Helpers ────────────────────────────────────────────────────────────────────
function validateStep(step: StepKey, form: FormData): string[] {
  const errors: string[] = [];
  switch (step) {
    case 1:
      if (!form.title.trim()) errors.push("Listing title is required.");
      if (!form.propertyType) errors.push("Please select a property type.");
      break;
    case 2:
      if (!form.beds) errors.push("Number of bedrooms is required.");
      if (!form.baths) errors.push("Number of bathrooms is required.");
      if (!form.sqft) errors.push("Property size (sqft) is required.");
      break;
    case 3:
      if (!form.address.trim()) errors.push("Street address is required.");
      if (!form.city.trim()) errors.push("City is required.");
      if (!form.state.trim()) errors.push("State is required.");
      if (!form.country.trim()) errors.push("Country is required.");
      break;
    case 4:
      if (!form.price) errors.push("Price is required.");
      else if (isNaN(Number(form.price)) || Number(form.price) <= 0)
        errors.push("Please enter a valid price.");
      break;
    case 5:
      if (!form.description.trim()) errors.push("Description is required.");
      else if (form.description.trim().length < 30)
        errors.push("Description must be at least 30 characters.");
      if (!form.contactName.trim()) errors.push("Contact name is required.");
      if (!form.contactEmail.trim()) errors.push("Contact email is required.");
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.contactEmail))
        errors.push("Please enter a valid email address.");
      if (!form.agreeTerms)
        errors.push("You must agree to the Terms of Service.");
      break;
  }
  return errors;
}

function formatCurrency(value: string): string {
  const num = Number(value.replace(/,/g, ""));
  if (isNaN(num) || !value) return value;
  return num.toLocaleString();
}

// ── Image Uploader ─────────────────────────────────────────────────────────────
interface ImageUploaderProps {
  files: File[];
  previews: string[];
  onChange: (files: File[], previews: string[]) => void;
}

function ImageUploader({ files, previews, onChange }: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFiles = (incoming: FileList | null) => {
    if (!incoming) return;

    const accepted: File[] = [];
    const newPreviews: string[] = [];
    const errors: string[] = [];

    Array.from(incoming).forEach((file) => {
      if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
        errors.push(`"${file.name}" is not a supported image type.`);
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        errors.push(`"${file.name}" exceeds the 5 MB limit.`);
        return;
      }
      accepted.push(file);
      newPreviews.push(URL.createObjectURL(file));
    });

    if (errors.length) alert(errors.join("\n"));

    const combined = [...files, ...accepted].slice(0, 10);
    const combinedPreviews = [...previews, ...newPreviews].slice(0, 10);
    onChange(combined, combinedPreviews);
  };

  const removeImage = (index: number) => {
    URL.revokeObjectURL(previews[index]);
    onChange(
      files.filter((_, i) => i !== index),
      previews.filter((_, i) => i !== index),
    );
  };

  return (
    <div className="space-y-3">
      {/* Drop zone */}
      <div
        role="button"
        tabIndex={0}
        aria-label="Click or drag to upload photos"
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => e.key === "Enter" && inputRef.current?.click()}
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          handleFiles(e.dataTransfer.files);
        }}
        className="rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 p-8 text-center
                   hover:border-primary-400 hover:bg-primary-50/40 transition-colors duration-200
                   cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          multiple
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />
        <div className="flex flex-col items-center gap-3">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white border border-slate-200 shadow-sm">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              className="w-7 h-7 text-slate-400"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5
                   1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0
                   1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0
                   1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
              />
            </svg>
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-700">
              Click to upload or drag & drop
            </p>
            <p className="text-xs text-slate-400 mt-0.5">
              PNG, JPG or WEBP &middot; Up to 10 photos &middot; Max 5 MB each
            </p>
          </div>
          <span className="inline-flex items-center rounded-lg border border-slate-300 bg-white px-4 py-1.5 text-xs font-semibold text-slate-700 shadow-sm">
            Choose Files
          </span>
        </div>
      </div>

      {/* Previews */}
      {previews.length > 0 && (
        <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
          {previews.map((src, i) => (
            <div
              key={src}
              className="relative group aspect-square rounded-xl overflow-hidden border border-slate-200 bg-slate-100"
            >
              <Image
                src={src}
                alt={`Preview ${i + 1}`}
                fill
                className="object-cover"
                sizes="120px"
              />
              {/* Primary badge */}
              {i === 0 && (
                <span className="absolute bottom-1 left-1 rounded-full bg-primary-600 px-1.5 py-0.5 text-[9px] font-bold text-white shadow">
                  Main
                </span>
              )}
              {/* Remove button */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  removeImage(i);
                }}
                aria-label={`Remove photo ${i + 1}`}
                className="absolute top-1 right-1 flex h-5 w-5 items-center justify-center rounded-full bg-rose-500 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-150 shadow"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 16 16"
                  fill="currentColor"
                  className="w-3 h-3"
                  aria-hidden="true"
                >
                  <path d="M5.28 4.22a.75.75 0 0 0-1.06 1.06L6.94 8l-2.72 2.72a.75.75 0 1 0 1.06 1.06L8 9.06l2.72 2.72a.75.75 0 1 0 1.06-1.06L9.06 8l2.72-2.72a.75.75 0 0 0-1.06-1.06L8 6.94 5.28 4.22Z" />
                </svg>
              </button>
            </div>
          ))}

          {/* Add more slot */}
          {previews.length < 10 && (
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="flex aspect-square items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 text-slate-400 hover:border-primary-400 hover:text-primary-500 transition-colors duration-150"
              aria-label="Add more photos"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="w-6 h-6"
                aria-hidden="true"
              >
                <path d="M10.75 4.75a.75.75 0 0 0-1.5 0v4.5h-4.5a.75.75 0 0 0 0 1.5h4.5v4.5a.75.75 0 0 0 1.5 0v-4.5h4.5a.75.75 0 0 0 0-1.5h-4.5v-4.5Z" />
              </svg>
            </button>
          )}
        </div>
      )}

      <p className="text-xs text-slate-400">
        {previews.length}/10 photos selected. The first photo will be the main
        listing image.
      </p>
    </div>
  );
}

// ── Step Progress Bar ──────────────────────────────────────────────────────────
function StepProgressBar({
  currentStep,
  completedSteps,
}: {
  currentStep: StepKey;
  completedSteps: Set<StepKey>;
}) {
  return (
    <div className="w-full" aria-label="Form progress">
      {/* Desktop stepper */}
      <ol className="hidden sm:flex items-center w-full">
        {STEPS.map((step, idx) => {
          const isCompleted = completedSteps.has(step.id);
          const isCurrent = currentStep === step.id;

          return (
            <li
              key={step.id}
              className={[
                "flex items-center",
                idx < STEPS.length - 1 ? "flex-1" : "",
              ].join(" ")}
            >
              <div className="flex flex-col items-center gap-1">
                <span
                  className={[
                    "flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold ring-2 transition-all duration-300",
                    isCompleted
                      ? "bg-primary-600 text-white ring-primary-600"
                      : isCurrent
                        ? "bg-white text-primary-600 ring-primary-600 shadow-sm"
                        : "bg-white text-slate-400 ring-slate-200",
                  ].join(" ")}
                  aria-current={isCurrent ? "step" : undefined}
                >
                  {isCompleted ? (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 16 16"
                      fill="currentColor"
                      className="w-5 h-5"
                      aria-label="Completed"
                    >
                      <path
                        fillRule="evenodd"
                        d="M12.416 3.376a.75.75 0 0 1 .208 1.04l-5 7.5a.75.75 0 0 1-1.154.114l-3-3a.75.75 0 0 1 1.06-1.06l2.353 2.353 4.493-6.74a.75.75 0 0 1 1.04-.207Z"
                        clipRule="evenodd"
                      />
                    </svg>
                  ) : (
                    step.id
                  )}
                </span>
                <span
                  className={[
                    "text-xs font-semibold whitespace-nowrap",
                    isCurrent
                      ? "text-primary-700"
                      : isCompleted
                        ? "text-primary-600"
                        : "text-slate-400",
                  ].join(" ")}
                >
                  {step.label}
                </span>
              </div>

              {idx < STEPS.length - 1 && (
                <div
                  className={[
                    "flex-1 h-0.5 mx-3 mb-5 rounded-full transition-all duration-500",
                    isCompleted ? "bg-primary-500" : "bg-slate-200",
                  ].join(" ")}
                  aria-hidden="true"
                />
              )}
            </li>
          );
        })}
      </ol>

      {/* Mobile stepper */}
      <div className="flex sm:hidden items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-600 text-white text-sm font-bold">
            {currentStep}
          </span>
          <div>
            <p className="text-sm font-bold text-slate-900">
              {STEPS[currentStep - 1].label}
            </p>
            <p className="text-xs text-slate-500">
              {STEPS[currentStep - 1].description}
            </p>
          </div>
        </div>
        <span className="text-xs font-medium text-slate-500">
          Step {currentStep} of {STEPS.length}
        </span>
      </div>

      {/* Mobile progress track */}
      <div
        className="sm:hidden mt-3 h-1.5 w-full rounded-full bg-slate-200 overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="h-full rounded-full bg-primary-600 transition-all duration-500"
          style={{
            width: `${((currentStep - 1) / (STEPS.length - 1)) * 100}%`,
          }}
        />
      </div>
    </div>
  );
}

// ── Step 1: Basics ─────────────────────────────────────────────────────────────
function Step1Basics({
  form,
  onChange,
}: {
  form: FormData;
  onChange: (u: Partial<FormData>) => void;
}) {
  return (
    <div className="space-y-6">
      {/* Title */}
      <div>
        <label htmlFor="title" className="label">
          Listing Title <span className="text-rose-500">*</span>
        </label>
        <input
          id="title"
          type="text"
          value={form.title}
          onChange={(e) => onChange({ title: e.target.value })}
          placeholder="e.g. Modern 3-Bedroom Villa in Westlands"
          className="input"
          maxLength={100}
        />
        <p className="mt-1 text-xs text-slate-400 text-right">
          {form.title.length}/100
        </p>
      </div>

      {/* Listing Type */}
      <div>
        <p className="label">
          Listing Type <span className="text-rose-500">*</span>
        </p>
        <div className="grid grid-cols-2 gap-3">
          {(["sale", "rent"] as const).map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => onChange({ listingType: type })}
              className={[
                "relative flex flex-col items-center gap-2 rounded-xl border-2 p-5 transition-all duration-150",
                form.listingType === type
                  ? "border-primary-600 bg-primary-50 ring-1 ring-primary-600"
                  : "border-slate-200 bg-white hover:border-primary-300 hover:bg-slate-50",
              ].join(" ")}
              aria-pressed={form.listingType === type}
            >
              <span className="text-3xl">{type === "sale" ? "🏷️" : "🔑"}</span>
              <span
                className={[
                  "text-sm font-bold",
                  form.listingType === type
                    ? "text-primary-700"
                    : "text-slate-700",
                ].join(" ")}
              >
                For {type.charAt(0).toUpperCase() + type.slice(1)}
              </span>
              {form.listingType === type && (
                <span className="absolute top-2.5 right-2.5 flex h-5 w-5 items-center justify-center rounded-full bg-primary-600 text-white">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 16 16"
                    fill="currentColor"
                    className="w-3 h-3"
                  >
                    <path
                      fillRule="evenodd"
                      d="M12.416 3.376a.75.75 0 0 1 .208 1.04l-5 7.5a.75.75 0 0 1-1.154.114l-3-3a.75.75 0 0 1 1.06-1.06l2.353 2.353 4.493-6.74a.75.75 0 0 1 1.04-.207Z"
                      clipRule="evenodd"
                    />
                  </svg>
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Property Type */}
      <div>
        <p className="label">
          Property Type <span className="text-rose-500">*</span>
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {PROPERTY_TYPES.map((pt) => (
            <button
              key={pt.value}
              type="button"
              onClick={() => onChange({ propertyType: pt.value })}
              className={[
                "relative flex flex-col items-center gap-2 rounded-xl border-2 p-4 transition-all duration-150",
                form.propertyType === pt.value
                  ? "border-primary-600 bg-primary-50"
                  : "border-slate-200 bg-white hover:border-primary-300 hover:bg-slate-50",
              ].join(" ")}
              aria-pressed={form.propertyType === pt.value}
            >
              <span className="text-2xl">{pt.emoji}</span>
              <span
                className={[
                  "text-xs font-semibold",
                  form.propertyType === pt.value
                    ? "text-primary-700"
                    : "text-slate-600",
                ].join(" ")}
              >
                {pt.value}
              </span>
              {form.propertyType === pt.value && (
                <span className="absolute top-1.5 right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary-600 text-white">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 16 16"
                    fill="currentColor"
                    className="w-2.5 h-2.5"
                  >
                    <path
                      fillRule="evenodd"
                      d="M12.416 3.376a.75.75 0 0 1 .208 1.04l-5 7.5a.75.75 0 0 1-1.154.114l-3-3a.75.75 0 0 1 1.06-1.06l2.353 2.353 4.493-6.74a.75.75 0 0 1 1.04-.207Z"
                      clipRule="evenodd"
                    />
                  </svg>
                </span>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Step 2: Details ────────────────────────────────────────────────────────────
function Step2Details({
  form,
  onChange,
}: {
  form: FormData;
  onChange: (u: Partial<FormData>) => void;
}) {
  const toggleAmenity = (amenity: string) => {
    const current = form.amenities;
    onChange({
      amenities: current.includes(amenity)
        ? current.filter((a) => a !== amenity)
        : [...current, amenity],
    });
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {/* Bedrooms */}
        <div>
          <label htmlFor="beds" className="label">
            Bedrooms <span className="text-rose-500">*</span>
          </label>
          <select
            id="beds"
            value={form.beds}
            onChange={(e) => onChange({ beds: e.target.value })}
            className="input"
          >
            <option value="">Select</option>
            <option value="0">Studio / 0</option>
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <option key={n} value={String(n)}>
                {n} {n === 1 ? "Bedroom" : "Bedrooms"}
              </option>
            ))}
            <option value="9">9+ Bedrooms</option>
          </select>
        </div>

        {/* Bathrooms */}
        <div>
          <label htmlFor="baths" className="label">
            Bathrooms <span className="text-rose-500">*</span>
          </label>
          <select
            id="baths"
            value={form.baths}
            onChange={(e) => onChange({ baths: e.target.value })}
            className="input"
          >
            <option value="">Select</option>
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <option key={n} value={String(n)}>
                {n} {n === 1 ? "Bathroom" : "Bathrooms"}
              </option>
            ))}
            <option value="7">7+ Bathrooms</option>
          </select>
        </div>

        {/* Parking */}
        <div>
          <label htmlFor="parking" className="label">
            Parking Spaces
          </label>
          <select
            id="parking"
            value={form.parking}
            onChange={(e) => onChange({ parking: e.target.value })}
            className="input"
          >
            {[0, 1, 2, 3, 4, 5].map((n) => (
              <option key={n} value={String(n)}>
                {n === 0 ? "None" : `${n} Space${n > 1 ? "s" : ""}`}
              </option>
            ))}
          </select>
        </div>

        {/* Size */}
        <div>
          <label htmlFor="sqft" className="label">
            Size (sqft) <span className="text-rose-500">*</span>
          </label>
          <input
            id="sqft"
            type="number"
            min="1"
            value={form.sqft}
            onChange={(e) => onChange({ sqft: e.target.value })}
            placeholder="e.g. 1850"
            className="input"
          />
        </div>

        {/* Year Built */}
        <div>
          <label htmlFor="yearBuilt" className="label">
            Year Built
          </label>
          <input
            id="yearBuilt"
            type="number"
            min="1900"
            max={new Date().getFullYear()}
            value={form.yearBuilt}
            onChange={(e) => onChange({ yearBuilt: e.target.value })}
            placeholder={`e.g. ${new Date().getFullYear() - 5}`}
            className="input"
          />
        </div>
      </div>

      {/* Amenities */}
      <div>
        <p className="label">
          Amenities{" "}
          <span className="text-xs font-normal text-slate-400">
            ({form.amenities.length} selected)
          </span>
        </p>
        <div className="flex flex-wrap gap-2">
          {AMENITIES_LIST.map((amenity) => {
            const selected = form.amenities.includes(amenity);
            return (
              <button
                key={amenity}
                type="button"
                onClick={() => toggleAmenity(amenity)}
                className={[
                  "rounded-full px-3.5 py-1.5 text-xs font-semibold border-2 transition-all duration-150",
                  selected
                    ? "bg-primary-600 text-white border-primary-600 shadow-sm"
                    : "bg-white text-slate-600 border-slate-200 hover:border-primary-300 hover:text-primary-700",
                ].join(" ")}
                aria-pressed={selected}
              >
                {selected && "✓ "}
                {amenity}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ── Step 3: Location ───────────────────────────────────────────────────────────
function Step3Location({
  form,
  onChange,
}: {
  form: FormData;
  onChange: (u: Partial<FormData>) => void;
}) {
  return (
    <div className="space-y-5">
      <div>
        <label htmlFor="address" className="label">
          Street Address <span className="text-rose-500">*</span>
        </label>
        <input
          id="address"
          type="text"
          value={form.address}
          onChange={(e) => onChange({ address: e.target.value })}
          placeholder="e.g. 14 Admiralty Way"
          className="input"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* City */}
        <div>
          <label htmlFor="city" className="label">
            City <span className="text-rose-500">*</span>
          </label>
          <select
            id="city"
            value={form.city}
            onChange={(e) => onChange({ city: e.target.value })}
            className="input"
          >
            <option value="">Select city</option>
            {[
              "Lagos",
              "Abuja",
              "Port Harcourt",
              "Ibadan",
              "Kano",
              "Enugu",
              "Benin City",
              "Calabar",
              "Uyo",
              "Owerri",
              "Warri",
              "Kaduna",
              "Abeokuta",
              "Ilorin",
              "Maiduguri",
              "Zaria",
              "Jos",
              "Akure",
              "Asaba",
              "Ado-Ekiti",
            ].map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        {/* State */}
        <div>
          <label htmlFor="state" className="label">
            State <span className="text-rose-500">*</span>
          </label>
          <select
            id="state"
            value={form.state}
            onChange={(e) => onChange({ state: e.target.value })}
            className="input"
          >
            <option value="">Select state</option>
            {[
              "Abia",
              "Adamawa",
              "Akwa Ibom",
              "Anambra",
              "Bauchi",
              "Bayelsa",
              "Benue",
              "Borno",
              "Cross River",
              "Delta",
              "Ebonyi",
              "Edo",
              "Ekiti",
              "Enugu",
              "FCT - Abuja",
              "Gombe",
              "Imo",
              "Jigawa",
              "Kaduna",
              "Kano",
              "Katsina",
              "Kebbi",
              "Kogi",
              "Kwara",
              "Lagos",
              "Nasarawa",
              "Niger",
              "Ogun",
              "Ondo",
              "Osun",
              "Oyo",
              "Plateau",
              "Rivers",
              "Sokoto",
              "Taraba",
              "Yobe",
              "Zamfara",
            ].map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        {/* LGA */}
        <div>
          <label htmlFor="lga" className="label">
            LGA
          </label>
          <input
            id="lga"
            type="text"
            value={form.lga}
            onChange={(e) => onChange({ lga: e.target.value })}
            placeholder="e.g. Eti-Osa"
            className="input"
          />
        </div>

        {/* Country */}
        <div>
          <label htmlFor="country" className="label">
            Country <span className="text-rose-500">*</span>
          </label>
          <select
            id="country"
            value={form.country}
            onChange={(e) => onChange({ country: e.target.value })}
            className="input"
          >
            {[
              "Nigeria",
              "Ghana",
              "South Africa",
              "Kenya",
              "Uganda",
              "Tanzania",
              "Rwanda",
              "Ethiopia",
              "Cameroon",
              "Senegal",
              "United States",
              "United Kingdom",
              "Other",
            ].map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        {/* ZIP */}
        <div>
          <label htmlFor="zipCode" className="label">
            ZIP / Postal Code
          </label>
          <input
            id="zipCode"
            type="text"
            value={form.zipCode}
            onChange={(e) => onChange({ zipCode: e.target.value })}
            placeholder="e.g. 100001"
            className="input"
          />
        </div>
      </div>

      {/* Map placeholder */}
      <div className="rounded-xl border-2 border-dashed border-slate-200 bg-slate-50 flex flex-col items-center justify-center py-10 gap-3">
        <span className="text-3xl">🗺️</span>
        <p className="text-sm font-semibold text-slate-600">Interactive Map</p>
        <p className="text-xs text-slate-400 text-center max-w-xs">
          Map integration (e.g. Google Maps or Mapbox) will render here to let
          sellers pin the exact property location.
        </p>
      </div>
    </div>
  );
}

// ── Step 4: Pricing ────────────────────────────────────────────────────────────
function Step4Pricing({
  form,
  onChange,
}: {
  form: FormData;
  onChange: (u: Partial<FormData>) => void;
}) {
  return (
    <div className="space-y-6">
      {/* Price */}
      <div>
        <label htmlFor="price" className="label">
          {form.listingType === "rent" ? "Monthly Rent (₦)" : "Sale Price (₦)"}
          <span className="text-rose-500"> *</span>
        </label>
        <div className="relative">
          <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400 font-semibold text-sm">
            ₦
          </span>
          <input
            id="price"
            type="text"
            inputMode="numeric"
            value={form.price}
            onChange={(e) =>
              onChange({ price: e.target.value.replace(/[^0-9]/g, "") })
            }
            placeholder={
              form.listingType === "rent" ? "e.g. 1200000" : "e.g. 120000000"
            }
            className="input pl-7"
          />
        </div>
        {form.price && !isNaN(Number(form.price)) && (
          <p className="mt-1.5 text-sm text-slate-500">
            Preview:{" "}
            <span className="font-bold text-primary-700">
              ₦{formatCurrency(form.price)}
              {form.listingType === "rent" ? " / mo" : ""}
            </span>
          </p>
        )}
      </div>

      {/* Negotiable */}
      <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
        <button
          type="button"
          role="switch"
          aria-checked={form.negotiable}
          onClick={() => onChange({ negotiable: !form.negotiable })}
          className={[
            "relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600",
            form.negotiable ? "bg-primary-600" : "bg-slate-300",
          ].join(" ")}
        >
          <span
            className={[
              "pointer-events-none inline-block h-5 w-5 rounded-full bg-white shadow-lg ring-0 transition-transform duration-200",
              form.negotiable ? "translate-x-5" : "translate-x-0",
            ].join(" ")}
          />
        </button>
        <div>
          <p className="text-sm font-semibold text-slate-800">
            Price is Negotiable
          </p>
          <p className="text-xs text-slate-500">
            Buyers will see a "Negotiable" badge on your listing.
          </p>
        </div>
      </div>

      {/* Available from */}
      <div>
        <label htmlFor="availableFrom" className="label">
          Available From
        </label>
        <input
          id="availableFrom"
          type="date"
          value={form.availableFrom}
          min={new Date().toISOString().split("T")[0]}
          onChange={(e) => onChange({ availableFrom: e.target.value })}
          className="input"
        />
        <p className="mt-1 text-xs text-slate-400">
          Leave blank if available immediately.
        </p>
      </div>

      {/* Summary */}
      {form.price && (
        <div className="rounded-xl bg-primary-50 border border-primary-100 p-5">
          <h3 className="text-sm font-bold text-primary-800 mb-3">
            Pricing Summary
          </h3>
          <dl className="space-y-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-slate-600">Listed Price</dt>
              <dd className="font-bold text-slate-900">
                ₦{formatCurrency(form.price)}
                {form.listingType === "rent" && (
                  <span className="font-normal text-slate-500"> / mo</span>
                )}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-600">Negotiable</dt>
              <dd
                className={
                  form.negotiable
                    ? "text-emerald-600 font-semibold"
                    : "text-slate-400"
                }
              >
                {form.negotiable ? "Yes" : "No"}
              </dd>
            </div>
            {form.availableFrom && (
              <div className="flex justify-between">
                <dt className="text-slate-600">Available From</dt>
                <dd className="font-semibold text-slate-900">
                  {new Date(form.availableFrom).toLocaleDateString("en-NG", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </dd>
              </div>
            )}
          </dl>
        </div>
      )}
    </div>
  );
}

// ── Step 5: Contact & Description ──────────────────────────────────────────────
function Step5Contact({
  form,
  onChange,
  imageFiles,
  imagePreviews,
  onImagesChange,
}: {
  form: FormData;
  onChange: (u: Partial<FormData>) => void;
  imageFiles: File[];
  imagePreviews: string[];
  onImagesChange: (files: File[], previews: string[]) => void;
}) {
  return (
    <div className="space-y-6">
      {/* Description */}
      <div>
        <label htmlFor="description" className="label">
          Property Description <span className="text-rose-500">*</span>
        </label>
        <textarea
          id="description"
          rows={6}
          value={form.description}
          onChange={(e) => onChange({ description: e.target.value })}
          placeholder="Describe the property in detail — features, nearby amenities, why it's a great choice..."
          className="input resize-none"
          maxLength={2000}
        />
        <div className="flex justify-between mt-1">
          <p
            className={[
              "text-xs",
              form.description.length < 30 && form.description.length > 0
                ? "text-rose-500"
                : "text-slate-400",
            ].join(" ")}
          >
            {form.description.length < 30
              ? `${30 - form.description.length} more characters required`
              : "Looks good!"}
          </p>
          <p className="text-xs text-slate-400">
            {form.description.length}/2000
          </p>
        </div>
      </div>

      {/* Photos — real uploader */}
      <div>
        <p className="label">Photos</p>
        <ImageUploader
          files={imageFiles}
          previews={imagePreviews}
          onChange={onImagesChange}
        />
      </div>

      {/* Contact */}
      <div>
        <p className="label mb-3">Contact Information</p>
        <div className="space-y-4">
          <div>
            <label htmlFor="contactName" className="label">
              Full Name <span className="text-rose-500">*</span>
            </label>
            <input
              id="contactName"
              type="text"
              value={form.contactName}
              onChange={(e) => onChange({ contactName: e.target.value })}
              placeholder="Your full name"
              className="input"
            />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="contactEmail" className="label">
                Email Address <span className="text-rose-500">*</span>
              </label>
              <input
                id="contactEmail"
                type="email"
                value={form.contactEmail}
                onChange={(e) => onChange({ contactEmail: e.target.value })}
                placeholder="you@example.com"
                className="input"
              />
            </div>
            <div>
              <label htmlFor="contactPhone" className="label">
                Phone Number
              </label>
              <input
                id="contactPhone"
                type="tel"
                value={form.contactPhone}
                onChange={(e) => onChange({ contactPhone: e.target.value })}
                placeholder="+234 800 000 0000"
                className="input"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Terms */}
      <div
        className={[
          "flex items-start gap-3 rounded-xl border p-4 transition-colors duration-150",
          form.agreeTerms
            ? "border-primary-200 bg-primary-50"
            : "border-slate-200 bg-white",
        ].join(" ")}
      >
        <button
          type="button"
          role="checkbox"
          aria-checked={form.agreeTerms}
          onClick={() => onChange({ agreeTerms: !form.agreeTerms })}
          className={[
            "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border-2 transition-colors duration-150",
            form.agreeTerms
              ? "bg-primary-600 border-primary-600 text-white"
              : "border-slate-300 bg-white hover:border-primary-400",
          ].join(" ")}
        >
          {form.agreeTerms && (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 16 16"
              fill="currentColor"
              className="w-3 h-3"
            >
              <path
                fillRule="evenodd"
                d="M12.416 3.376a.75.75 0 0 1 .208 1.04l-5 7.5a.75.75 0 0 1-1.154.114l-3-3a.75.75 0 0 1 1.06-1.06l2.353 2.353 4.493-6.74a.75.75 0 0 1 1.04-.207Z"
                clipRule="evenodd"
              />
            </svg>
          )}
        </button>
        <p className="text-sm text-slate-600">
          I agree to the{" "}
          <a
            href="#"
            className="font-semibold text-primary-600 hover:underline"
          >
            Terms of Service
          </a>{" "}
          and{" "}
          <a
            href="#"
            className="font-semibold text-primary-600 hover:underline"
          >
            Privacy Policy
          </a>
          . I confirm that all information provided is accurate and I am
          authorised to list this property.
          <span className="text-rose-500"> *</span>
        </p>
      </div>
    </div>
  );
}

// ── Review Summary ─────────────────────────────────────────────────────────────
function ReviewSummary({ form }: { form: FormData }) {
  const fields: { label: string; value: string | null }[] = [
    { label: "Title", value: form.title || null },
    {
      label: "Type",
      value: form.propertyType
        ? `${form.propertyType} — For ${form.listingType.charAt(0).toUpperCase() + form.listingType.slice(1)}`
        : null,
    },
    {
      label: "Rooms",
      value:
        form.beds && form.baths
          ? `${form.beds} bed${Number(form.beds) !== 1 ? "s" : ""}, ${form.baths} bath${Number(form.baths) !== 1 ? "s" : ""}${form.sqft ? `, ${Number(form.sqft).toLocaleString()} sqft` : ""}`
          : null,
    },
    {
      label: "Location",
      value:
        form.city && form.country
          ? [form.address, form.city, form.state, form.country]
              .filter(Boolean)
              .join(", ")
          : null,
    },
    {
      label: "Price",
      value: form.price
        ? `₦${formatCurrency(form.price)}${form.listingType === "rent" ? " / mo" : ""}${form.negotiable ? " (Negotiable)" : ""}`
        : null,
    },
    { label: "Contact", value: form.contactEmail || null },
    {
      label: "Amenities",
      value:
        form.amenities.length > 0
          ? form.amenities.slice(0, 4).join(", ") +
            (form.amenities.length > 4
              ? ` +${form.amenities.length - 4} more`
              : "")
          : null,
    },
  ];

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 space-y-3">
      <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wide">
        Listing Summary
      </h3>
      <dl className="divide-y divide-slate-100">
        {fields.map(({ label, value }) => (
          <div key={label} className="flex items-start gap-3 py-2.5">
            <dt className="w-24 shrink-0 text-xs font-semibold text-slate-500 pt-0.5">
              {label}
            </dt>
            <dd className="text-sm text-slate-800 font-medium">
              {value ?? (
                <span className="text-slate-300 italic font-normal">
                  Not provided
                </span>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

// ── Error Alert ────────────────────────────────────────────────────────────────
function ErrorAlert({ errors }: { errors: string[] }) {
  if (!errors.length) return null;
  return (
    <div
      role="alert"
      aria-live="assertive"
      className="rounded-xl border border-rose-200 bg-rose-50 p-4"
    >
      <div className="flex items-start gap-3">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          fill="currentColor"
          className="w-5 h-5 text-rose-500 mt-0.5 shrink-0"
        >
          <path
            fillRule="evenodd"
            d="M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Zm-8-5a.75.75 0 0 1 .75.75v4.5a.75.75 0 0 1-1.5 0v-4.5A.75.75 0 0 1 10 5Zm0 10a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z"
            clipRule="evenodd"
          />
        </svg>
        <div>
          <p className="text-sm font-semibold text-rose-700">
            Please fix the following before continuing:
          </p>
          <ul className="mt-1.5 space-y-1">
            {errors.map((err) => (
              <li
                key={err}
                className="text-sm text-rose-600 flex items-start gap-1.5"
              >
                <span aria-hidden="true">•</span>
                {err}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

// ── Page ───────────────────────────────────────────────────────────────────────
export default function PostHousePage() {
  const router = useRouter();
  const { user } = useUser();

  const [step, setStep] = useState<StepKey>(1);
  const [form, setForm] = useState<FormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<string[]>([]);
  const [completedSteps, setCompletedSteps] = useState<Set<StepKey>>(new Set());
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // Image state lives here so it persists across step navigation
  const [imageFiles, setImageFiles] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);

  const handleChange = useCallback((updates: Partial<FormData>) => {
    setForm((prev) => ({ ...prev, ...updates }));
    setErrors([]);
  }, []);

  const handleImagesChange = useCallback(
    (files: File[], previews: string[]) => {
      setImageFiles(files);
      setImagePreviews(previews);
    },
    [],
  );

  // ── Navigation ───────────────────────────────────────────────────────────────
  const handleNext = () => {
    const stepErrors = validateStep(step, form);
    if (stepErrors.length) {
      setErrors(stepErrors);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    setErrors([]);
    setCompletedSteps((prev) => new Set([...prev, step]));
    setStep((prev) => Math.min(prev + 1, 5) as StepKey);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBack = () => {
    setErrors([]);
    setStep((prev) => Math.max(prev - 1, 1) as StepKey);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // ── Submit → Supabase ────────────────────────────────────────────────────────
  const uploadImages = async (files: File[]): Promise<string[]> => {
    if (!user) throw new Error("You must be signed in to upload images.");
    if (files.length === 0) return [];

    const uploadPromises = files.map(async (file) => {
      const ext = file.name.split(".").pop() ?? "jpg";
      const fileName = `${user.id}/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;

      const { error: uploadError } = await supabase.storage
        .from("listing-images")
        .upload(fileName, file, {
          upsert: true,
          contentType: file.type,
        });

      if (uploadError) {
        throw new Error(
          `Upload failed for ${file.name}: ${uploadError.message}`,
        );
      }

      const { data: urlData } = supabase.storage
        .from("listing-images")
        .getPublicUrl(fileName);

      return urlData.publicUrl;
    });

    return Promise.all(uploadPromises);
  };

  const handleSubmit = async () => {
    const stepErrors = validateStep(5, form);
    if (stepErrors.length) {
      setErrors(stepErrors);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (!user) {
      setErrors(["You must be signed in to post a listing."]);
      return;
    }

    setErrors([]);
    setSubmitError(null);
    setSubmitting(true);

    try {
      // ── 1. Upload images to Supabase Storage ────────────────────
      const uploadedUrls = await uploadImages(imageFiles);
      const primaryImageUrl = uploadedUrls.length > 0 ? uploadedUrls[0] : null;

      // ── 2. Build location string ─────────────────────────────────
      const locationParts = [
        form.lga,
        form.city,
        form.state,
        form.country,
      ].filter(Boolean);
      const location = locationParts.join(", ");

      // ── 3. Insert listing row ────────────────────────────────────
      const { data: inserted, error: insertError } = await supabase
        .from("listings")
        .insert({
          title: form.title.trim(),
          price: Number(form.price),
          price_type: form.listingType,
          description: form.description.trim(),
          location,
          type: form.propertyType,
          beds: form.beds ? Number(form.beds) : null,
          baths: form.baths ? Number(form.baths) : null,
          sqft: form.sqft ? Number(form.sqft) : null,
          image_url: primaryImageUrl,
          // Store all images as an array for gallery support
          images: uploadedUrls,
          is_featured: false,
          user_id: user.id,
          // extra metadata stored as JSON-compatible fields
          amenities: form.amenities,
          parking: Number(form.parking),
          year_built: form.yearBuilt ? Number(form.yearBuilt) : null,
          negotiable: form.negotiable,
          available_from: form.availableFrom || null,
          contact_name: form.contactName.trim(),
          contact_email: form.contactEmail.trim(),
          contact_phone: form.contactPhone.trim(),
          address: form.address.trim(),
          city: form.city,
          state: form.state,
          country: form.country,
          zip_code: form.zipCode.trim() || null,
          lga: form.lga.trim() || null,
        })
        .select("id")
        .single();

      if (insertError) {
        throw new Error(insertError.message);
      }

      // ── 4. Redirect to the new listing's detail page ─────────────
      //    This forces the browse page and dashboard to re-fetch
      //    so the new listing immediately appears.
      router.push(`/browse-houses/${inserted.id}?posted=1`);
      router.refresh(); // invalidate Next.js server cache
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "An unexpected error occurred.";
      setSubmitError(message);
      setSubmitting(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // ── Render ───────────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-slate-50">
      {/* ── Page Header ─────────────────────────────────────────── */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <nav
            className="flex items-center gap-2 text-xs text-slate-500 mb-3"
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
            >
              <path
                fillRule="evenodd"
                d="M6.22 4.22a.75.75 0 0 1 1.06 0l3.25 3.25a.75.75 0 0 1 0 1.06l-3.25 3.25a.75.75 0 0 1-1.06-1.06L9.19 8 6.22 5.03a.75.75 0 0 1 0-1.06Z"
                clipRule="evenodd"
              />
            </svg>
            <span className="font-medium text-slate-700">Post a House</span>
          </nav>
          <h1 className="text-3xl font-extrabold text-slate-900">
            Post a House
          </h1>
          <p className="mt-1.5 text-slate-500 text-sm">
            Fill in the details below and your listing will go live within
            seconds.
          </p>
        </div>
      </div>

      {/* ── Form Body ────────────────────────────────────────────── */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        {/* Global submit error */}
        {submitError && (
          <div
            role="alert"
            className="rounded-xl border border-rose-200 bg-rose-50 p-4"
          >
            <div className="flex items-start gap-3">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="w-5 h-5 text-rose-500 mt-0.5 shrink-0"
              >
                <path
                  fillRule="evenodd"
                  d="M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Zm-8-5a.75.75 0 0 1 .75.75v4.5a.75.75 0 0 1-1.5 0v-4.5A.75.75 0 0 1 10 5Zm0 10a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z"
                  clipRule="evenodd"
                />
              </svg>
              <div>
                <p className="text-sm font-semibold text-rose-700">
                  Failed to submit listing
                </p>
                <p className="text-sm text-rose-600 mt-0.5">{submitError}</p>
              </div>
            </div>
          </div>
        )}

        {user ? (
          <>
            {/* Step Progress */}
            <div className="card p-5 sm:p-6">
              <StepProgressBar
                currentStep={step}
                completedSteps={completedSteps}
              />
            </div>

            {/* Form Card */}
            <div className="card p-6 sm:p-8">
              {/* Step heading */}
              <div className="flex items-start gap-4 mb-7">
                <span
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary-50 text-2xl"
                  role="img"
                  aria-hidden="true"
                >
                  {STEPS[step - 1].icon}
                </span>
                <div>
                  <h2 className="text-xl font-bold text-slate-900">
                    Step {step} — {STEPS[step - 1].label}
                  </h2>
                  <p className="text-sm text-slate-500 mt-0.5">
                    {STEPS[step - 1].description}
                  </p>
                </div>
              </div>

              {/* Validation errors */}
              <ErrorAlert errors={errors} />

              {/* Step content */}
              <div className={errors.length ? "mt-5" : ""}>
                {step === 1 && (
                  <Step1Basics form={form} onChange={handleChange} />
                )}
                {step === 2 && (
                  <Step2Details form={form} onChange={handleChange} />
                )}
                {step === 3 && (
                  <Step3Location form={form} onChange={handleChange} />
                )}
                {step === 4 && (
                  <Step4Pricing form={form} onChange={handleChange} />
                )}
                {step === 5 && (
                  <div className="space-y-8">
                    <Step5Contact
                      form={form}
                      onChange={handleChange}
                      imageFiles={imageFiles}
                      imagePreviews={imagePreviews}
                      onImagesChange={handleImagesChange}
                    />
                    <ReviewSummary form={form} />
                  </div>
                )}
              </div>

              {/* Navigation */}
              <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between gap-4">
                {/* Back Button */}
                <button
                  type="button"
                  onClick={handleBack}
                  disabled={step === 1}
                  className="btn-secondary disabled:opacity-40 disabled:pointer-events-none gap-2"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    className="w-4 h-4"
                  >
                    <path
                      fillRule="evenodd"
                      d="M17 10a.75.75 0 0 1-.75.75H5.612l4.158 3.96a.75.75 0 1 1-1.04 1.08l-5.5-5.25a.75.75 0 0 1 0-1.08l5.5-5.25a.75.75 0 1 1 1.04 1.08L5.612 9.25H16.25A.75.75 0 0 1 17 10Z"
                      clipRule="evenodd"
                    />
                  </svg>
                  Back
                </button>

                {/* Step dots */}
                <div className="flex items-center gap-2" aria-hidden="true">
                  {STEPS.map((s) => (
                    <span
                      key={s.id}
                      className={[
                        "h-1.5 rounded-full transition-all duration-300",
                        s.id === step
                          ? "w-6 bg-primary-600"
                          : completedSteps.has(s.id)
                            ? "w-2 bg-primary-400"
                            : "w-2 bg-slate-200",
                      ].join(" ")}
                    />
                  ))}
                </div>

                {/* Next / Submit */}
                {step < 5 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="btn-primary gap-2"
                  >
                    Continue
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      className="w-4 h-4"
                    >
                      <path
                        fillRule="evenodd"
                        d="M3 10a.75.75 0 0 1 .75-.75h10.638L10.23 5.29a.75.75 0 1 1 1.04-1.08l5.5 5.25a.75.75 0 0 1 0 1.08l-5.5 5.25a.75.75 0 1 1-1.04-1.08l4.158-3.96H3.75A.75.75 0 0 1 3 10Z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleSubmit}
                    disabled={submitting}
                    className="btn-primary gap-2 min-w-[160px] justify-center disabled:opacity-70"
                  >
                    {submitting ? "Publishing..." : "Publish Listing"}
                  </button>
                )}
              </div>
            </div>
          </>
        ) : (
          <div className="card my-10 p-10 flex flex-col items-center text-center border-2 border-dashed border-slate-200">
            <div className="h-16 w-16 bg-primary-50 text-primary-600 rounded-full flex items-center justify-center mb-4">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="w-8 h-8"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-slate-900">
              Ready to post a listing?
            </h3>
            <p className="text-slate-500 mt-2 mb-8 max-w-xs">
              Sign in to your account to access the listing creator and manage
              your posts or sign up to create an account.
            </p>
          </div>
        )}

        {/* Help note */}
        <p className="text-center text-xs text-slate-400">
          Need help?{" "}
          <a
            href="mailto:support@housemarket.com"
            className="text-primary-600 hover:underline font-medium"
          >
            Contact our support team
          </a>{" "}
          — we&apos;re happy to assist you get listed.
        </p>
      </div>
    </div>
  );
}

/////////////////////////////////////////////////////////////////
//
//
//
