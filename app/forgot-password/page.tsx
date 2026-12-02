
"use client";

import { useState, type CSSProperties, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Heart,
  UtensilsCrossed,
  Mail,
  CheckCircle2,
  Loader2,
  AlertCircle,
} from "lucide-react";

import { COLORS } from "../../lib/colors";
import { authApi } from "@/app/api/auth.api";

export default function ForgotPasswordPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const inputStyle: CSSProperties = {
    backgroundColor: COLORS.background,
    borderColor: COLORS.border,
    color: COLORS.text,
    "--tw-ring-color": COLORS.focusRing,
  } as CSSProperties;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setError("");

    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedEmail) {
      setError("Please enter your email address.");
      return;
    }

    try {
      setLoading(true);

      await authApi.forgotPassword({
        email: normalizedEmail,
      });

      // Navigate to OTP verification after successful API response.
      router.push(
        `/verify-otp?email=${encodeURIComponent(normalizedEmail)}`
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to send reset code. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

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
        <div
          className="rounded-[2rem] border p-6 shadow-xl sm:p-9"
          style={{
            backgroundColor: COLORS.surface,
            borderColor: COLORS.border,
            boxShadow: `0 24px 70px ${COLORS.shadow}`,
          }}
        >
          {/* Back to login */}
          <Link
            href="/login"
            className="mb-8 inline-flex items-center gap-2 text-sm transition-opacity hover:opacity-70"
            style={{ color: COLORS.textSecondary }}
          >
            <ArrowLeft size={16} />
            Back to login
          </Link>

          {/* Brand */}
          <div className="mb-7 flex items-center gap-3">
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

          {/* Heading */}
          <h1
            className="text-3xl font-semibold tracking-tight"
            style={{ color: COLORS.primary }}
          >
            Forgot password?
          </h1>

          <p
            className="mt-3 text-sm leading-6"
            style={{ color: COLORS.textSecondary }}
          >
            No worries! It happens. Enter the email address
            associated with your account and we'll help you
            reset your password.
          </p>

          {/* Email form */}
          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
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
                  maxLength={254}
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                  disabled={loading}
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    setError("");
                  }}
                  className="w-full rounded-xl border py-3.5 pl-12 pr-4 text-sm outline-none transition focus:ring-2 disabled:opacity-60"
                  style={inputStyle}
                />
              </div>
            </div>

            {/* Error message */}
            {error && (
              <div
                className="flex items-start gap-2 rounded-xl border p-3 text-sm"
                style={{
                  color: COLORS.error,
                  borderColor: COLORS.error,
                  backgroundColor: COLORS.background,
                }}
              >
                <AlertCircle size={17} className="mt-0.5 shrink-0" />
                <p>{error}</p>
              </div>
            )}

            {/* Submit button */}
            <button
              type="submit"
              disabled={loading || !email.trim()}
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
              style={{
                backgroundColor: COLORS.primary,
                color: COLORS.textInverse,
              }}
            >
              {loading ? (
                <>
                  <Loader2 size={17} className="animate-spin" />
                  Sending reset code...
                </>
              ) : (
                <>
                  Send reset code
                  <ArrowRight size={17} />
                </>
              )}
            </button>
          </form>

          {/* Security information */}
          <div
            className="mt-6 flex items-start gap-3 rounded-xl border p-4"
            style={{
              backgroundColor: COLORS.background,
              borderColor: COLORS.borderLight,
            }}
          >
            <CheckCircle2
              size={19}
              className="mt-0.5 shrink-0"
              style={{ color: COLORS.success }}
            />

            <p
              className="text-xs leading-5"
              style={{ color: COLORS.textSecondary }}
            >
              Your account security matters to us. Your
              password reset code will be sent securely
              to your registered email address.
            </p>
          </div>

          {/* Footer */}
          <div
            className="mt-7 border-t pt-5 text-center"
            style={{ borderColor: COLORS.borderLight }}
          >
            <p
              className="text-sm"
              style={{ color: COLORS.textSecondary }}
            >
              Remember your password?{" "}
              <Link
                href="/login"
                className="font-semibold transition-opacity hover:opacity-70"
                style={{ color: COLORS.primary }}
              >
                Log in
              </Link>
            </p>

            <p
              className="mt-5 text-xs"
              style={{ color: COLORS.textMuted }}
            >
              Good food. Great places. Better company.
            </p>
          </div>
        </div>

        {/* Legal links */}
        <p
          className="mt-6 text-center text-xs"
          style={{ color: COLORS.textMuted }}
        >
          By continuing, you agree to our{" "}
          <Link href="/terms" className="underline underline-offset-2">
            Terms
          </Link>{" "}
          and{" "}
          <Link href="/privacy" className="underline underline-offset-2">
            Privacy Policy
          </Link>.
        </p>
      </div>
    </main>
  );
}
