
import Image from "next/image";
import Link from "next/link";
import {
  MapPin,
  ArrowRight,
  Search,
  Users,
  CalendarPlus,
} from "lucide-react";
import { COLORS } from "@/lib/colors";

const categories = [
  "Garden cafés",
  "Picnic spots",
  "Unique hideaways",
];

const experiences = [
  {
    title: "Explore Places",
    description: "Find venues that welcome your own food.",
    href: "/explore",
    icon: MapPin,
    accent: COLORS.primaryLight,
  },
  {
    title: "Join a Bite",
    description: "Meet people at food-loving gatherings.",
    href: "/bites",
    icon: Users,
    accent: "#F7E8DF",
  },
  {
    title: "Host a Bite",
    description: "Create a gathering of your own.",
    href: "/host-a-bite",
    icon: CalendarPlus,
    accent: "#F0E9DD",
  },
];

export default function Hero() {
  return (
    <section
      className="w-full overflow-hidden"
      style={{ backgroundColor: COLORS.background }}
    >
      <div className="mx-auto w-full max-w-[1600px] px-5 py-10 sm:px-8  lg:px-12  xl:px-16 ">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14 xl:gap-20">
          {/* Left: Hero content */}
          <div className="relative z-10 w-full">
            <div
              className="mb-6 inline-flex items-center gap-2 rounded-full px-4 py-2"
              style={{ backgroundColor: COLORS.accent }}
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: COLORS.secondary }}
              />

              <span
                className="text-xs font-semibold uppercase tracking-[0.16em]"
                style={{ color: COLORS.primary }}
              >
                Your food. Your people. Your rules.
              </span>
            </div>

            <h1
              className="max-w-3xl text-5xl font-semibold leading-[1.08] tracking-tight sm:text-6xl lg:text-6xl xl:text-7xl"
              style={{ color: COLORS.text }}
            >
              Good food.
              <br />
              Great places.
              <br />
              <span style={{ color: COLORS.primary }}>
                Better company.
              </span>
            </h1>

            <p
              className="mt-6 max-w-xl text-base leading-7 sm:text-lg sm:leading-8"
              style={{ color: COLORS.textSecondary }}
            >
              Discover places where you can bring your favourite food,
              join gatherings with like-minded people, or host a bite
              and bring everyone together.
            </p>

            {/* Primary actions */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                href="/explore"
                className="group inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5"
                style={{
                  backgroundColor: COLORS.primary,
                  boxShadow: `0 8px 20px ${COLORS.shadow}`,
                }}
              >
                <MapPin size={17} />
                Explore Places
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </Link>

              <Link
                href="/bites"
                className="inline-flex items-center justify-center gap-2 rounded-xl border px-5 py-3.5 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5"
                style={{
                  color: COLORS.primary,
                  backgroundColor: COLORS.surface,
                  borderColor: COLORS.border,
                }}
              >
                <Users size={17} />
                Join a Bite
              </Link>
            </div>

            

            {/* Explore categories */}
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span
                className="mr-1 text-xs font-medium"
                style={{ color: COLORS.textMuted }}
              >
                Explore:
              </span>

              {categories.map((category) => (
                <Link
                  key={category}
                  href={`/explore?category=${encodeURIComponent(category)}`}
                  className="rounded-full border px-3 py-2 text-xs font-medium transition-colors hover:bg-white"
                  style={{
                    color: COLORS.textSecondary,
                    borderColor: COLORS.border,
                  }}
                >
                  {category}
                </Link>
              ))}
            </div>

            {/* Host a Bite prompt */}
            <Link
              href="/host-a-bite"
              className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold transition-opacity hover:opacity-75"
              style={{ color: COLORS.primary }}
            >
              Have an idea for a gathering? Host a Bite
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>

          {/* Right: Lifestyle image */}
          <div className="relative w-full">
            {/* Decorative glow */}
            <div
              className="absolute -right-5 -top-5 h-32 w-32 rounded-full opacity-60 blur-3xl"
              style={{ backgroundColor: COLORS.accent }}
            />

            <div
              className="relative aspect-[4/3] w-full overflow-hidden rounded-[2rem] sm:aspect-[5/4] lg:aspect-[4/4.2] xl:aspect-[5/4.5]"
              style={{ backgroundColor: COLORS.surfaceSecondary }}
            >
              <Image
                src="/byowHero.jpeg"
                alt="An inviting outdoor dining space for sharing food and making memories"
                fill
                priority
                sizes="(max-width: 1023px) 100vw, 50vw"
                className="object-cover"
              />

              {/* Image overlay */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, transparent 35%, rgba(28,35,29,0.72) 100%)",
                }}
              />

              {/* Image caption */}
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 lg:p-7 xl:p-10">
                <span
                  className="inline-flex rounded-full px-3 py-1.5 text-xs font-medium"
                  style={{
                    backgroundColor: COLORS.surface,
                    color: COLORS.primary,
                  }}
                >
                  More than just a meal
                </span>

                <p className="mt-3 max-w-md text-2xl font-semibold leading-snug text-white sm:text-3xl xl:text-4xl">
                  Bring your food. Find your people. Make memories.
                </p>

                <p className="mt-3 max-w-sm text-sm leading-6 text-white/85 sm:text-base">
                  The freedom to eat your way, wherever good company
                  brings you together.
                </p>
              </div>
            </div>

            {/* Floating information card */}
            <div
              className="absolute -bottom-5 left-4 hidden max-w-[245px] rounded-2xl border p-4 shadow-lg sm:block lg:-left-5 xl:-left-6"
              style={{
                backgroundColor: COLORS.surface,
                borderColor: COLORS.borderLight,
              }}
            >
              <div className="flex items-center gap-3">
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                  style={{ backgroundColor: COLORS.primaryLight }}
                >
                  <Users size={19} color={COLORS.primary} />
                </span>

                <div>
                  <p
                    className="text-sm font-semibold"
                    style={{ color: COLORS.text }}
                  >
                    Good food brings us together.
                  </p>

                  <p
                    className="mt-1 text-xs"
                    style={{ color: COLORS.textMuted }}
                  >
                    Your plans, your way.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Three experiences */}
        <div className="mt-16 grid grid-cols-1 gap-4 sm:mt-20 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {experiences.map((experience) => {
            const Icon = experience.icon;

            return (
              <Link
                key={experience.title}
                href={experience.href}
                className="group flex items-start gap-4 rounded-2xl border p-5 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg sm:p-6"
                style={{
                  backgroundColor: COLORS.surface,
                  borderColor: COLORS.borderLight,
                }}
              >
                <span
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
                  style={{ backgroundColor: experience.accent }}
                >
                  <Icon size={22} color={COLORS.primary} />
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h2
                      className="text-base font-semibold"
                      style={{ color: COLORS.text }}
                    >
                      {experience.title}
                    </h2>

                    <ArrowRight
                      size={17}
                      className="shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                      color={COLORS.primary}
                    />
                  </div>

                  <p
                    className="mt-2 text-sm leading-6"
                    style={{ color: COLORS.textSecondary }}
                  >
                    {experience.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
