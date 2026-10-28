
import Link from "next/link";
import {
  ArrowRight,
  Users,
  CalendarPlus,
  MapPin,
  Utensils,
} from "lucide-react";
import { COLORS } from "@/lib/colors";

const experiences = [
  {
    title: "Join a Bite",
    eyebrow: "FIND NEW PEOPLE",
    description:
      "Discover upcoming picnics and casual gatherings. Meet your host, connect with people, and share a meal together.",
    href: "/join-a-bite",
    icon: Users,
    accent: "#F7E8DF",
    action: "Find a gathering",
  },
  {
    title: "Host a Bite",
    eyebrow: "BRING PEOPLE TOGETHER",
    description:
      "Have a gathering in mind? Pick a public picnic-friendly spot, set the details, and invite others to join.",
    href: "/host-a-bite",
    icon: CalendarPlus,
    accent: "#F0E9DD",
    action: "Create a gathering",
  },
];

export default function FeaturedPlaces() {
  return (
    <section
      id="bites"
      className="py-16 sm:py-20 lg:py-24"
      style={{ backgroundColor: COLORS.background }}
    >
      <div className="mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* Section heading */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="flex items-center justify-center gap-2">
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: COLORS.secondary }}
            />

            <p
              className="text-xs font-semibold uppercase tracking-[0.2em]"
              style={{ color: COLORS.secondary }}
            >
              YOUR NEXT GREAT MEMORY
            </p>
          </div>

          <h2
            className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl"
            style={{ color: COLORS.text }}
          >
            Good food is better
            <br className="hidden sm:block" /> when shared.
          </h2>

          <p
            className="mx-auto mt-4 max-w-xl text-sm leading-7 sm:text-base"
            style={{ color: COLORS.textSecondary }}
          >
            Bring your own food, meet new people, and make
            every gathering a little more memorable. Join a
            Bite or create one of your own.
          </p>
        </div>

        {/* Two core experiences */}
        <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-5 lg:mt-14 lg:grid-cols-2 lg:gap-7">
          {experiences.map((experience) => {
            const Icon = experience.icon;

            return (
              <article
                key={experience.title}
                className="group relative flex flex-col overflow-hidden rounded-3xl border p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-8 lg:p-9"
                style={{
                  backgroundColor: COLORS.surface,
                  borderColor: COLORS.borderLight,
                  boxShadow: `0 4px 20px ${COLORS.shadow}`,
                }}
              >
                {/* Decorative background */}
                <div
                  aria-hidden="true"
                  className="absolute -right-12 -top-12 h-40 w-40 rounded-full opacity-60 blur-3xl transition-opacity group-hover:opacity-90"
                  style={{ backgroundColor: experience.accent }}
                />

                <div className="relative flex flex-1 flex-col">
                  <div className="flex items-start justify-between gap-4">
                    <span
                      className="flex h-14 w-14 items-center justify-center rounded-2xl"
                      style={{ backgroundColor: experience.accent }}
                    >
                      <Icon
                        size={26}
                        strokeWidth={1.7}
                        color={COLORS.primary}
                      />
                    </span>

                    <span
                      className="rounded-full px-3 py-1.5 text-xs font-semibold"
                      style={{
                        backgroundColor: COLORS.primaryLight,
                        color: COLORS.primary,
                      }}
                    >
                      {experience.eyebrow}
                    </span>
                  </div>

                  <h3
                    className="mt-7 text-2xl font-semibold tracking-tight sm:text-3xl"
                    style={{ color: COLORS.text }}
                  >
                    {experience.title}
                  </h3>

                  <p
                    className="mt-3 max-w-md text-sm leading-7 sm:text-base"
                    style={{ color: COLORS.textSecondary }}
                  >
                    {experience.description}
                  </p>

                  {/* Helpful context */}
                  <div
                    className="mt-6 flex flex-wrap gap-3 text-xs font-medium sm:text-sm"
                    style={{ color: COLORS.textSecondary }}
                  >
                    {experience.title === "Join a Bite" ? (
                      <>
                        <span className="inline-flex items-center gap-1.5">
                          <Users size={15} />
                          Meet people
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin size={15} />
                          Discover gatherings
                        </span>
                      </>
                    ) : (
                      <>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin size={15} />
                          Choose a public spot
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Utensils size={15} />
                          Share your food
                        </span>
                      </>
                    )}
                  </div>

                  <div className="mt-8">
                    <Link
                      href={experience.href}
                      className="group/button inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:opacity-90 sm:w-fit"
                      style={{
                        backgroundColor: COLORS.primary,
                        boxShadow: `0 4px 12px ${COLORS.shadow}`,
                      }}
                    >
                      {experience.action}
                      <ArrowRight
                        size={17}
                        className="transition-transform group-hover/button:translate-x-1"
                      />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Closing message */}
        <div className="mt-10 text-center">
          <p
            className="text-sm leading-6 sm:text-base"
            style={{ color: COLORS.textMuted }}
          >
            Your food. Your people. Your kind of gathering.
          </p>
        </div>
      </div>
    </section>
  );
}
