
import Link from "next/link";
import {
  ArrowRight,
  Utensils,
  MapPinned,
  Users,
  HeartHandshake,
  Sparkles,
  CalendarPlus,
  CheckCircle2,
} from "lucide-react";
import { COLORS } from "@/lib/colors";

const benefits = [
  {
    number: "01",
    title: "Discover your kind of place",
    description:
      "Explore garden cafés, peaceful picnic spots, and unique venues. Find places that welcome your own food and suit your plans.",
    icon: MapPinned,
    background: COLORS.primaryLight,
  },
  {
    number: "02",
    title: "Bring the food you love",
    description:
      "Homemade meals, favourite snacks, or a special treat. Choose a venue with a BYO policy that fits the way you want to eat.",
    icon: Utensils,
    background: COLORS.accent,
  },
  {
    number: "03",
    title: "Join a Bite",
    description:
      "Discover gatherings, meet new people, and share good food. Turn an ordinary outing into a chance to connect.",
    icon: Users,
    background: "#F4E2D9",
  },
  {
    number: "04",
    title: "Host your own gathering",
    description:
      "Bring your people together for a picnic, a casual meetup, or a memorable occasion. Create an experience that feels like you.",
    icon: HeartHandshake,
    background: "#EEE9DF",
  },
];

const experiences = [
  {
    number: "01",
    title: "Explore Places",
    description: "Find a venue for your next outing.",
    href: "/explore",
    icon: MapPinned,
  },
  {
    number: "02",
    title: "Join a Bite",
    description: "Discover gatherings and meet people.",
    href: "/bites",
    icon: Users,
  },
  {
    number: "03",
    title: "Host a Bite",
    description: "Create a gathering of your own.",
    href: "/host-a-bite",
    icon: CalendarPlus,
  },
];

