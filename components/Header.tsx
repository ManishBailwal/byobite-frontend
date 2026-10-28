
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronDown,
  MapPin,
  Users,
  CalendarPlus,
  Menu,
  Utensils,
  X,
  Info,
} from "lucide-react";
import { COLORS } from "@/lib/colors";

const navLinks = [
  // {
  //   label: "Explore Places",
  //   href: "/explore",
  //   icon: MapPin,
  // },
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

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMobileMenu = () => setMobileMenuOpen(false);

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
          <nav
            aria-label="Mobile navigation"
            className="flex flex-col gap-1"
          >
            {navLinks.map((link) => {
              const Icon = link.icon;

              return (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={closeMobileMenu}
                  className="flex items-center justify-between rounded-xl px-3 py-3.5 text-sm font-medium transition-colors hover:bg-white"
                  style={{ color: COLORS.text }}
                >
                  <span className="flex items-center gap-3">
                    <Icon
                      size={18}
                      style={{ color: COLORS.primary }}
                    />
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

            {/* Host a Bite */}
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

            {/* Login */}
            <Link
              href="/login"
              onClick={closeMobileMenu}
              className="mt-2 rounded-xl px-3 py-3 text-sm font-semibold"
              style={{ color: COLORS.primary }}
            >
              Log in
            </Link>

            {/* Sign up */}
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
          </nav>
        </div>
      )}
    </header>
  );
}
