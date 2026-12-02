
"use client";

import {
  Suspense,
  useState,
  FormEvent,
  CSSProperties,
} from "react";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";

import {
  Heart,
  UtensilsCrossed,
  ArrowLeft,
  ShieldCheck,
  Mail,
  Loader2,
} from "lucide-react";

import { COLORS } from "@/lib/colors";
import { authApi } from "@/app/api/auth.api";

// --------------------------------------------------
// VERIFY OTP FORM
// --------------------------------------------------

function VerifyOtpForm() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const email = searchParams.get("email") || "";

  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // OTP input handler
  const handleOtpChange = (value: string) => {
    const sanitizedValue = value.replace(/\D/g, "").slice(0, 6);

    setOtp(sanitizedValue);
    setError("");
  };

  // Verify OTP
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (!email) {
      setError("Email address is missing. Please start again.");
      return;
    }

    if (otp.length !== 6) {
      setError("Please enter the complete 6-digit OTP.");
      return;
    }

    try {
      setLoading(true);

      const response = await authApi.verifyResetOtp({
        email,
        otp,
      });

      // Store temporary password reset token
      sessionStorage.setItem(
        "passwordResetToken",
        response.resetToken
      );

      // Navigate to reset password page
      router.push("/reset-password");
    } catch (err: any) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Invalid or expired OTP. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const inputStyle: CSSProperties = {
    backgroundColor: COLORS.background,
    borderColor: COLORS.border,
    color: COLORS.text,
    outlineColor: COLORS.focusRing,
  };

  return (
    <main
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-12"
      style={{ backgroundColor: COLORS.background }}
    >
      {/* Decorative background */}
      <div
        className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full opacity-40 blur-3xl"
        style={{ backgroundColor: COLORS.primaryLight }}
      />

      <div
        className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full opacity-30 blur-3xl"
        style={{ backgroundColor: COLORS.accent }}
      />

      <div className="relative z-10 w-full max-w-md">

        {/* Brand */}
        <Link
          href="/"
          className="mb-8 flex items-center justify-center gap-3"
        >
          <div
            className="flex h-11 w-11 items-center justify-center rounded-2xl"
            style={{ backgroundColor: COLORS.primaryLight }}
          >
            <Heart
              size={22}
              style={{ color: COLORS.primary }}
              fill={COLORS.primary}
            />
          </div>

          <div
            className="flex h-11 w-11 items-center justify-center rounded-2xl"
            style={{
              backgroundColor: COLORS.primary,
              color: COLORS.textInverse,
            }}
          >
            <UtensilsCrossed size={21} />
          </div>

          <span
            className="text-2xl font-bold tracking-tight"
            style={{ color: COLORS.text }}
          >
            BYOBite
          </span>
        </Link>

        {/* Card */}
        <div
          className="rounded-[2rem] border p-7 shadow-xl sm:p-9"
          style={{
            backgroundColor: COLORS.surface,
            borderColor: COLORS.border,
            boxShadow: `0 24px 70px ${COLORS.shadow}`,
          }}
        >

          {/* Icon */}
          <div
            className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl"
            style={{
              backgroundColor: COLORS.primaryLight,
              color: COLORS.primary,
            }}
          >
            <Mail size={30} />
          </div>

          {/* Heading */}
          <div className="mb-8 text-center">
            <h1
              className="mb-3 text-2xl font-bold sm:text-3xl"
              style={{ color: COLORS.text }}
            >
              Verify your email
            </h1>

            <p
              className="text-sm leading-6"
              style={{ color: COLORS.textSecondary }}
            >
              We've sent a 6-digit verification code to
            </p>

            <p
              className="mt-1 break-all text-sm font-semibold"
              style={{ color: COLORS.primary }}
            >
              {email || "your email address"}
            </p>
          </div>

          {/* OTP Form */}
          <form onSubmit={handleSubmit} className="space-y-6">

            {/* OTP Input */}
            <div>
              <label
                htmlFor="otp"
                className="mb-2 block text-sm font-semibold"
                style={{ color: COLORS.text }}
              >
                Enter verification code
              </label>

              <input
                id="otp"
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={6}
                value={otp}
                onChange={(e) => handleOtpChange(e.target.value)}
                placeholder="000000"
                disabled={loading}
                autoFocus
                className="w-full rounded-xl border px-4 py-4 text-center text-2xl font-bold tracking-[0.6em] transition focus:ring-2 focus:ring-offset-2 disabled:opacity-60"
                style={inputStyle}
              />

              <p
                className="mt-2 text-xs"
                style={{ color: COLORS.textSecondary }}
              >
                Enter the 6-digit code sent to your email.
              </p>
            </div>

            {/* Error */}
            {error && (
              <div
                className="rounded-xl border px-4 py-3 text-sm"
                style={{
                  backgroundColor: COLORS.background,
                  borderColor: COLORS.border,
                  color: COLORS.error || "#DC2626",
                }}
              >
                {error}
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading || otp.length !== 6 || !email}
              className="flex w-full items-center justify-center gap-2 rounded-xl px-5 py-4 text-sm font-bold transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
              style={{
                backgroundColor: COLORS.primary,
                color: COLORS.textInverse,
              }}
            >
              {loading ? (
                <>
                  <Loader2
                    size={18}
                    className="animate-spin"
                  />
                  Verifying...
                </>
              ) : (
                "Verify OTP"
              )}
            </button>
          </form>

          {/* Back */}
          <div className="mt-6 text-center">
            <Link
              href="/forgot-password"
              className="inline-flex items-center gap-2 text-sm font-semibold transition hover:opacity-75"
              style={{ color: COLORS.textSecondary }}
            >
              <ArrowLeft size={15} />
              Back to forgot password
            </Link>
          </div>

          {/* Security Note */}
          <div
            className="mt-7 flex gap-3 rounded-xl border p-4"
            style={{
              backgroundColor: COLORS.background,
              borderColor: COLORS.borderLight,
            }}
          >
            <ShieldCheck
              size={20}
              className="mt-0.5 shrink-0"
              style={{ color: COLORS.success }}
            />

            <p
              className="text-xs leading-5"
              style={{ color: COLORS.textSecondary }}
            >
              Your verification code is private. Never share it
              with anyone. The code expires after a limited time.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center">
          <p
            className="text-sm"
            style={{ color: COLORS.textSecondary }}
          >
            Good food. Great places. Better company.
          </p>

          <div className="mt-4 flex justify-center gap-5 text-xs">
            <Link
              href="/terms"
              className="hover:underline"
              style={{ color: COLORS.textSecondary }}
            >
              Terms
            </Link>

            <Link
              href="/privacy"
              className="hover:underline"
              style={{ color: COLORS.textSecondary }}
            >
              Privacy
            </Link>
          </div>
        </div>

      </div>
    </main>
  );
}

// --------------------------------------------------
// PAGE WRAPPER WITH SUSPENSE
// --------------------------------------------------

export default function VerifyOtpPage() {
  return (
    <Suspense
      fallback={
        <main
          className="flex min-h-screen items-center justify-center"
          style={{ backgroundColor: COLORS.background }}
        >
          <Loader2
            size={28}
            className="animate-spin"
            style={{ color: COLORS.primary }}
          />
        </main>
      }
    >
      <VerifyOtpForm />
    </Suspense>
  );
}
