import Link from "next/link";

// ── Static data ────────────────────────────────────────────────────────────────
const STATS = [
  { value: "8,400+", label: "Active Listings" },
  { value: "5,200+", label: "Happy Families" },
  { value: "36+", label: "States Covered" },
  { value: "98%", label: "Satisfaction Rate" },
];

const FEATURES = [
  {
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-6 h-6"
      >
        <path d="M11.47 3.841a.75.75 0 0 1 1.06 0l8.69 8.69a.75.75 0 1 0 1.06-1.061l-8.689-8.69a2.25 2.25 0 0 0-3.182 0l-8.69 8.69a.75.75 0 1 0 1.061 1.06l8.69-8.689Z" />
        <path d="m12 5.432 8.159 8.159c.03.03.06.058.091.086v6.198c0 1.035-.84 1.875-1.875 1.875H15a.75.75 0 0 1-.75-.75v-4.5a.75.75 0 0 0-.75-.75h-3a.75.75 0 0 0-.75.75V21a.75.75 0 0 1-.75.75H5.625a1.875 1.875 0 0 1-1.875-1.875v-6.198a2.29 2.29 0 0 0 .091-.086L12 5.432Z" />
      </svg>
    ),
    title: "Wide Selection",
    description:
      "Explore thousands of verified listings across apartments, townhouses, villas, and more — all in one place.",
  },
  {
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-6 h-6"
      >
        <path
          fillRule="evenodd"
          d="M12 1.5a5.25 5.25 0 0 0-5.25 5.25v3a3 3 0 0 0-3 3v6.75a3 3 0 0 0 3 3h10.5a3 3 0 0 0 3-3v-6.75a3 3 0 0 0-3-3v-3c0-2.9-2.35-5.25-5.25-5.25Zm3.75 8.25v-3a3.75 3.75 0 1 0-7.5 0v3h7.5Z"
          clipRule="evenodd"
        />
      </svg>
    ),
    title: "Secure & Trusted",
    description:
      "Every listing is reviewed and every transaction is protected. Your privacy and security are our top priorities.",
  },
  {
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-6 h-6"
      >
        <path
          fillRule="evenodd"
          d="m11.54 22.351.07.04.028.016a.76.76 0 0 0 .723 0l.028-.015.071-.041a16.975 16.975 0 0 0 1.144-.742 19.58 19.58 0 0 0 2.683-2.282c1.944-2.003 3.5-4.697 3.5-8.124a6.75 6.75 0 0 0-13.5 0c0 3.428 1.555 6.121 3.5 8.124a19.58 19.58 0 0 0 2.683 2.282 16.975 16.975 0 0 0 1.144.742ZM12 13.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"
          clipRule="evenodd"
        />
      </svg>
    ),
    title: "Precise Location Search",
    description:
      "Find homes by city, neighbourhood, or exact address with our advanced map-based search tools.",
  },
  {
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-6 h-6"
      >
        <path d="M4.5 6.375a4.125 4.125 0 1 1 8.25 0 4.125 4.125 0 0 1-8.25 0ZM14.25 8.625a3.375 3.375 0 1 1 6.75 0 3.375 3.375 0 0 1-6.75 0ZM1.5 19.125a7.125 7.125 0 0 1 14.25 0v.003l-.001.119a.75.75 0 0 1-.363.63 13.067 13.067 0 0 1-6.761 1.873c-2.472 0-4.786-.684-6.76-1.873a.75.75 0 0 1-.364-.63l-.001-.122ZM17.25 19.128l-.001.144a2.25 2.25 0 0 1-.233.96 10.088 10.088 0 0 0 5.06-1.01.75.75 0 0 0 .42-.643 4.875 4.875 0 0 0-6.957-4.611 8.586 8.586 0 0 1 1.71 5.157v.003Z" />
      </svg>
    ),
    title: "Connect Directly",
    description:
      "Message sellers and landlords directly through our platform — no middlemen, no hidden fees.",
  },
  {
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-6 h-6"
      >
        <path d="M12 7.5a2.25 2.25 0 1 0 0 4.5 2.25 2.25 0 0 0 0-4.5Z" />
        <path
          fillRule="evenodd"
          d="M1.5 4.875C1.5 3.839 2.34 3 3.375 3h17.25c1.035 0 1.875.84 1.875 1.875v9.75c0 1.036-.84 1.875-1.875 1.875H3.375A1.875 1.875 0 0 1 1.5 14.625v-9.75ZM8.25 9.75a3.75 3.75 0 1 1 7.5 0 3.75 3.75 0 0 1-7.5 0ZM18.75 9a.75.75 0 0 0-.75.75v.008c0 .414.336.75.75.75h.008a.75.75 0 0 0 .75-.75V9.75a.75.75 0 0 0-.75-.75h-.008ZM4.5 9.75A.75.75 0 0 1 5.25 9h.008a.75.75 0 0 1 .75.75v.008a.75.75 0 0 1-.75.75H5.25a.75.75 0 0 1-.75-.75V9.75Z"
          clipRule="evenodd"
        />
        <path d="M2.25 18a.75.75 0 0 0 0 1.5c5.4 0 10.63.722 15.6 2.075 1.19.324 2.4-.558 2.4-1.82V18.75a.75.75 0 0 0-.75-.75H2.25Z" />
      </svg>
    ),
    title: "Flexible Pricing",
    description:
      "Filter by budget, negotiate with owners, and discover affordable options that match your lifestyle.",
  },
  {
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-6 h-6"
      >
        <path
          fillRule="evenodd"
          d="M9 4.5a.75.75 0 0 1 .721.544l.813 2.846a3.75 3.75 0 0 0 2.576 2.576l2.846.813a.75.75 0 0 1 0 1.442l-2.846.813a3.75 3.75 0 0 0-2.576 2.576l-.813 2.846a.75.75 0 0 1-1.442 0l-.813-2.846a3.75 3.75 0 0 0-2.576-2.576l-2.846-.813a.75.75 0 0 1 0-1.442l2.846-.813A3.75 3.75 0 0 0 7.466 7.89l.813-2.846A.75.75 0 0 1 9 4.5ZM18 1.5a.75.75 0 0 1 .728.568l.258 1.036c.236.94.97 1.674 1.91 1.91l1.036.258a.75.75 0 0 1 0 1.456l-1.036.258c-.94.236-1.674.97-1.91 1.91l-.258 1.036a.75.75 0 0 1-1.456 0l-.258-1.036a2.625 2.625 0 0 0-1.91-1.91l-1.036-.258a.75.75 0 0 1 0-1.456l1.036-.258a2.625 2.625 0 0 0 1.91-1.91l.258-1.036A.75.75 0 0 1 18 1.5ZM16.5 15a.75.75 0 0 1 .712.513l.394 1.183c.15.447.5.799.948.948l1.183.395a.75.75 0 0 1 0 1.422l-1.183.395c-.447.15-.799.5-.948.948l-.395 1.183a.75.75 0 0 1-1.422 0l-.395-1.183a1.5 1.5 0 0 0-.948-.948l-1.183-.395a.75.75 0 0 1 0-1.422l1.183-.395c.447-.15.799-.5.948-.948l.395-1.183A.75.75 0 0 1 16.5 15Z"
          clipRule="evenodd"
        />
      </svg>
    ),
    title: "Smart Recommendations",
    description:
      "Our AI-powered engine learns your preferences and surfaces the most relevant listings just for you.",
  },
];

