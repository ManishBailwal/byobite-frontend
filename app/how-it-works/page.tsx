
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  MapPin,
  Users,
  CalendarPlus,
  Search,
  Utensils,
  Heart,
  CheckCircle2,
  Sparkles,
  Compass,
  HandHeart,
} from "lucide-react";
import { COLORS } from "@/lib/colors";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

const experiences = [
  {
    number: "01",
    icon: Compass,
    eyebrow: "FIND YOUR SPOT",
    title: "Explore Places",
    description:
      "Discover welcoming spaces where you can bring your favourite food and enjoy it your way.",
    points: [
      "Browse places by category and location",
      "Discover gardens, picnic spots and unique hideaways",
      "Check venue details and outside-food policies",
    ],
    href: "/explore",
    cta: "Explore places",
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "A welcoming outdoor dining space surrounded by greenery",
  },
  {
    number: "02",
    icon: Users,
    eyebrow: "MEET YOUR PEOPLE",
    title: "Join a Bite",
    description:
      "Find gatherings that match your interests, meet new people and share good food together.",
    points: [
      "Discover upcoming food gatherings",
      "Find the date, location and gathering details",
      "Connect with people who enjoy similar experiences",
    ],
    href: "/bites",
    cta: "Find a Bite",
    image:
      "https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Friends enjoying a meal together around a table",
  },
  {
    number: "03",
    icon: CalendarPlus,
    eyebrow: "BRING EVERYONE TOGETHER",
    title: "Host a Bite",
    description:
      "Have an idea for a gathering? Create your own experience and invite people to be part of it.",
    points: [
      "Give your gathering a name and description",
      "Choose the date, time, venue and guest capacity",
      "Share your idea and bring people together",
    ],
    href: "/host-a-bite",
    cta: "Host your own Bite",
    image:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "A beautifully arranged table ready for a gathering",
  },
];

const steps = [
  {
    icon: Search,
    title: "Find your kind of experience",
    description:
      "Explore welcoming places or discover a gathering that fits your interests.",
  },
  {
    icon: Utensils,
    title: "Bring what you love",
    description:
      "Plan your food around the venue's rules and the gathering's food arrangements.",
  },
  {
    icon: Heart,
    title: "Make a memory",
    description:
      "Enjoy a new place, meet people, and make more room for good company.",
  },
];

export default function HowItWorksPage() {
  return (
    <main
      className="min-h-screen"
      style={{ backgroundColor: COLORS.background, color: COLORS.text }}
    >
        <Header/>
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
              Simple by design
            </span>

            <h1 className="mt-6 max-w-2xl text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              Good food brings us together.
              <span
                className="mt-2 block"
                style={{ color: COLORS.primary }}
              >
                Here&apos;s how.
              </span>
            </h1>

            <p
              className="mt-6 max-w-xl text-base leading-7 sm:text-lg sm:leading-8"
              style={{ color: COLORS.textSecondary }}
            >
              BYOBite makes it easier to discover places that welcome your
              own food, join shared gatherings, and host experiences of your
              own. Your food, your people, your way.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/explore"
                className="inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold transition-opacity hover:opacity-85"
                style={{
                  backgroundColor: COLORS.primary,
                  color: COLORS.textInverse,
                  boxShadow: `0 8px 20px ${COLORS.shadow}`,
                }}
              >
                Get started
                <ArrowRight size={17} />
              </Link>

              <Link
                href="/bites"
                className="inline-flex items-center justify-center gap-2 rounded-xl border px-5 py-3.5 text-sm font-semibold transition-colors hover:bg-white"
                style={{
                  backgroundColor: COLORS.surface,
                  borderColor: COLORS.border,
                  color: COLORS.primary,
                }}
              >
                Find a gathering
                <Users size={17} />
              </Link>
            </div>

            <div
              className="mt-7 flex items-center gap-2 text-sm"
              style={{ color: COLORS.textSecondary }}
            >
              <CheckCircle2 size={17} color={COLORS.success} />
              Discover. Connect. Gather.
            </div>
          </div>

          <div className="relative">
            <div
              className="absolute -right-3 -top-3 h-28 w-28 rounded-full blur-3xl"
              style={{ backgroundColor: COLORS.accent }}
            />
            <div
              className="relative aspect-[5/4] overflow-hidden rounded-[2rem]"
              style={{ backgroundColor: COLORS.surfaceSecondary }}
            >
              <Image
                src="https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?auto=format&fit=crop&w=1400&q=85"
                alt="A welcoming meal prepared for sharing"
                fill
                priority
                sizes="(max-width: 1023px) 100vw, 50vw"
                className="object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />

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
                  Less about where the food comes from. More about who you
                  share it with.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Three ways */}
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
              Three ways to experience BYOBite
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Your next great Bite starts here
            </h2>
            <p
              className="mt-4 text-base leading-7"
              style={{ color: COLORS.textSecondary }}
            >
              Come to discover a place, find your people, or create a
              gathering that brings everyone together.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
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
                      sizes="(max-width: 767px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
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

                  <div className="p-6">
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

                    <h3 className="mt-2 text-2xl font-semibold tracking-tight">
                      {experience.title}
                    </h3>

                    <p
                      className="mt-3 text-sm leading-6"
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
                      className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-opacity hover:opacity-85"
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

      {/* Simple steps */}
      <section className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p
              className="text-xs font-semibold uppercase tracking-[0.16em]"
              style={{ color: COLORS.secondary }}
            >
              It really is that simple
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
              Whether you&apos;re heading out solo, meeting new people, or
              planning something with friends, start with an idea and let the
              gathering take shape.
            </p>

            <Link
              href="/host-a-bite"
              className="mt-7 inline-flex items-center gap-2 text-sm font-semibold"
              style={{ color: COLORS.primary }}
            >
              Have an idea? Host a Bite
              <ArrowRight size={17} />
            </Link>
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

      {/* Closing CTA */}
      <section className="px-5 pb-16 sm:px-8 sm:pb-24 lg:px-12">
        <div
          className="mx-auto max-w-[1360px] overflow-hidden rounded-[2rem] px-6 py-12 text-center sm:px-12 sm:py-16"
          style={{ backgroundColor: COLORS.primary }}
        >
          <div
            className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl"
            style={{ backgroundColor: "rgba(255,255,255,0.14)" }}
          >
            <HandHeart size={24} color={COLORS.textInverse} />
          </div>

          <h2 className="mx-auto mt-5 max-w-2xl text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            There&apos;s always room for one more at the table.
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/80 sm:text-base">
            Find a welcoming place, join a gathering, or start something of
            your own. Your next favourite memory could begin with a Bite.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/explore"
              className="inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold"
              style={{
                backgroundColor: COLORS.surface,
                color: COLORS.primary,
              }}
            >
              Explore places
              <MapPin size={16} />
            </Link>

            <Link
              href="/bites"
              className="inline-flex items-center justify-center gap-2 rounded-xl border px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              style={{ borderColor: "rgba(255,255,255,0.35)" }}
            >
              Join a Bite
              <Users size={16} />
            </Link>
          </div>
        </div>
      </section>
      <Footer/>
    </main>
  );
}
