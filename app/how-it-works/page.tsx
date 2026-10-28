
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Users,
  CalendarPlus,
  Search,
  Utensils,
  Heart,
  CheckCircle2,
  Sparkles,
  HandHeart,
  MapPin,
  UserPlus,
} from "lucide-react";

import { COLORS } from "@/lib/colors";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

const experiences = [
  {
    number: "01",
    icon: Users,
    eyebrow: "MEET YOUR PEOPLE",
    title: "Join a Bite",
    description:
      "Step outside your usual circle, meet new people, and enjoy a shared gathering over food. Come on your own or with friends.",
    points: [
      "Discover upcoming social gatherings",
      "Check the date, location, and gathering details",
      "Meet people and build meaningful connections",
    ],
    href: "/bites",
    cta: "Find a Bite",
    image:
      "https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "A group of people enjoying food and conversation together",
  },
  {
    number: "02",
    icon: CalendarPlus,
    eyebrow: "BRING PEOPLE TOGETHER",
    title: "Host a Bite",
    description:
      "Have an idea for a picnic, potluck, or casual get-together? Create your own Bite and invite people to share the experience.",
    points: [
      "Give your gathering a name and description",
      "Choose a public picnic-friendly location",
      "Set the date, time, and guest capacity",
    ],
    href: "/host-a-bite",
    cta: "Host Your Own Bite",
    image:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "An inviting outdoor-style gathering arranged for guests",
  },
];

const steps = [
  {
    icon: Search,
    title: "Find or create a Bite",
    description:
      "Browse upcoming gatherings to find one that interests you, or start your own and decide what kind of experience you want to create.",
  },
  {
    icon: Utensils,
    title: "Bring your own food",
    description:
      "Plan what you would like to eat and bring along. Follow the gathering details and any applicable location rules.",
  },
  {
    icon: Heart,
    title: "Meet, share, and connect",
    description:
      "Show up, enjoy the food, start conversations, and get to know people beyond your usual social circle.",
  },
];

