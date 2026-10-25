
import Link from "next/link";
import {
  MapPin,
  Utensils,
  Heart,
  ArrowRight,
  Search,
  CheckCircle2,
  Users,
  CalendarPlus,
  Sparkles,
} from "lucide-react";
import { COLORS } from "@/lib/colors";

const experiences = [
  {
    number: "01",
    eyebrow: "FIND YOUR PLACE",
    title: "Explore Places",
    description:
      "Discover garden cafés, picnic spots, rooftops, and unique venues where bringing your own food is welcome.",
    points: [
      "Discover BYO-friendly venues",
      "Compare locations and policies",
      "Find a place for your plans",
    ],
    icon: MapPin,
    accent: COLORS.primaryLight,
    href: "/explore",
    action: "Explore places",
  },
  {
    number: "02",
    eyebrow: "MEET YOUR PEOPLE",
    title: "Join a Bite",
    description:
      "Join a platform-hosted or partner-hosted gathering, bring your favourite food, and meet people who share your interests.",
    points: [
      "Discover upcoming gatherings",
      "Reserve your seat",
      "Share food and good company",
    ],
    icon: Users,
    accent: "#F4E2D9",
    href: "/bites",
    action: "Find a gathering",
  },
  {
    number: "03",
    eyebrow: "BRING PEOPLE TOGETHER",
    title: "Host a Bite",
    description:
      "Turn your idea into a gathering. Plan a picnic, organise a casual meetup, or bring people together over a shared meal.",
    points: [
      "Create your gathering",
      "Choose a suitable location",
      "Welcome people to your event",
    ],
    icon: CalendarPlus,
    accent: COLORS.accent,
    href: "/host-a-bite",
    action: "Host a gathering",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="w-full overflow-hidden py-16 sm:py-20 lg:py-28"
      style={{ backgroundColor: COLORS.surface }}
    >
      <div className="mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* Section heading */}
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="max-w-3xl">
            <div className="mb-4 flex items-center gap-2">
              <span
                className="h-px w-8"
                style={{ backgroundColor: COLORS.secondary }}
              />

              <p
                className="text-xs font-semibold uppercase tracking-[0.2em]"
                style={{ color: COLORS.secondary }}
              >
                YOUR FOOD, YOUR PEOPLE, YOUR WAY
              </p>
            </div>

            <h2
              className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl xl:text-6xl"
              style={{ color: COLORS.text }}
            >
              One idea.
              <br className="sm:hidden" /> Three ways to
              <span
                className="block"
                style={{ color: COLORS.primary }}
              >
                make it memorable.
              </span>
            </h2>

            <p
              className="mt-5 max-w-2xl text-sm leading-7 sm:text-base sm:leading-8"
              style={{ color: COLORS.textSecondary }}
            >
              Whether you want to find a place for your own food,
              meet new people over a meal, or organise a gathering
              yourself, BYOBite gives you a way to bring it all together.
            </p>
          </div>

          {/* Supporting note */}
          <div
            className="hidden items-center gap-3 rounded-2xl border p-4 lg:flex"
            style={{
              backgroundColor: COLORS.background,
              borderColor: COLORS.borderLight,
            }}
          >
            <div
              className="flex h-11 w-11 items-center justify-center rounded-xl"
              style={{ backgroundColor: COLORS.primaryLight }}
            >
              <CheckCircle2 size={22} color={COLORS.primary} />
            </div>

            <div>
              <p
                className="text-sm font-semibold"
                style={{ color: COLORS.text }}
              >
                Your plans, your choice
              </p>

              <p
                className="mt-1 text-xs"
                style={{ color: COLORS.textMuted }}
              >
                Discover your own way to connect.
              </p>
            </div>
          </div>
        </div>

        {/* Three core experiences */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-14 md:grid-cols-2 xl:grid-cols-3 xl:gap-6">
          {experiences.map((experience) => {
            const Icon = experience.icon;

            return (
              <article
                key={experience.number}
                className="group flex flex-col rounded-3xl border p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-8 lg:p-9"
                style={{
                  backgroundColor: COLORS.background,
                  borderColor: COLORS.borderLight,
                  boxShadow: `0 5px 24px ${COLORS.shadow}`,
                }}
              >
                {/* Number and icon */}
                <div className="flex items-center justify-between">
                  <span
                    className="text-sm font-semibold tracking-widest"
                    style={{ color: COLORS.textMuted }}
                  >
                    {experience.number}
                  </span>

                  <div
                    className="flex h-14 w-14 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-105"
                    style={{ backgroundColor: experience.accent }}
                  >
                    <Icon
                      size={25}
                      strokeWidth={1.8}
                      color={COLORS.primary}
                    />
                  </div>
                </div>

                {/* Content */}
                <p
                  className="mt-7 text-[11px] font-semibold tracking-[0.17em]"
                  style={{ color: COLORS.secondary }}
                >
                  {experience.eyebrow}
                </p>

                <h3
                  className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl"
                  style={{ color: COLORS.text }}
                >
                  {experience.title}
                </h3>

                <p
                  className="mt-4 text-sm leading-7 sm:text-base"
                  style={{ color: COLORS.textSecondary }}
                >
                  {experience.description}
                </p>

                {/* Feature checklist */}
                <ul className="mt-6 space-y-3">
                  {experience.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm"
                      style={{ color: COLORS.textSecondary }}
                    >
                      <CheckCircle2
                        size={17}
                        className="mt-0.5 shrink-0"
                        color={COLORS.success}
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                {/* Card action */}
                <div
                  className="mt-8 border-t pt-5"
                  style={{ borderColor: COLORS.borderLight }}
                >
                  <Link
                    href={experience.href}
                    className="group/link inline-flex w-full items-center justify-between gap-3 rounded-xl px-4 py-3.5 text-sm font-semibold transition-all hover:opacity-85"
                    style={{
                      backgroundColor: COLORS.primaryLight,
                      color: COLORS.primary,
                    }}
                  >
                    {experience.action}

                    <ArrowRight
                      size={17}
                      className="transition-transform group-hover/link:translate-x-1"
                    />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div
          className="mt-8 flex flex-col gap-5 rounded-3xl p-6 sm:mt-10 sm:p-8 lg:flex-row lg:items-center lg:justify-between lg:px-10 lg:py-9"
          style={{
            backgroundColor: COLORS.primary,
            boxShadow: `0 12px 35px ${COLORS.shadow}`,
          }}
        >
          <div className="flex items-start gap-4">
            <div
              className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-2xl sm:flex"
              style={{
                backgroundColor: "rgba(255,255,255,0.12)",
              }}
            >
              <Sparkles size={23} color={COLORS.textInverse} />
            </div>

            <div>
              <h3
                className="text-xl font-semibold sm:text-2xl"
                style={{ color: COLORS.textInverse }}
              >
                Good food is better together.
              </h3>

              <p
                className="mt-2 max-w-2xl text-sm leading-6"
                style={{ color: "rgba(255,255,255,0.78)" }}
              >
                Find your next favourite spot, join a gathering,
                or create an experience people will remember.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/explore"
              className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold transition-all hover:-translate-y-0.5 sm:w-fit"
              style={{
                backgroundColor: COLORS.surface,
                color: COLORS.primary,
              }}
            >
              <Search size={17} />
              Get started
              <ArrowRight size={17} />
            </Link>

            <Link
              href="/host-a-bite"
              className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-xl border px-5 py-3.5 text-sm font-semibold transition-colors hover:bg-white/10 sm:w-fit"
              style={{
                borderColor: "rgba(255,255,255,0.35)",
                color: COLORS.textInverse,
              }}
            >
              <Heart size={17} />
              Host a Bite
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
