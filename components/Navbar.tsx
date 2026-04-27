"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  SignInButton,
  SignUpButton,
  SignedIn,
  SignedOut,
  UserButton,
} from "@clerk/nextjs";

// ── Types ──────────────────────────────────────────────────────────────────────
interface NavLink {
  label: string;
  href: string;
}

// ── Constants ──────────────────────────────────────────────────────────────────
const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Browse Houses", href: "/browse-houses" },
  { label: "Dashboard", href: "/dashboard" },
];

// ── Helpers ────────────────────────────────────────────────────────────────────
function useScrolled(threshold = 10): boolean {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll(); // run once on mount
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);

  return scrolled;
}

// ── NavBrand ───────────────────────────────────────────────────────────────────
function NavBrand() {
  return (
    <Link
      href="/"
      className="flex items-center gap-2 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded-lg"
      aria-label="HouseMarket — go to homepage"
    >
      {/* Logo icon */}
      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-600 text-white shadow-sm group-hover:bg-primary-700 transition-colors duration-200">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="w-5 h-5"
          aria-hidden="true"
        >
          <path d="M11.47 3.841a.75.75 0 0 1 1.06 0l8.69 8.69a.75.75 0 1 0 1.06-1.061l-8.689-8.69a2.25 2.25 0 0 0-3.182 0l-8.69 8.69a.75.75 0 1 0 1.061 1.06l8.69-8.689Z" />
          <path d="m12 5.432 8.159 8.159c.03.03.06.058.091.086v6.198c0 1.035-.84 1.875-1.875 1.875H15a.75.75 0 0 1-.75-.75v-4.5a.75.75 0 0 0-.75-.75h-3a.75.75 0 0 0-.75.75V21a.75.75 0 0 1-.75.75H5.625a1.875 1.875 0 0 1-1.875-1.875v-6.198a2.29 2.29 0 0 0 .091-.086L12 5.432Z" />
        </svg>
      </span>

      {/* Wordmark */}
      <span className="text-base font-bold tracking-tight text-slate-900">
        House<span className="text-primary-600">Market</span>
      </span>
    </Link>
  );
}

// ── NavItem ────────────────────────────────────────────────────────────────────
interface NavItemProps {
  href: string;
  label: string;
  isActive: boolean;
  onClick?: () => void;
}

function NavItem({ href, label, isActive, onClick }: NavItemProps) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={[
        "nav-link",
        isActive ? "nav-link-active" : "",
      ]
        .filter(Boolean)
        .join(" ")}
      aria-current={isActive ? "page" : undefined}
    >
      {label}
    </Link>
  );
}

// ── AuthButtons ────────────────────────────────────────────────────────────────
function AuthButtons({ mobile = false }: { mobile?: boolean }) {
  if (mobile) {
    return (
      <div className="flex flex-col gap-2 pt-2 border-t border-slate-100">
        <SignedOut>
          <SignInButton mode="modal">
            <button className="btn-secondary w-full justify-center">
              Sign In
            </button>
          </SignInButton>
          <SignUpButton mode="modal">
            <button className="btn-primary w-full justify-center">
              Sign Up
            </button>
          </SignUpButton>
        </SignedOut>
        <SignedIn>
          <div className="flex items-center gap-3 px-1 py-2">
            <UserButton
              afterSignOutUrl="/"
              appearance={{
                elements: {
                  avatarBox: "w-9 h-9",
                },
              }}
            />
            <span className="text-sm font-medium text-slate-700">My Account</span>
          </div>
        </SignedIn>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <SignedOut>
        <SignInButton mode="modal">
          <button className="btn-secondary">Sign In</button>
        </SignInButton>
        <SignUpButton mode="modal">
          <button className="btn-primary">Sign Up</button>
        </SignUpButton>
      </SignedOut>
      <SignedIn>
        <UserButton
          afterSignOutUrl="/"
          appearance={{
            elements: {
              avatarBox: "w-9 h-9",
            },
          }}
        />
      </SignedIn>
    </div>
  );
}

// ── HamburgerButton ────────────────────────────────────────────────────────────
interface HamburgerButtonProps {
  open: boolean;
  onClick: () => void;
}

function HamburgerButton({ open, onClick }: HamburgerButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={open ? "Close navigation menu" : "Open navigation menu"}
      aria-expanded={open}
      aria-controls="mobile-menu"
      className="inline-flex items-center justify-center rounded-lg p-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
    >
      <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
      <svg
        className="h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.75}
        stroke="currentColor"
        aria-hidden="true"
      >
        {open ? (
          // X icon
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M6 18 18 6M6 6l12 12"
          />
        ) : (
          // Hamburger icon
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
          />
        )}
      </svg>
    </button>
  );
}