export default function HowItWorksPage() {
  return (
    <main
      className="min-h-screen"
      style={{
        backgroundColor: COLORS.background,
        color: COLORS.text,
      }}
    >
      <Header />

      {/* Hero */}
      <section className="mx-auto max-w-[1440px] px-5 pb-14 pt-12 sm:px-8 sm:pb-20 sm:pt-16 lg:px-12">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <span
              className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em]"
              style={{
                backgroundColor: COLORS.primaryLight,
                color: COLORS.primary,
              }}
            >
              <Sparkles size={14} />
              Good food, new connections
            </span>

            <h1 className="mt-6 max-w-2xl text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              Meet strangers.
              <span
                className="mt-2 block"
                style={{ color: COLORS.primary }}
              >
                Leave as friends.
              </span>
            </h1>

            <p
              className="mt-6 max-w-xl text-base leading-7 sm:text-lg sm:leading-8"
              style={{ color: COLORS.textSecondary }}
            >
              BYOBite brings people together through shared food and
              social gatherings. Join a Bite to meet new people, or
              host your own gathering and turn a simple idea into
              a memorable experience.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/bites"
                className="inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold transition-all hover:-translate-y-0.5 hover:opacity-90"
                style={{
                  backgroundColor: COLORS.primary,
                  color: COLORS.textInverse,
                  boxShadow: `0 8px 20px ${COLORS.shadow}`,
                }}
              >
                <Users size={17} />
                Join a Bite
                <ArrowRight size={17} />
              </Link>

              <Link
                href="/host-a-bite"
                className="inline-flex items-center justify-center gap-2 rounded-xl border px-5 py-3.5 text-sm font-semibold transition-colors hover:bg-white"
                style={{
                  backgroundColor: COLORS.surface,
                  borderColor: COLORS.border,
                  color: COLORS.primary,
                }}
              >
                <CalendarPlus size={17} />
                Host a Bite
              </Link>
            </div>

            <div
              className="mt-7 flex items-center gap-2 text-sm"
              style={{ color: COLORS.textSecondary }}
            >
              <CheckCircle2 size={17} color={COLORS.success} />
              Bring your food. Find your people. Make memories.
            </div>
          </div>

          {/* Hero image */}
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -right-3 -top-3 h-28 w-28 rounded-full blur-3xl"
              style={{ backgroundColor: COLORS.accent }}
            />

            <div
              className="relative aspect-[5/4] overflow-hidden rounded-[2rem]"
              style={{ backgroundColor: COLORS.surfaceSecondary }}
            >
              <Image
                src="https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?auto=format&fit=crop&w=1400&q=85"
                alt="Food prepared for people to enjoy together"
                fill
                priority
                sizes="(max-width: 1023px) 100vw, 50vw"
                className="object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <span
                  className="inline-flex rounded-full px-3 py-1.5 text-xs font-semibold"
                  style={{
                    backgroundColor: COLORS.surface,
                    color: COLORS.primary,
                  }}
                >
                  The BYOBite idea
                </span>

                <p className="mt-3 max-w-md text-2xl font-semibold leading-snug text-white sm:text-3xl">
                  Less scrolling. More shared moments.
                </p>

                <p className="mt-3 max-w-md text-sm leading-6 text-white/80">
                  Because some of the best connections start with
                  a simple hello and something good to eat.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Two core experiences */}
      <section
        className="border-y"
        style={{
          backgroundColor: COLORS.surface,
          borderColor: COLORS.borderLight,
        }}
      >
        <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
          <div className="mx-auto max-w-2xl text-center">
            <p
              className="text-xs font-semibold uppercase tracking-[0.16em]"
              style={{ color: COLORS.secondary }}
            >
              Two ways to connect
            </p>

            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Your next great Bite starts here
            </h2>

            <p
              className="mt-4 text-base leading-7"
              style={{ color: COLORS.textSecondary }}
            >
              Come as you are, bring what you love, and find your
              place in a community built around food and connection.
            </p>
          </div>

          <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-2 lg:gap-8">
            {experiences.map((experience) => {
              const Icon = experience.icon;

              return (
                <article
                  key={experience.number}
                  className="group overflow-hidden rounded-2xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                  style={{
                    backgroundColor: COLORS.background,
                    borderColor: COLORS.borderLight,
                  }}
                >
                  <div className="relative aspect-[5/3] overflow-hidden">
                    <Image
                      src={experience.image}
                      alt={experience.imageAlt}
                      fill
                      sizes="(max-width: 767px) 100vw, 50vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

                    <span
                      className="absolute left-4 top-4 rounded-full px-3 py-1.5 text-xs font-semibold"
                      style={{
                        backgroundColor: COLORS.surface,
                        color: COLORS.primary,
                      }}
                    >
                      {experience.number}
                    </span>
                  </div>

                  <div className="p-6 sm:p-7">
                    <div
                      className="flex h-11 w-11 items-center justify-center rounded-xl"
                      style={{ backgroundColor: COLORS.primaryLight }}
                    >
                      <Icon size={21} color={COLORS.primary} />
                    </div>

                    <p
                      className="mt-5 text-xs font-semibold uppercase tracking-[0.14em]"
                      style={{ color: COLORS.secondary }}
                    >
                      {experience.eyebrow}
                    </p>

                    <h3 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                      {experience.title}
                    </h3>

                    <p
                      className="mt-3 text-sm leading-6 sm:text-base"
                      style={{ color: COLORS.textSecondary }}
                    >
                      {experience.description}
                    </p>

                    <ul className="mt-5 space-y-3">
                      {experience.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-sm leading-5"
                        >
                          <CheckCircle2
                            size={17}
                            className="mt-0.5 shrink-0"
                            color={COLORS.success}
                          />

                          <span style={{ color: COLORS.textSecondary }}>
                            {point}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <Link
                      href={experience.href}
                      className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3.5 text-sm font-semibold transition-opacity hover:opacity-85"
                      style={{
                        backgroundColor: COLORS.primary,
                        color: COLORS.textInverse,
                      }}
                    >
                      {experience.cta}
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p
              className="text-xs font-semibold uppercase tracking-[0.16em]"
              style={{ color: COLORS.secondary }}
            >
              Simple by design
            </p>

            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Three little steps.
              <span
                className="mt-1 block"
                style={{ color: COLORS.primary }}
              >
                A lot of good memories.
              </span>
            </h2>

            <p
              className="mt-5 text-base leading-7"
              style={{ color: COLORS.textSecondary }}
            >
              You don't need a big plan or a big group of friends.
              Start by joining a gathering or hosting one yourself.
              The rest begins with showing up and saying hello.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <Link
                href="/bites"
                className="inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-opacity hover:opacity-85"
                style={{
                  backgroundColor: COLORS.primary,
                  color: COLORS.textInverse,
                }}
              >
                Find a Bite
                <ArrowRight size={16} />
              </Link>

              <Link
                href="/host-a-bite"
                className="inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition-colors hover:bg-white"
                style={{
                  borderColor: COLORS.border,
                  color: COLORS.primary,
                }}
              >
                Start hosting
                <CalendarPlus size={16} />
              </Link>
            </div>
          </div>

          <div className="space-y-4">
            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.title}
                  className="flex gap-4 rounded-2xl border p-5 sm:gap-5 sm:p-6"
                  style={{
                    backgroundColor: COLORS.surface,
                    borderColor: COLORS.borderLight,
                  }}
                >
                  <div
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
                    style={{ backgroundColor: COLORS.primaryLight }}
                  >
                    <Icon size={22} color={COLORS.primary} />
                  </div>

                  <div className="flex-1">
                    <p
                      className="text-xs font-semibold uppercase tracking-[0.12em]"
                      style={{ color: COLORS.secondary }}
                    >
                      Step 0{index + 1}
                    </p>

                    <h3 className="mt-1 text-lg font-semibold">
                      {step.title}
                    </h3>

                    <p
                      className="mt-2 text-sm leading-6"
                      style={{ color: COLORS.textSecondary }}
                    >
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Community message */}
      <section className="px-5 pb-16 sm:px-8 sm:pb-24 lg:px-12">
        <div
          className="relative mx-auto max-w-[1360px] overflow-hidden rounded-[2rem] px-6 py-12 text-center sm:px-12 sm:py-16"
          style={{ backgroundColor: COLORS.primary }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full border border-white/10 sm:h-72 sm:w-72"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-white/[0.05]"
          />

          <div className="relative z-10">
            <div
              className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl"
              style={{ backgroundColor: "rgba(255,255,255,0.14)" }}
            >
              <HandHeart size={24} color={COLORS.textInverse} />
            </div>

            <h2 className="mx-auto mt-5 max-w-2xl text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              There's always room for one more friend.
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/80 sm:text-base">
              Meet someone new, share a meal, and create memories
              worth talking about. Your next favourite connection
              could begin with a Bite.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/bites"
                className="inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold transition-transform hover:-translate-y-0.5"
                style={{
                  backgroundColor: COLORS.surface,
                  color: COLORS.primary,
                }}
              >
                <UserPlus size={17} />
                Find your people
                <ArrowRight size={16} />
              </Link>

              <Link
                href="/host-a-bite"
                className="inline-flex items-center justify-center gap-2 rounded-xl border px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                style={{ borderColor: "rgba(255,255,255,0.35)" }}
              >
                Host a Bite
                <MapPin size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
