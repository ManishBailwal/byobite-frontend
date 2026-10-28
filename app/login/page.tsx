
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  Heart,
  LockKeyhole,
  Mail,
  UtensilsCrossed,
} from "lucide-react";

import { COLORS } from "../../lib/colors";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  return (
    <main
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-10 sm:px-6"
      style={{
        backgroundColor: COLORS.background,
        color: COLORS.text,
      }}
    >
      {/* Decorative background */}
      <div
        className="pointer-events-none absolute -left-28 -top-28 h-80 w-80 rounded-full blur-3xl"
        style={{ backgroundColor: COLORS.primaryLight }}
      />

      <div
        className="pointer-events-none absolute -bottom-32 -right-24 h-96 w-96 rounded-full blur-3xl"
        style={{ backgroundColor: COLORS.accent, opacity: 0.65 }}
      />

      <div className="relative z-10 w-full max-w-md">
       

        {/* Login card */}
        <div
          className="rounded-[2rem] border p-6 shadow-xl sm:p-9"
          style={{
            backgroundColor: COLORS.surface,
            borderColor: COLORS.border,
            boxShadow: `0 24px 70px ${COLORS.shadow}`,
          }}
        >
          <Link
            href="/"
            className="mb-7 inline-flex items-center gap-2 text-sm transition-opacity hover:opacity-70"
            style={{ color: COLORS.textSecondary }}
          >
            <ArrowLeft size={16} />
            Back to home
          </Link>

          {/* Heart icon + BYOBite brand */}
          <div className="mb-5 flex items-center gap-3">
            <div
              className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl"
              style={{
                backgroundColor: COLORS.primaryLight,
                color: COLORS.primary,
              }}
            >
              <Heart size={27} />
            </div>

             <div
            className="flex h-12 w-12 items-center justify-center rounded-2xl"
            style={{
              backgroundColor: COLORS.primary,
              color: COLORS.textInverse,
            }}
          >
            <UtensilsCrossed size={24} />
          </div>

            <span
              className="text-xl font-bold tracking-tight sm:text-2xl"
              style={{ color: COLORS.primary }}
            >
              BYOBite
            </span>
          </div>

          <h1
            className="text-3xl font-semibold tracking-tight"
            style={{ color: COLORS.primary }}
          >
            Welcome back!
          </h1>

          <p
            className="mt-2 text-sm leading-6"
            style={{ color: COLORS.textSecondary }}
          >
            Your next great food experience is waiting for you.
          </p>

          <form
            className="mt-8 space-y-5"
            onSubmit={(event) => event.preventDefault()}
          >
            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium"
                style={{ color: COLORS.text }}
              >
                Email address
              </label>

              <div className="relative">
                <Mail
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2"
                  style={{ color: COLORS.textMuted }}
                />

                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                  className="w-full rounded-xl border py-3.5 pl-12 pr-4 text-sm outline-none transition focus:ring-2"
                  style={{
                    backgroundColor: COLORS.background,
                    borderColor: COLORS.border,
                    color: COLORS.text,
                    "--tw-ring-color": COLORS.focusRing,
                  } as React.CSSProperties}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <div className="mb-2 flex items-center justify-between gap-3">
                <label
                  htmlFor="password"
                  className="text-sm font-medium"
                  style={{ color: COLORS.text }}
                >
                  Password
                </label>

                <Link
                  href="/forgot-password"
                  className="text-xs font-medium transition-opacity hover:opacity-70"
                  style={{ color: COLORS.primary }}
                >
                  Forgot password?
                </Link>
              </div>

              <div className="relative">
                <LockKeyhole
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2"
                  style={{ color: COLORS.textMuted }}
                />

                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                  className="w-full rounded-xl border py-3.5 pl-12 pr-12 text-sm outline-none transition focus:ring-2"
                  style={{
                    backgroundColor: COLORS.background,
                    borderColor: COLORS.border,
                    color: COLORS.text,
                    "--tw-ring-color": COLORS.focusRing,
                  } as React.CSSProperties}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={
                    showPassword ? "Hide password" : "Show password"
                  }
                  className="absolute right-4 top-1/2 -translate-y-1/2 transition-opacity hover:opacity-70"
                  style={{ color: COLORS.textMuted }}
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            {/* Remember me */}
            <label className="flex cursor-pointer items-center gap-2.5">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(event) => setRememberMe(event.target.checked)}
                className="h-4 w-4 rounded"
                style={{ accentColor: COLORS.primary }}
              />

              <span
                className="text-sm"
                style={{ color: COLORS.textSecondary }}
              >
                Remember me
              </span>
            </label>

            {/* Submit */}
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold transition hover:opacity-90"
              style={{
                backgroundColor: COLORS.primary,
                color: COLORS.textInverse,
              }}
            >
              Log in
              <ArrowRight size={17} />
            </button>
          </form>

          {/* Sign up */}
          <p
            className="mt-7 text-center text-sm"
            style={{ color: COLORS.textSecondary }}
          >
            New to BYOBite?{" "}
            <Link
              href="/signup"
              className="font-semibold transition-opacity hover:opacity-70"
              style={{ color: COLORS.primary }}
            >
              Create an account
            </Link>
          </p>

          {/* Tagline */}
          <div
            className="mt-7 border-t pt-5 text-center text-xs leading-5"
            style={{
              borderColor: COLORS.borderLight,
              color: COLORS.textMuted,
            }}
          >
            Good food. Great places. Better company.
          </div>
        </div>

        {/* Legal links */}
        <p
          className="mt-6 text-center text-xs"
          style={{ color: COLORS.textMuted }}
        >
          By continuing, you agree to our{" "}
          <Link
            href="/terms"
            className="underline underline-offset-2"
          >
            Terms
          </Link>{" "}
          and{" "}
          <Link
            href="/privacy"
            className="underline underline-offset-2"
          >
            Privacy Policy
          </Link>
          .
        </p>
      </div>
    </main>
  );
}
