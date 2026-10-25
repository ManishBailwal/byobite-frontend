"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Heart,
  MapPin,
  Sparkles,
  Users,
  UtensilsCrossed,
  CalendarPlus,
  Leaf,
  Coffee,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { COLORS } from "@/lib/colors";

const experiences = [
  {
    number: "01",
    icon: MapPin,
    title: "Explore Places",
    subtitle: "Find somewhere that feels right.",
    description:
      "Discover cafés, gardens, picnic spots, and unique spaces where you can plan your own kind of food experience.",
    href: "/explore",
    linkText: "Find your place",
  },
  {
    number: "02",
    icon: Users,
    title: "Join a Bite",
    subtitle: "Good food brings people closer.",
    description:
      "Find gatherings, meet like-minded people, and enjoy the simple pleasure of sharing a moment around food.",
    href: "/bites",
    linkText: "Find your people",
  },
  {
    number: "03",
    icon: CalendarPlus,
    title: "Host a Bite",
    subtitle: "Your idea. Your people. Your table.",
    description:
      "Bring your idea to life, invite others to join, and create a gathering that feels personal and memorable.",
    href: "/host-a-bite",
    linkText: "Create a gathering",
  },
];

const values = [
  {
    icon: Heart,
    title: "Connection comes first",
    description:
      "The best moments aren't always planned. We believe food can turn an ordinary day into a meaningful memory.",
  },
  {
    icon: UtensilsCrossed,
    title: "Make it your own",
    description:
      "Your food, your preferences, your kind of gathering. We want you to have more freedom in how you experience a place.",
  },
  {
    icon: Leaf,
    title: "Discover the unexpected",
    description:
      "A hidden garden, a quiet corner, a new group of friends. Sometimes the smallest discoveries become your favourite stories.",
  },
];

const moments = [
  {
    image: "/byowHero.jpeg",
    alt: "A welcoming outdoor setting for a relaxed food gathering",
    label: "Find your setting",
    description: "Places that make room for your kind of plans.",
    className: "aspect-[4/5]",
  },
  {
    image:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1000&q=85",
    alt: "Friends spending time together outdoors",
    label: "Meet your people",
    description: "Because everything feels better when shared.",
    className: "aspect-[4/3]",
  },
  {
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1000&q=85",
    alt: "Fresh food arranged for a shared meal",
    label: "Bring your flavour",
    description: "Your favourite food belongs in the experience.",
    className: "aspect-[4/5]",
  },
];

