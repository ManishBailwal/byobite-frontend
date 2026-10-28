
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
  UserRound,
  UtensilsCrossed,
  CheckCircle2,
} from "lucide-react";

import { COLORS } from "../../lib/colors";

export default function SignupPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [agreeToTerms, setAgreeToTerms] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    if (password.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (!agreeToTerms) {
      setError("Please agree to the Terms and Privacy Policy.");
      return;
    }

    setError("Signup UI is ready. Authentication is not connected yet.");
  };

  const inputStyle = {
    backgroundColor: COLORS.background,
    borderColor: COLORS.border,
    color: COLORS.text,
    "--tw-ring-color": COLORS.focusRing,
  } as React.CSSProperties;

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
        {/* Signup card */}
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

          {/* Heart + brand */}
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
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl"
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
            Join the table.
          </h1>

          <p
            className="mt-2 text-sm leading-6"
            style={{ color: COLORS.textSecondary }}
          >
            Create your account and discover places, people, and better
            food experiences.
          </p>

          <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
            {/* Full name */}
            <div>
              <label
                htmlFor="fullName"
                className="mb-2 block text-sm font-medium"
                style={{ color: COLORS.text }}
              >
                Full name
              </label>

              <div className="relative">
                <UserRound
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2"
                  style={{ color: COLORS.textMuted }}
                />

                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  placeholder="Your full name"
                  autoComplete="name"
                  required
                  className="w-full rounded-xl border py-3.5 pl-12 pr-4 text-sm outline-none transition focus:ring-2"
                  style={inputStyle}
                />
              </div>
            </div>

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
                  style={inputStyle}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-medium"
                style={{ color: COLORS.text }}
              >
                Password
              </label>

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
                  placeholder="At least 8 characters"
                  autoComplete="new-password"
                  minLength={8}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  required
                  className="w-full rounded-xl border py-3.5 pl-12 pr-12 text-sm outline-none transition focus:ring-2"
                  style={inputStyle}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-4 top-1/2 -translate-y-1/2 transition-opacity hover:opacity-70"
                  style={{ color: COLORS.textMuted }}
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>

              <p
                className="mt-2 text-xs"
                style={{ color: COLORS.textMuted }}
              >
                Use at least 8 characters.
              </p>
            </div>

            {/* Confirm password */}
            <div>
              <label
                htmlFor="confirmPassword"
                className="mb-2 block text-sm font-medium"
                style={{ color: COLORS.text }}
              >
                Confirm password
              </label>

              <div className="relative">
                <LockKeyhole
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2"
                  style={{ color: COLORS.textMuted }}
                />

                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Enter your password again"
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  required
                  className="w-full rounded-xl border py-3.5 pl-12 pr-12 text-sm outline-none transition focus:ring-2"
                  style={inputStyle}
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                  aria-label={
                    showConfirmPassword
                      ? "Hide confirm password"
                      : "Show confirm password"
                  }
                  className="absolute right-4 top-1/2 -translate-y-1/2 transition-opacity hover:opacity-70"
                  style={{ color: COLORS.textMuted }}
                >
                  {showConfirmPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>
              </div>
            </div>

            {/* Terms */}
            <label className="flex cursor-pointer items-start gap-2.5">
              <input
                type="checkbox"
                checked={agreeToTerms}
                onChange={(event) => setAgreeToTerms(event.target.checked)}
                className="mt-0.5 h-4 w-4 shrink-0 rounded"
                style={{ accentColor: COLORS.primary }}
              />

              <span
                className="text-xs leading-5"
                style={{ color: COLORS.textSecondary }}
              >
                I agree to the{" "}
                <Link
                  href="/terms"
                  className="font-semibold underline underline-offset-2"
                  style={{ color: COLORS.primary }}
                >
                  Terms
                </Link>{" "}
                and{" "}
                <Link
                  href="/privacy"
                  className="font-semibold underline underline-offset-2"
                  style={{ color: COLORS.primary }}
                >
                  Privacy Policy
                </Link>
                .
              </span>
            </label>

            {/* Feedback */}
            {error && (
              <div
                role="status"
                className="flex items-start gap-2 rounded-xl p-3 text-sm leading-5"
                style={{
                  backgroundColor: error.startsWith("Signup UI")
                    ? COLORS.infoLight
                    : COLORS.errorLight,
                  color: error.startsWith("Signup UI")
                    ? COLORS.info
                    : COLORS.error,
                }}
              >
                {error.startsWith("Signup UI") && (
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
                )}
                <span>{error}</span>
              </div>
            )}

            {/* Create account */}
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold transition hover:opacity-90"
              style={{
                backgroundColor: COLORS.primary,
                color: COLORS.textInverse,
              }}
            >
              Create account
              <ArrowRight size={17} />
            </button>
          </form>

          {/* Login link */}
          <p
            className="mt-7 text-center text-sm"
            style={{ color: COLORS.textSecondary }}
          >
            Already part of BYOBite?{" "}
            <Link
              href="/login"
              className="font-semibold transition-opacity hover:opacity-70"
              style={{ color: COLORS.primary }}
            >
              Log in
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

        {/* Footer */}
        <p
          className="mt-6 text-center text-xs"
          style={{ color: COLORS.textMuted }}
        >
          Find your place. Find your people. Share a Bite.
        </p>
      </div>
    </main>
  );
}