// ── Navbar (default export) ────────────────────────────────────────────────────
export default function Navbar() {
  const pathname = usePathname();
  const scrolled = useScrolled();
  const [menuOpen, setMenuOpen] = useState(false);

  // Close mobile menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Prevent body scroll while mobile menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header
        className={[
          "sticky top-0 z-40 w-full transition-all duration-300",
          scrolled
            ? "glass border-b border-slate-200/70 shadow-sm"
            : "bg-white border-b border-slate-200",
        ].join(" ")}
        role="banner"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between gap-6">
            {/* Brand */}
            <NavBrand />

            {/* Desktop nav links */}
            <nav
              className="hidden md:flex items-center gap-7"
              aria-label="Primary navigation"
            >
              {NAV_LINKS.map((link) => (
                <NavItem
                  key={link.href}
                  href={link.href}
                  label={link.label}
                  isActive={isActive(link.href)}
                />
              ))}
            </nav>

            {/* Desktop right-side actions */}
            <div className="hidden md:flex items-center gap-3">
              {/* "Post a House" CTA */}
              <Link
                href="/post-house"
                className={[
                  "btn-accent",
                  isActive("/post-house") ? "ring-2 ring-accent-400 ring-offset-1" : "",
                ].join(" ")}
                aria-current={isActive("/post-house") ? "page" : undefined}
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
                Post a House
              </Link>

              {/* Auth controls */}
              <AuthButtons />
            </div>

            {/* Mobile hamburger */}
            <div className="flex md:hidden">
              <HamburgerButton
                open={menuOpen}
                onClick={() => setMenuOpen((prev) => !prev)}
              />
            </div>
          </div>
        </div>

        {/* ── Mobile Menu Panel ─────────────────────────── */}
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className={[
            "md:hidden overflow-hidden transition-all duration-300 ease-in-out",
            menuOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0",
          ].join(" ")}
        >
          <nav
            className="flex flex-col gap-1 px-4 pb-4 pt-2 border-t border-slate-100"
            aria-label="Mobile primary navigation"
          >
            {/* Nav links */}
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={[
                  "flex items-center rounded-lg px-3 py-2.5 text-sm font-medium transition-colors duration-150",
                  isActive(link.href)
                    ? "bg-primary-50 text-primary-700"
                    : "text-slate-700 hover:bg-slate-100 hover:text-slate-900",
                ].join(" ")}
              >
                {link.label}
                {isActive(link.href) && (
                  <span className="ml-auto h-1.5 w-1.5 rounded-full bg-primary-600" />
                )}
              </Link>
            ))}

            {/* "Post a House" CTA */}
            <Link
              href="/post-house"
              onClick={() => setMenuOpen(false)}
              aria-current={isActive("/post-house") ? "page" : undefined}
              className={[
                "flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold transition-colors duration-150",
                isActive("/post-house")
                  ? "bg-accent-50 text-accent-700"
                  : "text-accent-600 hover:bg-accent-50 hover:text-accent-700",
              ].join(" ")}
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
              Post a House
            </Link>

            {/* Auth controls */}
            <AuthButtons mobile />
          </nav>
        </div>
      </header>

      {/* Backdrop overlay for mobile menu */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-30 bg-slate-900/20 backdrop-blur-sm md:hidden"
          aria-hidden="true"
          onClick={() => setMenuOpen(false)}
        />
      )}
    </>
  );
}
