import { SignUp } from "@clerk/nextjs";

export default function SignUpPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4 py-16">
      <div className="w-full flex flex-col items-center gap-6">
        {/* Page heading */}
        <div className="text-center">
          <h1 className="text-2xl font-extrabold text-slate-900">
            Join <span className="text-primary-600">HouseMarket</span>
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Create your free account and start browsing or listing properties
            today.
          </p>
        </div>

        {/* Clerk SignUp component */}
        <SignUp
          fallbackRedirectUrl="/"
          signInFallbackRedirectUrl="/sign-in"
          appearance={{
            elements: {
              rootBox: "w-full max-w-md",
              card: "rounded-2xl shadow-card border border-slate-100",
              headerTitle: "hidden",
              headerSubtitle: "hidden",
              socialButtonsBlockButton:
                "rounded-lg border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors",
              formButtonPrimary:
                "bg-primary-600 hover:bg-primary-700 rounded-lg text-sm font-semibold transition-colors",
              footerActionLink:
                "text-primary-600 hover:text-primary-800 font-semibold",
              formFieldInput:
                "rounded-lg border-slate-300 text-sm focus:ring-primary-500 focus:border-primary-500",
              identityPreviewEditButton: "text-primary-600",
            },
          }}
        />
      </div>
    </div>
  );
}
