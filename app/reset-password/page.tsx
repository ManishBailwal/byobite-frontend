
"use client";

import {
  useState,
  useEffect,
  type CSSProperties,
  type FormEvent,
} from "react";

import Link from "next/link";
import { useRouter } from "next/navigation";

import {
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  Heart,
  LockKeyhole,
  UtensilsCrossed,
  CheckCircle2,
  ShieldCheck,
  Loader2,
} from "lucide-react";

import { COLORS } from "../../lib/colors";
import { authApi } from "@/app/api/auth.api";

export default function ResetPasswordPage() {
  const router = useRouter();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Check whether the user has completed OTP verification.
  useEffect(() => {
    const resetToken = sessionStorage.getItem("passwordResetToken");

    if (!resetToken) {
      router.replace("/forgot-password");
    }
  }, [router]);

  // Password requirements
  const requirements = [
    {
      label: "At least 8 characters",
      valid: password.length >= 8,
    },
    {
      label: "At least one uppercase letter",
      valid: /[A-Z]/.test(password),
    },
    {
      label: "At least one number",
      valid: /\d/.test(password),
    },
  ];

  const inputStyle: CSSProperties = {
    backgroundColor: COLORS.background,
    borderColor: COLORS.border,
    color: COLORS.text,
    "--tw-ring-color": COLORS.focusRing,
  } as CSSProperties;

  // Reset password API integration
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    if (!password || !confirmPassword) {
      setError("Please fill in both password fields.");
      return;
    }

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (!/[A-Z]/.test(password)) {
      setError("Password must contain at least one uppercase letter.");
      return;
    }

    if (!/\d/.test(password)) {
      setError("Password must contain at least one number.");
      return;
    }

    if (password.length > 72) {
      setError("Password cannot exceed 72 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    const resetToken = sessionStorage.getItem("passwordResetToken");

    if (!resetToken) {
      setError("Your password reset session has expired. Please start again.");
      router.replace("/forgot-password");
      return;
    }

    try {
      setLoading(true);

      await authApi.resetPassword({
        resetToken,
        newPassword: password,
      });

      // Remove the temporary reset token after successful password reset.
      sessionStorage.removeItem("passwordResetToken");

      // Navigate to login.
      router.replace("/login?passwordReset=success");
    } catch (err: any) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Unable to reset your password. Please try again."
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
        style={{
          backgroundColor: COLORS.accent,
          opacity: 0.65,
        }}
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
          {/* Back navigation */}
          <Link
            href="/verify-otp"
            className="mb-7 inline-flex items-center gap-2 text-sm transition-opacity hover:opacity-70"
            style={{ color: COLORS.textSecondary }}
          >
            <ArrowLeft size={16} />
            Back to verification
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
            Create new password
          </h1>

          <p
            className="mt-2 text-sm leading-6"
            style={{ color: COLORS.textSecondary }}
          >
            Choose a strong password that you haven't used before.
          </p>

          <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
            {/* New password */}
            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-medium"
                style={{ color: COLORS.text }}
              >
                New password
              </label>

              <div className="relative">
                <LockKeyhole
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2"
                  style={{ color: COLORS.textMuted }}
                />

                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter new password"
                  autoComplete="new-password"
                  maxLength={72}
                  required
                  disabled={loading}
                  value={password}
                  onChange={(event) => {
                    setPassword(event.target.value);
                    setError("");
                  }}
                  className="w-full rounded-xl border py-3.5 pl-12 pr-12 text-sm outline-none transition focus:ring-2 disabled:opacity-60"
                  style={inputStyle}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2"
                  style={{ color: COLORS.textMuted }}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  disabled={loading}
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            {/* Confirm password */}
            <div>
              <label
                htmlFor="confirmPassword"
                className="mb-2 block text-sm font-medium"
                style={{ color: COLORS.text }}
              >
                Confirm new password
              </label>

              <div className="relative">
                <LockKeyhole
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2"
                  style={{ color: COLORS.textMuted }}
                />

                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Re-enter new password"
                  autoComplete="new-password"
                  maxLength={72}
                  required
                  disabled={loading}
                  value={confirmPassword}
                  onChange={(event) => {
                    setConfirmPassword(event.target.value);
                    setError("");
                  }}
                  className="w-full rounded-xl border py-3.5 pl-12 pr-12 text-sm outline-none transition focus:ring-2 disabled:opacity-60"
                  style={inputStyle}
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                  className="absolute right-4 top-1/2 -translate-y-1/2"
                  style={{ color: COLORS.textMuted }}
                  aria-label={
                    showConfirmPassword
                      ? "Hide confirm password"
                      : "Show confirm password"
                  }
                  disabled={loading}
                >
                  {showConfirmPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>
              </div>
            </div>

            {/* Password requirements */}
            <div
              className="rounded-xl border p-4"
              style={{
                backgroundColor: COLORS.background,
                borderColor: COLORS.border,
              }}
            >
              <p
                className="mb-3 text-xs font-semibold"
                style={{ color: COLORS.textSecondary }}
              >
                PASSWORD REQUIREMENTS
              </p>

              <div className="space-y-2">
                {requirements.map((requirement) => (
                  <div
                    key={requirement.label}
                    className="flex items-center gap-2 text-xs"
                    style={{
                      color: requirement.valid
                        ? COLORS.primary
                        : COLORS.textSecondary,
                    }}
                  >
                    <CheckCircle2
                      size={15}
                      className={requirement.valid ? "fill-current" : ""}
                    />
                    {requirement.label}
                  </div>
                ))}
              </div>
            </div>

            {/* Error */}
            {error && (
              <div
                className="rounded-xl border px-4 py-3 text-sm"
                style={{
                  color: COLORS.error,
                  borderColor: COLORS.error,
                  backgroundColor: COLORS.background,
                }}
              >
                {error}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="group flex w-full items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-semibold transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
              style={{
                backgroundColor: COLORS.primary,
                color: COLORS.textInverse,
              }}
            >
              {loading ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Resetting password...
                </>
              ) : (
                <>
                  Reset password
                  <ArrowRight
                    size={17}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </>
              )}
            </button>
          </form>

          {/* Security note */}
          <div
            className="mt-6 flex items-start gap-3 rounded-xl p-4"
            style={{
              backgroundColor: COLORS.primaryLight,
              color: COLORS.primary,
            }}
          >
            <ShieldCheck size={19} className="mt-0.5 shrink-0" />

            <p className="text-xs leading-5">
              Your password is securely encrypted. Never share your
              password or reset code with anyone.
            </p>
          </div>

          {/* Footer */}
          <p
            className="mt-7 text-center text-xs"
            style={{ color: COLORS.textMuted }}
          >
            Good food. Great places. Better company.
          </p>
        </div>

        {/* Legal links */}
        <div className="mt-6 flex justify-center gap-5 text-xs">
          <Link
            href="/terms"
            className="transition-opacity hover:opacity-70"
            style={{ color: COLORS.textMuted }}
          >
            Terms of Service
          </Link>

          <Link
            href="/privacy"
            className="transition-opacity hover:opacity-70"
            style={{ color: COLORS.textMuted }}
          >
            Privacy Policy
          </Link>
        </div>
      </div>
    </main>
  );
}