export default function WhyBYOBite() {
  return (
    <section
      className="w-full overflow-hidden py-16 sm:py-20 lg:py-28"
      style={{ backgroundColor: COLORS.background }}
    >
      <div className="mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* Section heading */}
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-12">
          <div>
            <div className="mb-5 flex items-center gap-2">
              <span
                className="h-px w-8"
                style={{ backgroundColor: COLORS.secondary }}
              />
              <span
                className="text-xs font-semibold uppercase tracking-[0.2em]"
                style={{ color: COLORS.secondary }}
              >
                THE BYOBITE DIFFERENCE
              </span>
            </div>

            <h2
              className="max-w-2xl text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl xl:text-6xl"
              style={{ color: COLORS.text }}
            >
              Your food.
              <br />
              Your people.
              <br />
              <span style={{ color: COLORS.primary }}>
                Your kind of experience.
              </span>
            </h2>
          </div>

          <div className="max-w-xl lg:justify-self-end lg:pb-2">
            <p
              className="text-base leading-8 sm:text-lg"
              style={{ color: COLORS.textSecondary }}
            >
              BYOBite is about more than finding a place to eat.
              Discover welcoming venues, join food-loving communities,
              or host your own gathering. Bring your favourite food
              and make every outing your own.
            </p>

            <div className="mt-5 flex items-center gap-2">
              <Sparkles
                size={18}
                color={COLORS.secondary}
                strokeWidth={1.8}
              />
              <span
                className="text-sm font-medium"
                style={{ color: COLORS.primary }}
              >
                More freedom. More connection. More memories.
              </span>
            </div>
          </div>
        </div>

        {/* Benefits grid */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5 xl:gap-6">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <article
                key={benefit.number}
                className="group flex min-h-[280px] flex-col rounded-3xl border p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:min-h-[300px] sm:p-7 xl:p-8"
                style={{
                  backgroundColor: COLORS.surface,
                  borderColor: COLORS.borderLight,
                  boxShadow: `0 4px 20px ${COLORS.shadow}`,
                }}
              >
                <div className="flex items-center justify-between">
                  <span
                    className="text-xs font-semibold tracking-[0.16em]"
                    style={{ color: COLORS.textMuted }}
                  >
                    {benefit.number}
                  </span>

                  <div
                    className="flex h-14 w-14 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:rotate-[-5deg] group-hover:scale-105"
                    style={{ backgroundColor: benefit.background }}
                  >
                    <Icon
                      size={25}
                      strokeWidth={1.7}
                      color={COLORS.primary}
                    />
                  </div>
                </div>

                <h3
                  className="mt-7 text-xl font-semibold tracking-tight sm:text-2xl"
                  style={{ color: COLORS.text }}
                >
                  {benefit.title}
                </h3>

                <p
                  className="mt-3 flex-1 text-sm leading-7"
                  style={{ color: COLORS.textSecondary }}
                >
                  {benefit.description}
                </p>

                <div
                  className="mt-6 h-1 w-10 rounded-full transition-all duration-300 group-hover:w-16"
                  style={{ backgroundColor: COLORS.secondary }}
                />
              </article>
            );
          })}
        </div>

        {/* Three ways to experience BYOBite */}
        <div className="mt-16 sm:mt-20">
          <div className="mb-7 max-w-2xl">
            <p
              className="text-xs font-semibold uppercase tracking-[0.18em]"
              style={{ color: COLORS.secondary }}
            >
              FIND YOUR WAY IN
            </p>

            <h3
              className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl"
              style={{ color: COLORS.text }}
            >
              How would you like to Bite?
            </h3>

            <p
              className="mt-3 text-sm leading-7 sm:text-base"
              style={{ color: COLORS.textSecondary }}
            >
              Whether you are looking for a place, a gathering, or
              an opportunity to bring people together, start here.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {experiences.map((experience) => {
              const Icon = experience.icon;

              return (
                <Link
                  key={experience.number}
                  href={experience.href}
                  className="group flex items-center gap-4 rounded-2xl border p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:p-6"
                  style={{
                    backgroundColor: COLORS.surface,
                    borderColor: COLORS.border,
                    boxShadow: `0 4px 16px ${COLORS.shadow}`,
                  }}
                >
                  <div
                    className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl transition-colors duration-300"
                    style={{ backgroundColor: COLORS.primaryLight }}
                  >
                    <Icon
                      size={25}
                      strokeWidth={1.7}
                      color={COLORS.primary}
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <span
                      className="text-[10px] font-semibold tracking-[0.16em]"
                      style={{ color: COLORS.textMuted }}
                    >
                      {experience.number}
                    </span>

                    <h4
                      className="mt-1 text-lg font-semibold"
                      style={{ color: COLORS.text }}
                    >
                      {experience.title}
                    </h4>

                    <p
                      className="mt-1 text-sm leading-6"
                      style={{ color: COLORS.textSecondary }}
                    >
                      {experience.description}
                    </p>
                  </div>

                  <ArrowRight
                    size={19}
                    className="shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                    color={COLORS.secondary}
                  />
                </Link>
              );
            })}
          </div>
        </div>

        {/* Closing message */}
        <div
          className="relative mt-10 overflow-hidden rounded-3xl p-7 sm:mt-12 sm:p-10 lg:flex lg:items-center lg:justify-between lg:gap-8 lg:px-12 lg:py-10"
          style={{ backgroundColor: COLORS.primary }}
        >
          {/* Decorative circles */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full border"
            style={{ borderColor: "rgba(255,255,255,0.10)" }}
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-2 -top-10 h-44 w-44 rounded-full border"
            style={{ borderColor: "rgba(255,255,255,0.10)" }}
          />

          <div className="relative z-10 max-w-2xl">
            <p
              className="text-xs font-semibold uppercase tracking-[0.18em]"
              style={{ color: COLORS.accent }}
            >
              YOUR NEXT ADVENTURE STARTS HERE
            </p>

            <h3 className="mt-3 text-2xl font-semibold leading-tight tracking-tight text-white sm:text-3xl lg:text-4xl">
              The best memories aren't always on the menu.
            </h3>

            <p
              className="mt-3 max-w-xl text-sm leading-7 sm:text-base"
              style={{ color: "rgba(255,255,255,0.78)" }}
            >
              Find your place, join a gathering, or create one.
              Good food brings people together.
            </p>
          </div>

          <div className="relative z-10 mt-7 flex w-full shrink-0 flex-col gap-3 sm:w-fit sm:flex-row lg:mt-0">
            <Link
              href="/explore"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-4 text-sm font-semibold transition-transform duration-200 hover:-translate-y-0.5 sm:w-fit"
              style={{
                backgroundColor: COLORS.surface,
                color: COLORS.primary,
              }}
            >
              Explore places
              <ArrowRight size={17} />
            </Link>

            <Link
              href="/host-a-bite"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border px-6 py-4 text-sm font-semibold transition-colors duration-200 hover:bg-white/10 sm:w-fit"
              style={{
                borderColor: "rgba(255,255,255,0.35)",
                color: COLORS.textInverse,
              }}
            >
              Host a Bite
              <CalendarPlus size={17} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
