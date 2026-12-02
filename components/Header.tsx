
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  ChevronDown,
  Users,
  CalendarPlus,
  Menu,
  Utensils,
  X,
  Info,
  UserRound,
  LayoutDashboard,
  LogOut,
} from "lucide-react";
import { COLORS } from "@/lib/colors";
import { authApi } from "@/app/api/auth.api";

const navLinks = [
  {
    label: "Join a Bite",
    href: "/join-a-bite",
    icon: Users,
  },
  {
    label: "How it works",
    href: "/how-it-works",
    icon: Info,
  },
  {
    label: "About us",
    href: "/about",
    icon: Utensils,
  },
];

interface LoggedInUser {
  name: string;
  email: string;
  role: string;
}

export default function Header() {
  const router = useRouter();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [user, setUser] = useState<LoggedInUser | null>(null);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const profileRef = useRef<HTMLDivElement>(null);

  const closeMobileMenu = () => setMobileMenuOpen(false);

  // Read the current authenticated user.
  useEffect(() => {
    const loadUser = () => {
      const localToken = localStorage.getItem("accessToken");
      const sessionToken = sessionStorage.getItem("accessToken");

      const storage = localToken ? localStorage : sessionStorage;
      const hasToken = Boolean(localToken || sessionToken);

      if (!hasToken) {
        setUser(null);
        return;
      }

      const name = storage.getItem("userName");
      const email = storage.getItem("userEmail");
      const role = storage.getItem("userRole");

      if (!name || !role) {
        setUser(null);
        return;
      }

      setUser({
        name,
        email: email || "",
        role,
      });
    };

    loadUser();

    // Updates the header immediately after login/logout.
    window.addEventListener("byobite-auth-changed", loadUser);
    window.addEventListener("storage", loadUser);

    return () => {
      window.removeEventListener("byobite-auth-changed", loadUser);
      window.removeEventListener("storage", loadUser);
    };
  }, []);

  // Close profile menu when clicking outside.
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target as Node)
      ) {
        setProfileMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const isAdmin =
    user?.role === "ADMIN" || user?.role === "SUPER_ADMIN";

  const dashboardHref = isAdmin
    ? "/adminDashboard"
    : "/userDashboard";

  const handleLogout = async () => {
    if (loggingOut) return;

    setLoggingOut(true);

    const refreshToken =
      localStorage.getItem("refreshToken") ||
      sessionStorage.getItem("refreshToken");

    try {
      if (refreshToken) {
        await authApi.logout({ refreshToken });
      }
    } catch (error) {
      console.error("Logout API error:", error);
    } finally {
      const keys = [
        "accessToken",
        "refreshToken",
        "userId",
        "userName",
        "userEmail",
        "userRole",
        "adminName",
        "adminRole",
        "adminEmail",
      ];

      keys.forEach((key) => {
        localStorage.removeItem(key);
        sessionStorage.removeItem(key);
      });

      setUser(null);
      setProfileMenuOpen(false);
      setMobileMenuOpen(false);
      setLoggingOut(false);

      window.dispatchEvent(new Event("byobite-auth-changed"));

      router.replace("/");
      router.refresh();
    }
  };

  const profileMenu = (
    <div
      className="absolute right-0 top-full z-[60] mt-3 w-64 overflow-hidden rounded-2xl border p-2 shadow-xl"
      style={{
        backgroundColor: COLORS.surface,
        borderColor: COLORS.border,
        boxShadow: `0 12px 35px ${COLORS.shadow}`,
      }}
    >
      <div
        className="border-b px-3 py-3"
        style={{ borderColor: COLORS.borderLight }}
      >
        <p
          className="truncate text-sm font-semibold"
          style={{ color: COLORS.text }}
        >
          {user?.name}
        </p>
        <p
          className="mt-1 truncate text-xs"
          style={{ color: COLORS.textMuted }}
        >
          {user?.email}
        </p>
      </div>

      <Link
        href={dashboardHref}
        onClick={() => {
          setProfileMenuOpen(false);
          closeMobileMenu();
        }}
        className="mt-2 flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-colors hover:opacity-75"
        style={{ color: COLORS.text }}
      >
        <LayoutDashboard size={18} style={{ color: COLORS.primary }} />
        {isAdmin ? "Admin Dashboard" : "My Dashboard"}
      </Link>

      <button
        type="button"
        onClick={handleLogout}
        disabled={loggingOut}
        className="flex w-full items-center gap-3 cursor-pointer rounded-xl px-3 py-3 text-sm font-medium transition-colors hover:opacity-75 disabled:opacity-50"
        style={{ color: COLORS.error }}
      >
        <LogOut size={18} />
        {loggingOut ? "Logging out..." : "Log out"}
      </button>
    </div>
  );

  return (
    <header
      className="sticky top-0 z-50 w-full border-b backdrop-blur-xl"
      style={{
        backgroundColor: `${COLORS.background}F2`,
        borderColor: COLORS.borderLight,
      }}
    >
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        {/* Brand */}
        <Link
          href="/"
          aria-label="BYOBite homepage"
          className="group flex shrink-0 items-center gap-2.5"
          onClick={closeMobileMenu}
        >
          <span
            className="flex h-10 w-10 items-center justify-center rounded-xl transition-transform duration-300 group-hover:rotate-[-6deg]"
            style={{ backgroundColor: COLORS.primary }}
          >
            <Utensils size={21} color={COLORS.textInverse} />
          </span>

          <span
            className="text-[25px] font-bold tracking-[-1.2px]"
            style={{ color: COLORS.primary }}
          >
            BYOBite
            <span style={{ color: COLORS.secondary }}>.</span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-6 lg:flex xl:gap-8"
        >
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="whitespace-nowrap text-sm font-medium transition-colors duration-200 hover:opacity-70"
              style={{ color: COLORS.textSecondary }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop actions */}
        <div className="hidden shrink-0 items-center gap-4 md:flex">
          <Link
            href="/host-a-bite"
            className="group inline-flex items-center gap-2 whitespace-nowrap rounded-xl border px-4 py-2.5 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5"
            style={{
              color: COLORS.primary,
              borderColor: COLORS.borderStrong,
              backgroundColor: COLORS.surface,
            }}
          >
            <CalendarPlus size={16} />
            Host a Bite
          </Link>

          {user ? (
            <div className="relative" ref={profileRef}>
              <button
                type="button"
                onClick={() => setProfileMenuOpen((open) => !open)}
                aria-expanded={profileMenuOpen}
                className="flex items-center gap-2 rounded-xl border px-3 py-2.5 transition-colors hover:opacity-80"
                style={{
                  color: COLORS.text,
                  borderColor: COLORS.border,
                  backgroundColor: COLORS.surface,
                }}
              >
                <span
                  className="flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold"
                  style={{
                    color: COLORS.textInverse,
                    backgroundColor: COLORS.primary,
                  }}
                >
                  {user.name.charAt(0).toUpperCase()}
                </span>

                <span className="max-w-[120px] truncate text-sm font-semibold">
                  {user.name.split(" ")[0]}
                </span>

                <ChevronDown
                  size={16}
                  className={`transition-transform ${
                    profileMenuOpen ? "rotate-180" : ""
                  }`}
                  style={{ color: COLORS.textMuted }}
                />
              </button>

              {profileMenuOpen && profileMenu}
            </div>
          ) : (
            <>
              <Link
                href="/login"
                className="whitespace-nowrap text-sm font-semibold transition-opacity hover:opacity-70"
                style={{ color: COLORS.primary }}
              >
                Log in
              </Link>

              <Link
                href="/signup"
                className="group inline-flex items-center gap-2 whitespace-nowrap rounded-xl px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5"
                style={{
                  backgroundColor: COLORS.primary,
                  boxShadow: `0 4px 12px ${COLORS.shadow}`,
                }}
              >
                Get started
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </Link>
            </>
          )}
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMobileMenuOpen((open) => !open)}
          className="flex h-11 w-11 items-center justify-center rounded-xl border transition-colors hover:opacity-80 md:hidden"
          style={{
            color: COLORS.primary,
            borderColor: COLORS.border,
            backgroundColor: COLORS.surface,
          }}
        >
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile navigation */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="border-t px-5 pb-5 pt-3 md:hidden"
          style={{
            backgroundColor: COLORS.background,
            borderColor: COLORS.borderLight,
          }}
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const Icon = link.icon;

              return (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={closeMobileMenu}
                  className="flex items-center justify-between rounded-xl px-3 py-3.5 text-sm font-medium transition-colors hover:opacity-75"
                  style={{ color: COLORS.text }}
                >
                  <span className="flex items-center gap-3">
                    <Icon size={18} style={{ color: COLORS.primary }} />
                    {link.label}
                  </span>

                  <ChevronDown
                    size={16}
                    className="-rotate-90"
                    style={{ color: COLORS.textMuted }}
                  />
                </Link>
              );
            })}

            <div
              className="my-3 border-t"
              style={{ borderColor: COLORS.border }}
            />

            <Link
              href="/host-a-bite"
              onClick={closeMobileMenu}
              className="flex items-center justify-center gap-2 rounded-xl border px-4 py-3.5 text-sm font-semibold transition-colors hover:opacity-80"
              style={{
                color: COLORS.primary,
                borderColor: COLORS.borderStrong,
                backgroundColor: COLORS.surface,
              }}
            >
              <CalendarPlus size={18} />
              Host a Bite
            </Link>

            {user ? (
              <>
                <div
                  className="mt-3 flex items-center gap-3 rounded-xl border p-3"
                  style={{
                    borderColor: COLORS.border,
                    backgroundColor: COLORS.surface,
                  }}
                >
                  <span
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold"
                    style={{
                      color: COLORS.textInverse,
                      backgroundColor: COLORS.primary,
                    }}
                  >
                    {user.name.charAt(0).toUpperCase()}
                  </span>

                  <div className="min-w-0">
                    <p
                      className="truncate text-sm font-semibold"
                      style={{ color: COLORS.text }}
                    >
                      Hi, {user.name}
                    </p>
                    <p
                      className="truncate text-xs"
                      style={{ color: COLORS.textMuted }}
                    >
                      {user.email}
                    </p>
                  </div>
                </div>

                <Link
                  href={dashboardHref}
                  onClick={closeMobileMenu}
                  className="mt-2 flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium"
                  style={{ color: COLORS.text }}
                >
                  <LayoutDashboard size={18} style={{ color: COLORS.primary }} />
                  {isAdmin ? "Admin Dashboard" : "My Dashboard"}
                </Link>

                <button
                  type="button"
                  onClick={handleLogout}
                  disabled={loggingOut}
                  className="flex items-center gap-3 rounded-xl  px-3 py-3 text-left text-sm font-medium disabled:opacity-50"
                  style={{ color: COLORS.error }}
                >
                  <LogOut size={18} />
                  {loggingOut ? "Logging out..." : "Log out"}
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  onClick={closeMobileMenu}
                  className="mt-2 rounded-xl px-3 py-3 text-sm font-semibold"
                  style={{ color: COLORS.primary }}
                >
                  Log in
                </Link>

                <Link
                  href="/signup"
                  onClick={closeMobileMenu}
                  className="mt-1 flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                  style={{
                    backgroundColor: COLORS.primary,
                    boxShadow: `0 4px 12px ${COLORS.shadow}`,
                  }}
                >
                  Get started
                  <ArrowRight size={16} />
                </Link>
              </>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
