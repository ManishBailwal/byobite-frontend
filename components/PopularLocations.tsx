
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Users,
  CalendarPlus,
  Sparkles,
  MapPin,
} from "lucide-react";
import { COLORS } from "@/lib/colors";

const actions = [
  {
    number: "01",
    title: "Join a Bite",
    eyebrow: "MEET YOUR PEOPLE",
    description:
      "Discover upcoming picnics and casual gatherings. Meet the host, bring your favourite food, and enjoy good company.",
    href: "/bites",
    action: "Find a gathering",
    icon: Users,
    accent: "#F4E2D9",
    details: ["Discover gatherings", "Meet new people"],
  },
  {
    number: "02",
    title: "Host a Bite",
    eyebrow: "BRING PEOPLE TOGETHER",
    description:
      "Have an idea for a get-together? Choose a suitable public picnic-friendly spot, set the details, and invite others.",
    href: "/host-a-bite",
    action: "Create a gathering",
    icon: CalendarPlus,
    accent: "#EEE9DF",
    details: ["Choose a public spot", "Manage attendees"],
  },
];

export default function PopularLocations() {
  return (
    <section
      id="community"
      className="w-full overflow-hidden py-16 sm:py-20 lg:py-24"
      style={{ backgroundColor: COLORS.background }}
    >
      <div className="mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* Section heading */}
        <div className="mx-auto max-w-3xl text-center">
          <div
            className="mb-4 inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.16em]"
            style={{
              borderColor: COLORS.border,
              backgroundColor: COLORS.surface,
              color: COLORS.primary,
            }}
          >
            <Sparkles size={14} />
            Good food brings us together
          </div>

          <h2
            className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl"
            style={{ color: COLORS.text }}
          >
            Less scrolling.
            <span
              className="block"
              style={{ color: COLORS.primary }}
            >
              More shared moments.
            </span>
          </h2>

          <p
            className="mx-auto mt-4 max-w-2xl text-sm leading-7 sm:text-base"
            style={{ color: COLORS.textSecondary }}
          >
            BYOBite is about people, food, and experiences worth
            sharing. Join a gathering or bring people together by
            hosting a Bite of your own.
          </p>
        </div>

        {/* Two core actions */}
        <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-5 sm:mt-14 md:grid-cols-2 lg:gap-7">
          {actions.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.number}
                className="group relative flex flex-col overflow-hidden rounded-3xl border p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-8 lg:p-9"
                style={{
                  backgroundColor: COLORS.surface,
                  borderColor: COLORS.borderLight,
                  boxShadow: `0 5px 24px ${COLORS.shadow}`,
                }}
              >
                {/* Decorative background */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full opacity-70 blur-3xl transition-opacity group-hover:opacity-100"
                  style={{ backgroundColor: item.accent }}
                />

                <div className="relative flex flex-1 flex-col">
                  <div className="flex items-center justify-between">
                    <span
                      className="text-sm font-semibold tracking-widest"
                      style={{ color: COLORS.textMuted }}
                    >
                      {item.number}
                    </span>

                    <span
                      className="flex h-14 w-14 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-105"
                      style={{ backgroundColor: item.accent }}
                    >
                      <Icon
                        size={25}
                        strokeWidth={1.8}
                        color={COLORS.primary}
                      />
                    </span>
                  </div>

                  <p
                    className="mt-7 text-[11px] font-semibold tracking-[0.18em]"
                    style={{ color: COLORS.secondary }}
                  >
                    {item.eyebrow}
                  </p>

                  <h3
                    className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl"
                    style={{ color: COLORS.text }}
                  >
                    {item.title}
                  </h3>

                  <p
                    className="mt-4 max-w-md text-sm leading-7 sm:text-base"
                    style={{ color: COLORS.textSecondary }}
                  >
                    {item.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.details.map((detail) => (
                      <span
                        key={detail}
                        className="inline-flex items-center gap-1.5 rounded-full border px-3 py-2 text-xs font-medium"
                        style={{
                          borderColor: COLORS.borderLight,
                          color: COLORS.textSecondary,
                        }}
                      >
                        <MapPin
                          size={13}
                          color={COLORS.secondary}
                        />
                        {detail}
                      </span>
                    ))}
                  </div>

                  <div
                    className="mt-8 border-t pt-5"
                    style={{ borderColor: COLORS.borderLight }}
                  >
                    <Link
                      href={item.href}
                      className="inline-flex w-full items-center justify-between gap-3 rounded-xl px-4 py-3.5 text-sm font-semibold transition-all hover:opacity-85"
                      style={{
                        backgroundColor: COLORS.primaryLight,
                        color: COLORS.primary,
                      }}
                    >
                      {item.action}
                      <ArrowRight size={17} />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom call to action */}
        <div
          className="mx-auto mt-8 flex max-w-5xl flex-col gap-5 rounded-2xl border p-5 sm:flex-row sm:items-center sm:justify-between sm:p-7"
          style={{
            borderColor: COLORS.border,
            backgroundColor: COLORS.surface,
          }}
        >
          <div>
            <p
              className="font-semibold sm:text-lg"
              style={{ color: COLORS.text }}
            >
              Every great gathering starts with an idea.
            </p>

            <p
              className="mt-1 text-sm leading-6"
              style={{ color: COLORS.textSecondary }}
            >
              Find your people or take the first step and host
              a Bite of your own.
            </p>
          </div>

          <Link
            href="/host-a-bite"
            className="inline-flex w-fit shrink-0 items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:opacity-90"
            style={{
              backgroundColor: COLORS.primary,
              boxShadow: `0 4px 12px ${COLORS.shadow}`,
            }}
          >
            Host a Bite
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}
