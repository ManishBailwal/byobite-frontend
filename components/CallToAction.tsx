
"use client";

import Link from "next/link";
import {
  ArrowRight,
  Sparkles,
  Users,
  CalendarPlus,
  UtensilsCrossed,
} from "lucide-react";
import { COLORS } from "@/lib/colors";

const experiences = [
  {
    icon: Users,
    title: "Join a Bite",
    description: "Discover gatherings, meet new people, and share good food.",
    href: "/bites",
  },
  {
    icon: CalendarPlus,
    title: "Host a Bite",
    description: "Create a gathering and bring your community together.",
    href: "/host-a-bite",
  },
];

export default function CallToAction() {
  return (
    <section
      className="w-full px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20 xl:px-16"
      style={{ backgroundColor: COLORS.background }}
    >
      <div
        className="relative mx-auto w-full max-w-[1600px] overflow-hidden rounded-[28px] px-6 py-12 sm:px-10 sm:py-16 lg:px-16 lg:py-20"
        style={{ backgroundColor: COLORS.primary }}
      >
        {/* Decorative elements */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-28 size-72 rounded-full border border-white/10 sm:size-96"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-8 -top-16 size-56 rounded-full border border-white/10 sm:size-72"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 -left-20 size-64 rounded-full bg-white/[0.04] sm:size-80"
        />

        <div className="relative z-10 grid items-center gap-12 lg:grid-cols-[1fr_auto] lg:gap-14">
          {/* Main content */}
          <div className="max-w-3xl">
            <span
              className="inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.16em]"
              style={{
                borderColor: "rgba(255,255,255,0.20)",
                backgroundColor: "rgba(255,255,255,0.08)",
                color: COLORS.accent,
              }}
            >
              <Sparkles size={14} />
              Bring your own food. Find your people.
            </span>

            <h2 className="mt-6 text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-6xl">
              Good food.
              <span
                className="block"
                style={{ color: COLORS.accent }}
              >
                Better company.
              </span>
            </h2>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-white/75 sm:text-base sm:leading-8">
              Life is better when shared. Join a Bite to connect with
              people over food, or host your own gathering at a
              public picnic-friendly spot. Bring what you love,
              meet your people, and make memories together.
            </p>

            {/* Primary actions */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/bites"
                className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5"
                style={{
                  backgroundColor: COLORS.accent,
                  color: COLORS.primary,
                }}
              >
                <Users size={17} />
                Join a Bite
                <ArrowRight
                  size={17}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="/host-a-bite"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-white/10"
              >
                <CalendarPlus size={17} />
                Host a Bite
              </Link>
            </div>

            <p className="mt-5 text-sm text-white/65">
              Your food. Your people. Your kind of gathering.
            </p>
          </div>

          {/* Decorative food and community icon */}
          <div className="hidden lg:flex lg:justify-end">
            <div className="flex size-40 items-center justify-center rounded-full border border-white/20 bg-white/[0.06] xl:size-52">
              <div
                className="flex size-28 items-center justify-center rounded-full xl:size-36"
                style={{
                  backgroundColor: COLORS.accent,
                  color: COLORS.primary,
                }}
              >
                <UtensilsCrossed size={48} strokeWidth={1.5} />
              </div>
            </div>
          </div>
        </div>

        {/* Core experience shortcuts */}
        <div className="relative z-10 mt-12 grid gap-3 border-t border-white/15 pt-7 sm:grid-cols-2 lg:mt-14 lg:gap-5">
          {experiences.map((experience) => {
            const Icon = experience.icon;

            return (
              <Link
                key={experience.title}
                href={experience.href}
                className="group flex items-start gap-4 rounded-2xl p-4 transition-colors duration-200 hover:bg-white/[0.07] sm:p-5"
              >
                <div
                  className="flex size-11 shrink-0 items-center justify-center rounded-xl"
                  style={{
                    backgroundColor: "rgba(255,255,255,0.10)",
                    color: COLORS.accent,
                  }}
                >
                  <Icon size={20} strokeWidth={1.8} />
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-semibold text-white sm:text-base">
                    {experience.title}
                  </h3>

                  <p className="mt-1 text-xs leading-5 text-white/65 sm:text-sm">
                    {experience.description}
                  </p>
                </div>

                <ArrowRight
                  size={17}
                  className="mt-1 shrink-0 text-white/60 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-white"
                />
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
