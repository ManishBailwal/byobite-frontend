
"use client";

import { useState, type FormEvent, type CSSProperties } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  Heart,
  LockKeyhole,
  Mail,
  UtensilsCrossed,
  LayoutDashboard,
  CheckCircle2,
  X,
} from "lucide-react";

import { COLORS } from "../../lib/colors";
import { authApi } from "@/app/api/auth.api";

export default function LoginPage() {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // User login success popup
  const [showLoginSuccess, setShowLoginSuccess] = useState(false);
  const [loggedInUser, setLoggedInUser] = useState("");

  // ==============================
  // Login Handler
  // ==============================

  const handleLogin = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedEmail || !password) {
      setError("Please enter your email and password.");
      return;
    }

    if (password.length > 72) {
      setError("Password cannot exceed 72 characters.");
      return;
    }

    try {
      setLoading(true);

      const response = await authApi.login({
        email: normalizedEmail,
        password,
      });

      // Clear previous authentication data.
      for (const storage of [localStorage, sessionStorage]) {
        storage.removeItem("accessToken");
        storage.removeItem("refreshToken");

        storage.removeItem("userId");
        storage.removeItem("userName");
        storage.removeItem("userEmail");
        storage.removeItem("userRole");

        storage.removeItem("adminName");
        storage.removeItem("adminRole");
        storage.removeItem("adminEmail");
      }

      // Remember me controls session persistence.
      const storage = rememberMe ? localStorage : sessionStorage;

      // Save authentication tokens.
      storage.setItem("accessToken", response.accessToken);
      storage.setItem("refreshToken", response.refreshToken);

      // Save common user information.
      storage.setItem("userId", response.user.id);
      storage.setItem("userName", response.user.fullName);
      storage.setItem("userEmail", response.user.email);
      storage.setItem("userRole", response.user.role);

      // Notify the website header.
window.dispatchEvent(new Event("byobite-auth-changed"));

      // Admin accounts go directly to admin dashboard.
      if (
        response.user.role === "ADMIN" ||
        response.user.role === "SUPER_ADMIN"
      ) {
        storage.setItem("adminName", response.user.fullName);
        storage.setItem("adminEmail", response.user.email);
        storage.setItem("adminRole", response.user.role);

        router.replace("/adminDashboard");
        router.refresh();
      } else {
        // Regular users see the success popup.
        setLoggedInUser(response.user.fullName);
        setShowLoginSuccess(true);
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to log in. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // ==============================
  // User Navigation
  // ==============================

  const navigateUser = (path: string) => {
    setShowLoginSuccess(false);
    router.replace(path);
    router.refresh();
  };

  const inputStyle: CSSProperties = {
    backgroundColor: COLORS.background,
    borderColor: COLORS.border,
    color: COLORS.text,
    "--tw-ring-color": COLORS.focusRing,
  } as CSSProperties;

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

          {/* Brand */}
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

          <form className="mt-8 space-y-5" onSubmit={handleLogin}>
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
                  maxLength={254}
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  disabled={loading}
                  className="w-full rounded-xl border py-3.5 pl-12 pr-4 text-sm outline-none transition focus:ring-2 disabled:opacity-60"
                  style={inputStyle}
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
                  maxLength={72}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  disabled={loading}
                  className="w-full rounded-xl border py-3.5 pl-12 pr-12 text-sm outline-none transition focus:ring-2 disabled:opacity-60"
                  style={inputStyle}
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
                  {showPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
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

            {/* API Error */}
            {error && (
              <div
                role="alert"
                className="rounded-xl border px-4 py-3 text-sm"
                style={{
                  backgroundColor: COLORS.errorLight,
                  borderColor: COLORS.border,
                  color: COLORS.error,
                }}
              >
                {error}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
              style={{
                backgroundColor: COLORS.primary,
                color: COLORS.textInverse,
              }}
            >
              {loading ? "Logging in..." : "Log in"}
              {!loading && <ArrowRight size={17} />}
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
          <Link href="/terms" className="underline underline-offset-2">
            Terms
          </Link>{" "}
          and{" "}
          <Link href="/privacy" className="underline underline-offset-2">
            Privacy Policy
          </Link>
          .
        </p>
      </div>

      {/* ============================== */}
      {/* User Login Success Popup */}
      {/* ============================== */}

      {showLoginSuccess && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4 py-6 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="login-success-title"
        >
          <div
            className="relative w-full max-w-sm rounded-3xl border p-7 text-center shadow-2xl"
            style={{
              backgroundColor: COLORS.surface,
              borderColor: COLORS.border,
              boxShadow: `0 24px 70px ${COLORS.shadow}`,
            }}
          >
            {/* Close */}
            <button
              type="button"
              onClick={() => navigateUser("/join-a-bite")}
              aria-label="Close popup and explore bites"
              className="absolute right-4 top-4 rounded-full p-2 transition hover:opacity-70"
              style={{
                color: COLORS.textMuted,
                backgroundColor: COLORS.background,
              }}
            >
              <X size={17} />
            </button>

            {/* Success icon */}
            <div
              className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full"
              style={{
                backgroundColor: COLORS.successLight,
                color: COLORS.success,
              }}
            >
              <CheckCircle2 size={32} />
            </div>

            <h2
              id="login-success-title"
              className="text-2xl font-semibold"
              style={{ color: COLORS.text }}
            >
              Login successful!
            </h2>

            <p
              className="mt-2 text-sm leading-6"
              style={{ color: COLORS.textSecondary }}
            >
              Welcome back, {loggedInUser}! What would you like to do next?
            </p>

            {/* Actions */}
            <div className="mt-7 space-y-3">
              <button
                type="button"
                onClick={() => navigateUser("/join-a-bite")}
                className="flex w-full items-center justify-center gap-2 rounded-xl cursor-pointer px-5 py-3.5 text-sm font-semibold transition hover:opacity-90"
                style={{
                  backgroundColor: COLORS.primary,
                  color: COLORS.textInverse,
                }}
              >
                <UtensilsCrossed size={17} />
                Explore Bites
                <ArrowRight size={17} />
              </button>

              <button
                type="button"
                onClick={() => navigateUser("/userDashboard")}
                className="flex w-full items-center justify-center gap-2 rounded-xl cursor-pointer border px-5 py-3.5 text-sm font-semibold transition hover:opacity-80"
                style={{
                  borderColor: COLORS.border,
                  color: COLORS.text,
                  backgroundColor: COLORS.background,
                }}
              >
                <LayoutDashboard size={17} />
                Go to Dashboard
              </button>
            </div>

            <p
              className="mt-5 text-xs"
              style={{ color: COLORS.textMuted }}
            >
              Good food. Great places. Better company.
            </p>
          </div>
        </div>
      )}
    </main>
  );
}
