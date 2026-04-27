import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: {
    default: "HouseMarket — Find Your Dream Home",
    template: "%s | HouseMarket",
  },
  description:
    "Browse thousands of houses for sale and rent, or list your own property on HouseMarket.",
  keywords: ["real estate", "houses for sale", "property listing", "rent", "buy house"],
  authors: [{ name: "HouseMarket Team" }],
  openGraph: {
    title: "HouseMarket — Find Your Dream Home",
    description:
      "Browse thousands of houses for sale and rent, or list your own property on HouseMarket.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "HouseMarket — Find Your Dream Home",
    description:
      "Browse thousands of houses for sale and rent, or list your own property on HouseMarket.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en" suppressHydrationWarning>
        <body className="min-h-screen flex flex-col bg-slate-50 font-sans antialiased">
          {/* ── Global Navigation ───────────────────────── */}
          <Navbar />

          {/* ── Page Content ────────────────────────────── */}
          <main className="flex-1">{children}</main>

          {/* ── Global Footer ───────────────────────────── */}
          <footer className="border-t border-slate-200 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-sm text-slate-500">
                  &copy; {new Date().getFullYear()}{" "}
                  <span className="font-semibold text-primary-600">HouseMarket</span>. All rights
                  reserved.
                </p>
                <nav className="flex items-center gap-6" aria-label="Footer navigation">
                  <a
                    href="/browse-houses"
                    className="text-sm text-slate-500 hover:text-primary-600 transition-colors duration-200"
                  >
                    Browse Houses
                  </a>
                  <a
                    href="/post-house"
                    className="text-sm text-slate-500 hover:text-primary-600 transition-colors duration-200"
                  >
                    Post a House
                  </a>
                  <a
                    href="#"
                    className="text-sm text-slate-500 hover:text-primary-600 transition-colors duration-200"
                  >
                    Privacy Policy
                  </a>
                  <a
                    href="#"
                    className="text-sm text-slate-500 hover:text-primary-600 transition-colors duration-200"
                  >
                    Terms of Service
                  </a>
                </nav>
              </div>
            </div>
          </footer>
        </body>
      </html>
    </ClerkProvider>
  );
}
