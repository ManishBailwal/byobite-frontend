
import Link from "next/link";
import {
  ArrowRight,
  Users,
  CalendarPlus,
  CheckCircle2,
  MapPin,
  Utensils,
  UserPlus,
  Sparkles,
} from "lucide-react";

import { COLORS } from "@/lib/colors";

const experiences = [
  {
    number: "01",
    eyebrow: "DISCOVER YOUR NEXT GATHERING",
    title: "Join a Bite",
    description:
      "Find a gathering that matches your interests, bring your favourite food, and enjoy good company with new people.",
    steps: [
      {
        icon: MapPin,
        title: "Discover a Bite",
        description:
          "Explore upcoming gatherings and find one that interests you.",
      },
      {
        icon: UserPlus,
        title: "Share your details",
        description:
          "Tell the host a little about yourself and who is attending.",
      },
      {
        icon: Utensils,
        title: "Show up and connect",
        description:
          "Bring your food, meet the group, and enjoy the experience.",
      },
    ],
    icon: Users,
    accent: "#F4E2D9",
    href: "/join-a-bite",
    action: "Explore Bites",
  },
  {
    number: "02",
    eyebrow: "CREATE YOUR OWN EXPERIENCE",
    title: "Host a Bite",
    description:
      "Have an idea for a picnic or casual get-together? Create a gathering and invite people to share the moment.",
    steps: [
      {
        icon: Sparkles,
        title: "Create your gathering",
        description:
          "Choose a theme and describe the experience you have in mind.",
      },
      {
        icon: MapPin,
        title: "Pick a suitable place",
        description:
          "Choose a public location that works for your gathering.",
      },
      {
        icon: Users,
        title: "Bring people together",
        description:
          "Share your Bite details and coordinate with attendees.",
      },
    ],
    icon: CalendarPlus,
    accent: COLORS.accent,
    href: "/host-a-bite",
    action: "Host a Bite",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="w-full overflow-hidden py-16 sm:py-20 lg:py-24"
      style={{ backgroundColor: COLORS.surface }}
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section heading */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-4 flex items-center justify-center gap-2">
            <span
              className="h-px w-8"
              style={{ backgroundColor: COLORS.secondary }}
            />

            <p
              className="text-xs font-semibold uppercase tracking-[0.2em]"
              style={{ color: COLORS.secondary }}
            >
              HOW BYOBITE WORKS
            </p>

            <span
              className="h-px w-8"
              style={{ backgroundColor: COLORS.secondary }}
            />
          </div>

          <h2
            className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl"
            style={{ color: COLORS.text }}
          >
            Two ways to connect.
            <span
              className="block"
              style={{ color: COLORS.primary }}
            >
              Endless memories.
            </span>
          </h2>

          <p
            className="mx-auto mt-5 max-w-2xl text-sm leading-7 sm:text-base"
            style={{ color: COLORS.textSecondary }}
          >
            Whether you want to join a gathering or create one,
            BYOBite makes it easier to bring people together over food.
          </p>
        </div>

        {/* Join and host journeys */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:mt-14 md:grid-cols-2 lg:gap-8">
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
                {/* Card header */}
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p
                      className="text-xs font-semibold tracking-[0.16em]"
                      style={{ color: COLORS.secondary }}
                    >
                      {experience.eyebrow}
                    </p>

                    <h3
                      className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl"
                      style={{ color: COLORS.text }}
                    >
                      {experience.title}
                    </h3>
                  </div>

                  <div
                    className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-105"
                    style={{ backgroundColor: experience.accent }}
                  >
                    <Icon
                      size={26}
                      strokeWidth={1.8}
                      color={COLORS.primary}
                    />
                  </div>
                </div>

                <p
                  className="mt-4 text-sm leading-7 sm:text-base"
                  style={{ color: COLORS.textSecondary }}
                >
                  {experience.description}
                </p>

                {/* Three-step journey */}
                <div className="mt-8 space-y-6">
                  {experience.steps.map((step, index) => {
                    const StepIcon = step.icon;

                    return (
                      <div
                        key={step.title}
                        className="relative flex gap-4"
                      >
                        {/* Number and connector */}
                        <div className="flex shrink-0 flex-col items-center">
                          <div
                            className="flex h-10 w-10 items-center justify-center rounded-xl"
                            style={{
                              backgroundColor: COLORS.primaryLight,
                              color: COLORS.primary,
                            }}
                          >
                            <StepIcon size={19} />
                          </div>

                          {index < experience.steps.length - 1 && (
                            <div
                              className="mt-2 w-px flex-1"
                              style={{
                                minHeight: "18px",
                                backgroundColor: COLORS.border,
                              }}
                            />
                          )}
                        </div>

                        <div className="pb-1">
                          <p
                            className="text-sm font-semibold sm:text-base"
                            style={{ color: COLORS.text }}
                          >
                            {step.title}
                          </p>

                          <p
                            className="mt-1 text-sm leading-6"
                            style={{ color: COLORS.textSecondary }}
                          >
                            {step.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Card action */}
                <div
                  className="mt-8 border-t pt-5"
                  style={{ borderColor: COLORS.borderLight }}
                >
                  <Link
                    href={experience.href}
                    className="group/link inline-flex w-full items-center justify-between gap-3 rounded-xl px-5 py-4 text-sm font-semibold transition-all hover:opacity-85"
                    style={{
                      backgroundColor: COLORS.primary,
                      color: COLORS.textInverse,
                    }}
                  >
                    {experience.action}

                    <ArrowRight
                      size={18}
                      className="transition-transform group-hover/link:translate-x-1"
                    />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        {/* Simple reassurance, without another CTA */}
        <div
          className="mx-auto mt-8 flex max-w-2xl items-center justify-center gap-3 rounded-2xl border px-5 py-4 sm:mt-10"
          style={{
            backgroundColor: COLORS.background,
            borderColor: COLORS.borderLight,
          }}
        >
          <CheckCircle2
            size={21}
            className="shrink-0"
            color={COLORS.success}
          />

          <p
            className="text-center text-sm leading-6"
            style={{ color: COLORS.textSecondary }}
          >
            One shared interest, a little food, and the chance to
            meet someone new.
          </p>
        </div>
      </div>
    </section>
  );
}