export default function AboutPage() {
  return (
    <>
      <Header />

      <main
        className="overflow-hidden"
        style={{
          backgroundColor: COLORS.background,
          color: COLORS.text,
        }}
      >
        {/* Hero */}
        {/* About Hero */}
<section
  className="relative overflow-hidden"
  style={{ backgroundColor: COLORS.background }}
>
  {/* Subtle decorative background */}
  <div
    className="pointer-events-none absolute -right-24 -top-28 size-80 rounded-full opacity-40 blur-3xl"
    style={{ backgroundColor: COLORS.accent }}
  />
  <div
    className="pointer-events-none absolute -bottom-32 -left-24 size-80 rounded-full opacity-30 blur-3xl"
    style={{ backgroundColor: COLORS.primaryLight }}
  />

  <div className="relative mx-auto w-full max-w-[1600px] px-5 pb-16 pt-16 sm:px-8 sm:pb-20 sm:pt-20 lg:px-12 lg:pb-24 lg:pt-24 xl:px-16">
    {/* Eyebrow */}
    <div className="flex items-center gap-3">
      <span
        className="h-px w-10"
        style={{ backgroundColor: COLORS.secondary }}
      />
      <span
        className="text-xs font-bold uppercase tracking-[0.22em]"
        style={{ color: COLORS.primary }}
      >
        The story behind BYOBite
      </span>
    </div>

    {/* Main heading */}
    <h1
      className="mt-8 max-w-5xl text-5xl font-semibold leading-[1.04] tracking-[-0.055em] sm:text-6xl md:text-7xl lg:text-[6.5rem]"
      style={{ color: COLORS.primary }}
    >
      Food is the{" "}
      <span
        className="font-normal italic"
        style={{ color: COLORS.secondary }}
      >
        beginning.
      </span>
      <br />
      People are the
      <br className="hidden sm:block" /> whole point.
    </h1>

    {/* Description */}
    <p
      className="mt-7 max-w-2xl text-base leading-8 sm:text-lg"
      style={{ color: COLORS.textSecondary }}
    >
      BYOBite is about making more room for the experiences we love:
      bringing our favourite food, discovering welcoming places, and
      meeting people who make an ordinary meal feel extraordinary.
    </p>

    {/* Actions */}
    <div className="mt-9 flex flex-col gap-3 sm:flex-row">
      <Link
        href="/explore"
        className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-full px-7 py-3.5 text-sm font-semibold transition duration-200 hover:-translate-y-0.5 hover:shadow-lg"
        style={{
          backgroundColor: COLORS.primary,
          color: COLORS.textInverse,
          boxShadow: `0 8px 24px ${COLORS.shadow}`,
        }}
      >
        Discover BYOBite
        <ArrowRight
          size={17}
          className="transition-transform group-hover:translate-x-1"
        />
      </Link>

      <Link
        href="/host-a-bite"
        className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-full border px-7 py-3.5 text-sm font-semibold transition duration-200 hover:-translate-y-0.5 hover:bg-white"
        style={{
          borderColor: COLORS.borderStrong,
          color: COLORS.primary,
        }}
      >
        Bring people together
        <ArrowUpRight
          size={17}
          className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </Link>
    </div>

    {/* Experience shortcuts */}
    <div
      className="mt-14 grid max-w-4xl grid-cols-1 border-t pt-6 sm:grid-cols-3 sm:pt-8"
      style={{ borderColor: COLORS.border }}
    >
      {[
        {
          icon: MapPin,
          title: "Explore places",
          description: "Find somewhere that feels right.",
          href: "/explore",
        },
        {
          icon: Users,
          title: "Join a Bite",
          description: "Good food brings people closer.",
          href: "/bites",
        },
        {
          icon: CalendarPlus,
          title: "Host a Bite",
          description: "Your idea. Your people. Your table.",
          href: "/host-a-bite",
        },
      ].map((item, index) => {
        const Icon = item.icon;

        return (
          <Link
            key={item.title}
            href={item.href}
            className={`group flex items-start gap-3 py-4 transition sm:px-5 sm:py-2 ${
              index === 0 ? "sm:pl-0" : ""
            } ${
              index > 0 ? "sm:border-l sm:border-[#E6DED1]" : ""
            }`}
          >
            <span
              className="flex size-11 shrink-0 items-center justify-center rounded-full transition duration-200 group-hover:scale-105"
              style={{
                backgroundColor: COLORS.surfaceSecondary,
                color: COLORS.primary,
              }}
            >
              <Icon size={20} strokeWidth={1.7} />
            </span>

            <span className="min-w-0 pt-0.5">
              <span
                className="block text-xs font-bold uppercase tracking-[0.12em]"
                style={{ color: COLORS.primary }}
              >
                {item.title}
              </span>
              <span
                className="mt-2 block max-w-[190px] text-sm leading-6"
                style={{ color: COLORS.textSecondary }}
              >
                {item.description}
              </span>
            </span>

            <ArrowUpRight
              size={15}
              className="ml-auto shrink-0 opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100"
              color={COLORS.secondary}
            />
          </Link>
        );
      })}
    </div>

    {/* Closing brand statement */}
    <div
      className="mt-10 flex max-w-2xl items-center gap-3 border-t pt-6"
      style={{ borderColor: COLORS.border }}
    >
      <Heart
        size={21}
        strokeWidth={1.6}
        color={COLORS.secondary}
        className="shrink-0"
      />
      <p
        className="text-sm leading-6"
        style={{ color: COLORS.textSecondary }}
      >
        More than finding somewhere to eat.{" "}
        <span className="font-semibold" style={{ color: COLORS.text }}>
          It’s about finding your kind of experience.
        </span>
      </p>
    </div>
  </div>
</section>

        {/* Brand statement */}
        <section
          className="border-y"
          style={{
            backgroundColor: COLORS.surface,
            borderColor: COLORS.borderLight,
          }}
        >
          <div className="mx-auto grid w-full max-w-[1600px] gap-8 px-5 py-14 sm:px-8 sm:py-16 lg:grid-cols-[0.7fr_1.3fr] lg:items-start lg:gap-20 lg:px-12 lg:py-20 xl:px-16">
            <div>
              <p
                className="text-xs font-bold tracking-[0.18em]"
                style={{ color: COLORS.secondary }}
              >
                WHY WE EXIST
              </p>
              <h2
                className="mt-4 max-w-md text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl"
                style={{ color: COLORS.primary }}
              >
                A different way to experience food and the places around us.
              </h2>
            </div>

            <div className="space-y-5">
              <p
                className="text-base leading-8 sm:text-lg"
                style={{ color: COLORS.textSecondary }}
              >
                Sometimes you find a beautiful place but wish you could enjoy
                it with your own food. Sometimes you have a gathering in mind
                but nowhere to start. And sometimes, all you need is an
                opportunity to meet new people over something you love.
              </p>
              <p
                className="text-base leading-8 sm:text-lg"
                style={{ color: COLORS.textSecondary }}
              >
                <span className="font-semibold" style={{ color: COLORS.primary }}>
                  That’s the idea behind BYOBite.
                </span>{" "}
                We’re creating a space to discover places, find gatherings,
                and bring people together around food. The goal is simple:
                make it easier to create experiences that feel personal,
                welcoming, and worth remembering.
              </p>
              <div
                className="inline-flex items-center gap-3 rounded-xl px-4 py-3"
                style={{ backgroundColor: COLORS.primaryLight }}
              >
                <Sparkles size={18} color={COLORS.primary} />
                <span
                  className="text-sm font-medium"
                  style={{ color: COLORS.primary }}
                >
                  Your food. Your people. Your kind of experience.
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Three experiences */}
        <section
          id="our-experience"
          className="mx-auto w-full max-w-[1600px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24 xl:px-16"
        >
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p
                className="text-xs font-bold tracking-[0.18em]"
                style={{ color: COLORS.secondary }}
              >
                THREE WAYS TO MAKE IT YOURS
              </p>
              <h2
                className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.045em] sm:text-4xl lg:text-5xl"
                style={{ color: COLORS.primary }}
              >
                However you like to
                <span
                  className="block font-normal italic"
                  style={{ color: COLORS.secondary }}
                >
                  bring people together.
                </span>
              </h2>
            </div>

            <p
              className="max-w-md text-sm leading-7 sm:text-base"
              style={{ color: COLORS.textSecondary }}
            >
              Come with a plan, find inspiration, or start something new.
              There’s more than one way to have a BYOBite experience.
            </p>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3 lg:mt-14">
            {experiences.map((experience) => {
              const Icon = experience.icon;

              return (
                <article
                  key={experience.number}
                  className="group flex h-full flex-col rounded-[1.5rem] border p-6 transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-8"
                  style={{
                    backgroundColor: COLORS.surface,
                    borderColor: COLORS.borderLight,
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="text-xs font-bold tracking-[0.15em]"
                      style={{ color: COLORS.textMuted }}
                    >
                      {experience.number} / 03
                    </span>
                    <span
                      className="flex size-12 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:rotate-[-5deg] group-hover:scale-105"
                      style={{
                        backgroundColor: COLORS.primaryLight,
                        color: COLORS.primary,
                      }}
                    >
                      <Icon size={22} strokeWidth={1.7} />
                    </span>
                  </div>

                  <h3
                    className="mt-7 text-xl font-semibold tracking-tight sm:text-2xl"
                    style={{ color: COLORS.primary }}
                  >
                    {experience.title}
                  </h3>
                  <p
                    className="mt-2 text-sm font-medium"
                    style={{ color: COLORS.secondary }}
                  >
                    {experience.subtitle}
                  </p>
                  <p
                    className="mt-4 flex-1 text-sm leading-7"
                    style={{ color: COLORS.textSecondary }}
                  >
                    {experience.description}
                  </p>

                  <Link
                    href={experience.href}
                    className="mt-7 inline-flex items-center gap-2 border-t pt-5 text-sm font-semibold transition-all group-hover:gap-3"
                    style={{
                      borderColor: COLORS.borderLight,
                      color: COLORS.primary,
                    }}
                  >
                    {experience.linkText}
                    <ArrowRight size={16} />
                  </Link>
                </article>
              );
            })}
          </div>
        </section>

        {/* Values */}
        <section
          className="border-y"
          style={{
            backgroundColor: COLORS.surfaceSecondary,
            borderColor: COLORS.borderLight,
          }}
        >
          <div className="mx-auto w-full max-w-[1600px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24 xl:px-16">
            <div className="mx-auto max-w-2xl text-center">
              <p
                className="text-xs font-bold tracking-[0.18em]"
                style={{ color: COLORS.secondary }}
              >
                WHAT MATTERS TO US
              </p>
              <h2
                className="mt-4 text-3xl font-semibold tracking-[-0.045em] sm:text-4xl lg:text-5xl"
                style={{ color: COLORS.primary }}
              >
                The little things that make a big difference.
              </h2>
              <p
                className="mt-5 text-sm leading-7 sm:text-base"
                style={{ color: COLORS.textSecondary }}
              >
                The details may change from one gathering to another. The
                feeling we’re working towards stays the same.
              </p>
            </div>

            <div className="mt-12 grid gap-4 md:grid-cols-3 lg:mt-16">
              {values.map((value) => {
                const Icon = value.icon;

                return (
                  <div
                    key={value.title}
                    className="rounded-[1.5rem] border p-6 sm:p-8"
                    style={{
                      backgroundColor: COLORS.surface,
                      borderColor: COLORS.borderLight,
                    }}
                  >
                    <div
                      className="flex size-12 items-center justify-center rounded-2xl"
                      style={{
                        backgroundColor: COLORS.primaryLight,
                        color: COLORS.primary,
                      }}
                    >
                      <Icon size={22} strokeWidth={1.7} />
                    </div>
                    <h3
                      className="mt-6 text-lg font-semibold"
                      style={{ color: COLORS.primary }}
                    >
                      {value.title}
                    </h3>
                    <p
                      className="mt-3 text-sm leading-7"
                      style={{ color: COLORS.textSecondary }}
                    >
                      {value.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Inspiration gallery */}
        <section className="mx-auto w-full max-w-[1600px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24 xl:px-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p
                className="text-xs font-bold tracking-[0.18em]"
                style={{ color: COLORS.secondary }}
              >
                THE BYOBITE FEELING
              </p>
              <h2
                className="mt-4 text-3xl font-semibold tracking-[-0.045em] sm:text-4xl lg:text-5xl"
                style={{ color: COLORS.primary }}
              >
                More than a meal.
                <span
                  className="block font-normal italic"
                  style={{ color: COLORS.secondary }}
                >
                  A memory in the making.
                </span>
              </h2>
            </div>
            <Link
              href="/explore"
              className="inline-flex items-center gap-2 text-sm font-semibold transition hover:gap-3"
              style={{ color: COLORS.primary }}
            >
              Explore places <ArrowRight size={17} />
            </Link>
          </div>

          <div className="mt-10 grid items-start gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {moments.map((moment, index) => (
              <article
                key={moment.label}
                className={`group ${index === 1 ? "lg:mt-12" : ""}`}
              >
                <div
                  className={`relative overflow-hidden rounded-[1.5rem] ${moment.className}`}
                  style={{ backgroundColor: COLORS.surfaceSecondary }}
                >
                  <Image
                    src={moment.image}
                    alt={moment.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#182D23]/65 via-transparent to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                    <p className="text-xl font-semibold text-white">
                      {moment.label}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-white/80">
                      {moment.description}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Closing CTA */}
        <section className="px-5 pb-16 sm:px-8 sm:pb-20 lg:px-12 xl:px-16">
          <div
            className="relative mx-auto max-w-[1500px] overflow-hidden rounded-[2rem] px-6 py-14 sm:px-12 sm:py-16 lg:rounded-[2.5rem] lg:py-20"
            style={{ backgroundColor: COLORS.primary }}
          >
            <div className="pointer-events-none absolute -right-20 -top-28 size-72 rounded-full border border-white/10" />
            <div className="pointer-events-none absolute -bottom-36 -left-16 size-80 rounded-full border border-white/10" />

            <div className="relative mx-auto max-w-3xl text-center">
              <div
                className="mx-auto flex size-12 items-center justify-center rounded-2xl"
                style={{
                  backgroundColor: "rgba(255,255,255,0.12)",
                  color: COLORS.accent,
                }}
              >
                <Heart size={23} />
              </div>

              <h2 className="mt-6 text-3xl font-semibold leading-tight tracking-[-0.04em] text-white sm:text-4xl lg:text-5xl">
                There’s a place for you
                <span
                  className="block font-normal italic"
                  style={{ color: COLORS.accent }}
                >
                  at this table.
                </span>
              </h2>

              <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/75 sm:text-base">
                Discover a new favourite place, join a gathering, or be the
                reason everyone comes together. Your next story starts here.
              </p>

              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <Link
                  href="/explore"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold transition hover:-translate-y-0.5"
                  style={{ color: COLORS.primary }}
                >
                  Explore places <ArrowRight size={16} />
                </Link>
                <Link
                  href="/bites"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Join a Bite <Users size={16} />
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-white/60">
                <span className="inline-flex items-center gap-1.5">
                  <Check size={14} /> Discover places
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check size={14} /> Meet people
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check size={14} /> Make memories
                </span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
