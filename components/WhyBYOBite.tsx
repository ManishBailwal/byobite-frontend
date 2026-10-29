
import {
  Utensils,
  Users,
  HeartHandshake,
  MapPin,
  Sparkles,
} from "lucide-react";

import { COLORS } from "@/lib/colors";

const benefits = [
  {
    number: "01",
    title: "Good Food, Shared Your Way",
    description:
      "Bring homemade meals, your favourite snacks, or something special. Enjoy food together without making the experience complicated.",
    icon: Utensils,
    background: COLORS.accent,
  },
  {
    number: "02",
    title: "Meet Beyond Your Usual Circle",
    description:
      "Step outside your everyday routine, meet new people, and discover shared interests through relaxed community gatherings.",
    icon: Users,
    background: COLORS.primaryLight,
  },
  {
    number: "03",
    title: "Real Connections, Naturally",
    description:
      "Make space for conversations, laughter, and memorable moments. Sometimes, all it takes is a shared meal to start a connection.",
    icon: HeartHandshake,
    background: "#F4E2D9",
  },
  {
    number: "04",
    title: "Your Gathering, Your Way",
    description:
      "Join a community Bite or create your own gathering. Choose the experience that suits you and make it your own.",
    icon: MapPin,
    background: "#EEE9DF",
  },
];

export default function WhyBYOBite() {
  return (
    <section
      id="why-byobite"
      className="w-full overflow-hidden py-16 sm:py-20 lg:py-24"
      style={{ backgroundColor: COLORS.background }}
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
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
              className="max-w-2xl text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl"
              style={{ color: COLORS.text }}
            >
              More than a meal.
              <br />
              <span style={{ color: COLORS.primary }}>
                A reason to connect.
              </span>
            </h2>
          </div>

          <div className="max-w-xl lg:justify-self-end lg:pb-2">
            <p
              className="text-base leading-8"
              style={{ color: COLORS.textSecondary }}
            >
              BYOBite is about bringing people together through
              food and shared experiences. Discover new gatherings,
              share what you love, and make room for connections
              that happen naturally.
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
                Bring a bite. Leave with a memory.
              </span>
            </div>
          </div>
        </div>

        {/* Four core benefits */}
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
      </div>
    </section>
  );
}