const PROPERTY_TYPES = [
  { label: "Apartment", emoji: "🏢", count: "2,100+" },
  { label: "Villa", emoji: "🏡", count: "1,200+" },
  { label: "Townhouse", emoji: "🏘️", count: "980+" },
  { label: "Studio", emoji: "🛋️", count: "640+" },
  { label: "Duplex", emoji: "🏠", count: "520+" },
  { label: "Commercial", emoji: "🏬", count: "310+" },
];

// ── Components ─────────────────────────────────────────────────────────────────
function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-white">
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -top-40 -right-40 h-[600px] w-[600px] rounded-full bg-primary-50 opacity-60 blur-3xl" />
        <div className="absolute -bottom-20 -left-40 h-[400px] w-[400px] rounded-full bg-accent-50 opacity-50 blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Left — copy */}
          <div className="flex-1 text-center lg:text-left">
            {/* Badge */}
            <span className="inline-flex items-center gap-2 rounded-full bg-primary-50 px-4 py-1.5 text-sm font-medium text-primary-700 ring-1 ring-primary-200 mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-500" />
              </span>
              Over 8,000 listings available today
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 text-balance leading-tight">
              Find Your{" "}
              <span className="relative whitespace-nowrap">
                <span className="relative z-10 text-primary-600">
                  Dream Home
                </span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 418 42"
                  className="absolute -bottom-2 left-0 h-[0.55em] w-full fill-primary-200"
                  preserveAspectRatio="none"
                >
                  <path d="M203.371.916c-26.013-2.078-76.686 1.963-124.73 9.946L67.3 12.749C35.421 18.062 18.2 21.766 6.004 25.934 1.244 27.561.828 27.778.874 28.61c.07 1.214.828 1.121 9.595-1.176 9.072-2.377 17.15-3.92 39.246-7.496C123.565 7.986 157.869 4.492 195.942 5.046c7.461.108 19.25 1.696 19.17 2.582-.107 1.183-7.874 4.31-25.75 10.366-21.992 7.45-35.43 12.534-36.701 13.884-2.173 2.308-.202 4.407 4.442 4.734 2.654.187 3.263.157 15.593-.78 35.401-2.686 57.944-3.488 88.365-3.143 46.327.526 75.721 2.23 130.788 7.001 19.821 1.74 48.056 4.708 52.87 5.076l.Cola" />
                </svg>
              </span>{" "}
              with Ease
            </h1>

            <p className="mt-6 text-lg text-slate-600 leading-relaxed max-w-xl mx-auto lg:mx-0">
              Browse thousands of verified property listings across Nigeria —
              from cosy studios in Lagos to sprawling villas in Abuja. Buy,
              rent, or sell with confidence on HouseMarket.
            </p>

            {/* CTA buttons */}
            <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <Link
                href="/browse-houses"
                className="btn-primary text-base px-7 py-3"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="w-5 h-5"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M9 3.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11ZM2 9a7 7 0 1 1 12.452 4.391l3.328 3.329a.75.75 0 1 1-1.06 1.06l-3.329-3.328A7 7 0 0 1 2 9Z"
                    clipRule="evenodd"
                  />
                </svg>
                Browse Houses
              </Link>
              <Link
                href="/post-house"
                className="btn-accent text-base px-7 py-3"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="w-5 h-5"
                  aria-hidden="true"
                >
                  <path d="M10.75 4.75a.75.75 0 0 0-1.5 0v4.5h-4.5a.75.75 0 0 0 0 1.5h4.5v4.5a.75.75 0 0 0 1.5 0v-4.5h4.5a.75.75 0 0 0 0-1.5h-4.5v-4.5Z" />
                </svg>
                Post a House
              </Link>
            </div>

            {/* Social proof */}
            <div className="mt-10 flex items-center gap-4 justify-center lg:justify-start">
              <div className="flex -space-x-2">
                {[
                  "bg-primary-400",
                  "bg-accent-400",
                  "bg-emerald-400",
                  "bg-violet-400",
                  "bg-rose-400",
                ].map((color, i) => (
                  <span
                    key={i}
                    className={`inline-flex h-9 w-9 items-center justify-center rounded-full ${color} ring-2 ring-white text-white text-xs font-bold`}
                  >
                    {String.fromCharCode(65 + i)}
                  </span>
                ))}
              </div>
              <p className="text-sm text-slate-600">
                <span className="font-semibold text-slate-900">5,200+</span>{" "}
                Nigerian families already found their home
              </p>
            </div>
          </div>

          {/* Right — hero card visual */}
          <div className="flex-1 w-full max-w-md lg:max-w-none">
            <div className="relative rounded-xl bg-gradient-to-br from-primary-600 to-primary-800 p-1 shadow-2xl">
              <div className="rounded-xl bg-slate-100 overflow-hidden">
                {/* Simulated house image placeholder */}
                <div className="relative h-56 sm:h-72 bg-gradient-to-br from-primary-100 via-sky-100 to-blue-200 flex items-end">
                  {/* Sun */}
                  <div className="absolute top-6 right-8 h-14 w-14 rounded-full bg-yellow-300 shadow-lg shadow-yellow-200" />
                  {/* Clouds */}
                  <div className="absolute top-8 left-8 h-8 w-24 rounded-full bg-white/70" />
                  <div className="absolute top-12 left-16 h-6 w-16 rounded-full bg-white/50" />
                  {/* House */}
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex flex-col items-center">
                    {/* Roof */}
                    <div className="w-0 h-0 border-l-[60px] border-r-[60px] border-b-[50px] border-l-transparent border-r-transparent border-b-accent-500" />
                    {/* Chimney */}
                    <div className="absolute -top-4 right-10 h-8 w-4 bg-slate-600 rounded-t" />
                    {/* Walls */}
                    <div className="w-28 h-24 bg-white border-2 border-slate-200 relative">
                      {/* Door */}
                      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-14 bg-primary-700 rounded-t-lg" />
                      {/* Windows */}
                      <div className="absolute top-4 left-3 w-7 h-7 bg-sky-200 border-2 border-slate-300 rounded-sm" />
                      <div className="absolute top-4 right-3 w-7 h-7 bg-sky-200 border-2 border-slate-300 rounded-sm" />
                    </div>
                    {/* Ground */}
                    <div className="w-48 h-4 bg-emerald-400 rounded-full" />
                  </div>
                </div>

                {/* Card info */}
                <div className="p-4 bg-white">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-medium text-primary-600 uppercase tracking-wide">
                        Featured Listing
                      </p>
                      <h3 className="mt-0.5 text-base font-bold text-slate-900">
                        3-Bed Family Home
                      </h3>
                      <p className="mt-0.5 flex items-center gap-1 text-sm text-slate-500">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 16 16"
                          fill="currentColor"
                          className="w-3.5 h-3.5 text-primary-500"
                          aria-hidden="true"
                        >
                          <path
                            fillRule="evenodd"
                            d="m7.539 14.841.003.003.002.002a.755.755 0 0 0 .912 0l.002-.002.003-.003.012-.009a5.57 5.57 0 0 0 .19-.153 15.588 15.588 0 0 0 2.046-2.082c1.101-1.362 2.291-3.342 2.291-5.597a5 5 0 0 0-10 0c0 2.255 1.19 4.235 2.29 5.597a15.591 15.591 0 0 0 2.046 2.082 8.916 8.916 0 0 0 .189.153l.012.01ZM8 8.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"
                            clipRule="evenodd"
                          />
                        </svg>
                        Lekki Phase 1, Lagos
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-extrabold text-primary-700">
                        ₦120,000,000
                      </p>
                      <span className="badge-primary text-[10px] mt-0.5">
                        For Sale
                      </span>
                    </div>
                  </div>

                  {/* Amenities */}
                  <div className="mt-3 flex items-center gap-3 text-xs text-slate-500 border-t border-slate-100 pt-3">
                    <span className="flex items-center gap-1">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 16 16"
                        fill="currentColor"
                        className="w-3.5 h-3.5"
                        aria-hidden="true"
                      >
                        <path d="M2 6.342a3.375 3.375 0 0 1 6-.027 3.375 3.375 0 0 1 6 .027V12.5a.5.5 0 0 1-.5.5h-4a.5.5 0 0 1-.5-.5V9.315a1.378 1.378 0 0 0-2 0V12.5a.5.5 0 0 1-.5.5h-4a.5.5 0 0 1-.5-.5V6.342Z" />
                      </svg>
                      3 Beds
                    </span>
                    <span className="flex items-center gap-1">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 16 16"
                        fill="currentColor"
                        className="w-3.5 h-3.5"
                        aria-hidden="true"
                      >
                        <path
                          fillRule="evenodd"
                          d="M1 9a.75.75 0 0 1 .75-.75H8V3.56L6.78 4.78a.75.75 0 0 1-1.06-1.06l2.5-2.5a.75.75 0 0 1 1.06 0l2.5 2.5a.75.75 0 1 1-1.06 1.06L9.5 3.56v4.69h6.25a.75.75 0 0 1 0 1.5H9.5v.75a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V9Z"
                          clipRule="evenodd"
                        />
                      </svg>
                      2 Baths
                    </span>
                    <span className="flex items-center gap-1">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 16 16"
                        fill="currentColor"
                        className="w-3.5 h-3.5"
                        aria-hidden="true"
                      >
                        <path d="M1 2.75A.75.75 0 0 1 1.75 2h12.5a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-1.5 0V3.5h-4.75v9h1.25a.75.75 0 0 1 0 1.5H6a.75.75 0 0 1 0-1.5h1.25v-9H2.5v.75a.75.75 0 0 1-1.5 0v-1.5Z" />
                      </svg>
                      1,850 sqft
                    </span>
                    <span className="ml-auto flex items-center gap-0.5 text-amber-500 font-semibold">
                      ★ 4.9
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-4 -left-4 hidden lg:flex items-center gap-2 rounded-2xl bg-white px-4 py-3 shadow-card border border-slate-100">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600 text-lg">
                ✓
              </span>
              <div>
                <p className="text-xs font-semibold text-slate-900">
                  Verified Listings
                </p>
                <p className="text-xs text-slate-500">
                  100% checked & confirmed
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function StatsSection() {
  return (
    <section className="bg-primary-600" aria-label="Platform statistics">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <dl className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-1">
              <dt className="text-3xl sm:text-4xl font-extrabold text-white">
                {stat.value}
              </dt>
              <dd className="text-sm font-medium text-primary-200">
                {stat.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function PropertyTypesSection() {
  return (
    <section
      className="section bg-white"
      aria-labelledby="property-types-heading"
    >
      <div className="container-xl">
        <div className="text-center mb-12">
          <span className="badge-primary mb-3">Explore by Type</span>
          <h2
            id="property-types-heading"
            className="text-3xl font-extrabold text-slate-900 mt-2"
          >
            What Are You Looking For?
          </h2>
          <p className="mt-3 text-slate-500 max-w-xl mx-auto">
            We carry every property type across Nigeria. Pick a category and
            dive straight into listings tailored to your needs.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {PROPERTY_TYPES.map((type) => (
            <Link
              key={type.label}
              href={`/browse-houses?type=${type.label.toLowerCase()}`}
              className="group card p-5 flex flex-col items-center gap-3 hover:border-primary-200 hover:shadow-md hover:-translate-y-1 transition-all duration-200"
            >
              <span className="text-3xl" role="img" aria-label={type.label}>
                {type.emoji}
              </span>
              <div className="text-center">
                <p className="text-sm font-semibold text-slate-800 group-hover:text-primary-700 transition-colors">
                  {type.label}
                </p>
                <p className="text-xs text-slate-400 mt-0.5">{type.count}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturesSection() {
  return (
    <section className="section bg-slate-50" aria-labelledby="features-heading">
      <div className="container-xl">
        <div className="text-center mb-14">
          <span className="badge-accent mb-3">Why HouseMarket</span>
          <h2
            id="features-heading"
            className="text-3xl font-extrabold text-slate-900 mt-2"
          >
            Everything You Need, All in One Place
          </h2>
          <p className="mt-3 text-slate-500 max-w-xl mx-auto">
            From search to keys-in-hand, HouseMarket provides all the tools and
            trust you need to find or list a property seamlessly.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feature) => (
            <div
              key={feature.title}
              className="card p-6 group hover:shadow-md hover:-translate-y-1 transition-all duration-200"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-50 text-primary-600 group-hover:bg-primary-600 group-hover:text-white transition-colors duration-200 mb-4">
                {feature.icon}
              </div>
              <h3 className="text-base font-bold text-slate-900">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm text-slate-500 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CtaBannerSection() {
  return (
    <section
      className="section bg-gradient-to-r from-primary-700 via-primary-600 to-primary-500"
      aria-labelledby="cta-heading"
    >
      <div className="container-xl text-center">
        <h2
          id="cta-heading"
          className="text-3xl sm:text-4xl font-extrabold text-white text-balance"
        >
          Ready to List Your Nigerian Property?
        </h2>
        <p className="mt-4 text-primary-100 max-w-xl mx-auto text-lg">
          Reach thousands of Nigerian buyers and renters in minutes. Create your
          free listing today and let your property shine.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/post-house"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-8 py-3.5 text-sm font-bold text-primary-700 shadow hover:bg-primary-50 transition-colors duration-200"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              className="w-5 h-5"
              aria-hidden="true"
            >
              <path d="M10.75 4.75a.75.75 0 0 0-1.5 0v4.5h-4.5a.75.75 0 0 0 0 1.5h4.5v4.5a.75.75 0 0 0 1.5 0v-4.5h4.5a.75.75 0 0 0 0-1.5h-4.5v-4.5Z" />
            </svg>
            Post a House Free
          </Link>
          <Link
            href="/browse-houses"
            className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-white/40 px-8 py-3.5 text-sm font-bold text-white hover:bg-white/10 transition-colors duration-200"
          >
            Browse Listings
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              className="w-4 h-4"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M3 10a.75.75 0 0 1 .75-.75h10.638L10.23 5.29a.75.75 0 1 1 1.04-1.08l5.5 5.25a.75.75 0 0 1 0 1.08l-5.5 5.25a.75.75 0 1 1-1.04-1.08l4.158-3.96H3.75A.75.75 0 0 1 3 10Z"
                clipRule="evenodd"
              />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}

// ── Page ───────────────────────────────────────────────────────────────────────
export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <PropertyTypesSection />
      <FeaturesSection />
      <CtaBannerSection />
    </>
  );
}
