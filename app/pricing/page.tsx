
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  HandCoins,
  Users,
} from "lucide-react";

import { COLORS } from "@/lib/colors";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const pricingItems = [
  {
    icon: Users,
    eyebrow: "JOIN A BITE",
    title: "Make room for new connections",
    price: "₹99",
    priceSuffix: "per person",
    description:
      "Join a Bite, meet new people, and share an experience around food. Your participation fee is ₹99 per person.",
    points: [
      "Discover gatherings and meet new people",
      "Know the participation fee before booking",
      "Review gathering details before confirming",
      "Check cancellation and refund terms before booking",
    ],
    featured: false,
    buttonText: "Find a Bite",
    href: "/join-a-bite",
  },
  {
    icon: HandCoins,
    eyebrow: "HOST A BITE",
    title: "Bring people together",
    price: "₹499",
    priceSuffix: "per listing",
    description:
      "Create and publish your own Bite for people who want to connect, share food, and make new memories.",
    points: [
      "Create your own gathering",
      "Share your Bite with potential participants",
      "Set out your gathering details clearly",
      "Reach people looking for meaningful connections",
    ],
    featured: true,
    buttonText: "Host a Bite",
    href: "/host-a-bite",
  },
];

export default function PricingPage() {
  return (
    <main
      className="min-h-screen overflow-hidden"
      style={{
        backgroundColor: COLORS.background,
        color: COLORS.text,
      }}
    >
      <Header />

      {/* Hero */}
      <section className="relative">
        <div
          className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full opacity-40 blur-3xl"
          style={{ backgroundColor: COLORS.accent }}
        />

        <div
          className="pointer-events-none absolute -left-28 top-44 size-72 rounded-full opacity-25 blur-3xl"
          style={{ backgroundColor: COLORS.primaryLight }}
        />

        <div className="relative mx-auto w-full max-w-[1400px] px-5 pb-14 pt-12 sm:px-8 sm:pt-16 lg:px-12 lg:pb-20 lg:pt-20">
          <Link
            href="/"
            className="mb-9 inline-flex items-center gap-2 text-sm font-medium transition hover:gap-3"
            style={{ color: COLORS.textSecondary }}
          >
            <ArrowLeft size={16} />
            Back to home
          </Link>

          <div
            className="mb-6 inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold tracking-wide"
            style={{
              color: COLORS.primary,
              backgroundColor: COLORS.surface,
              borderColor: COLORS.border,
            }}
          >
            <HandCoins size={15} color={COLORS.secondary} />
            SIMPLE, TRANSPARENT PRICING
          </div>

          <h1
            className="max-w-4xl text-5xl font-semibold leading-[1.06] tracking-[-0.055em] sm:text-6xl lg:text-7xl"
            style={{ color: COLORS.primary }}
          >
            Good food.
            <br />
            <span
              className="font-normal italic"
              style={{ color: COLORS.secondary }}
            >
              Better connections.
            </span>
          </h1>

          <p
            className="mt-7 max-w-2xl text-base leading-8 sm:text-lg"
            style={{ color: COLORS.textSecondary }}
          >
            Whether you are joining a gathering or bringing people together,
            our pricing is straightforward. Choose how you want to experience
            BYOBite.
          </p>
        </div>
      </section>

      {/* Pricing cards */}
      <section
        className="border-y"
        style={{
          backgroundColor: COLORS.surface,
          borderColor: COLORS.borderLight,
        }}
      >
        <div className="mx-auto grid w-full max-w-[1400px] gap-5 px-5 py-8 sm:px-8 md:grid-cols-2 lg:px-12 lg:py-12">
          {pricingItems.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.eyebrow}
                className="relative flex flex-col rounded-[1.75rem] border p-6 sm:p-8 lg:p-10"
                style={{
                  backgroundColor: COLORS.background,
                  borderColor: item.featured
                    ? COLORS.primary
                    : COLORS.borderLight,
                  boxShadow: item.featured
                    ? `0 18px 50px ${COLORS.shadow}`
                    : "none",
                }}
              >
                {item.featured && (
                  <span
                    className="absolute right-5 top-5 rounded-full px-3 py-1.5 text-[10px] font-bold tracking-wide sm:right-7 sm:top-7"
                    style={{
                      backgroundColor: COLORS.primaryLight,
                      color: COLORS.primary,
                    }}
                  >
                    FOR HOSTS
                  </span>
                )}

                <div
                  className="flex size-12 items-center justify-center rounded-2xl"
                  style={{
                    backgroundColor: COLORS.primaryLight,
                    color: COLORS.primary,
                  }}
                >
                  <Icon size={23} strokeWidth={1.7} />
                </div>

                <p
                  className="mt-7 text-xs font-bold tracking-[0.16em]"
                  style={{ color: COLORS.secondary }}
                >
                  {item.eyebrow}
                </p>

                <h2
                  className="mt-3 max-w-md text-2xl font-semibold tracking-tight sm:text-3xl"
                  style={{ color: COLORS.primary }}
                >
                  {item.title}
                </h2>

                <div className="mt-5 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                  <span
                    className="text-4xl font-semibold tracking-tight sm:text-5xl"
                    style={{ color: COLORS.primary }}
                  >
                    {item.price}
                  </span>

                  <span
                    className="text-sm"
                    style={{ color: COLORS.textSecondary }}
                  >
                    {item.priceSuffix}
                  </span>
                </div>

                <p
                  className="mt-4 text-sm leading-7"
                  style={{ color: COLORS.textSecondary }}
                >
                  {item.description}
                </p>

                <ul className="mt-7 space-y-4">
                  {item.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3"
                    >
                      <CheckCircle2
                        size={19}
                        className="mt-0.5 shrink-0"
                        color={COLORS.secondary}
                      />

                      <span
                        className="text-sm leading-6"
                        style={{ color: COLORS.textSecondary }}
                      >
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-8">
                  <Link
                    href={item.href}
                    className="group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition hover:-translate-y-0.5"
                    style={{
                      backgroundColor: COLORS.primary,
                      color: COLORS.textInverse,
                    }}
                  >
                    {item.buttonText}
                    <ArrowRight
                      size={17}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Pricing information */}
      <section className="mx-auto w-full max-w-[1100px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="max-w-3xl">
          <p
            className="text-xs font-bold tracking-[0.18em]"
            style={{ color: COLORS.secondary }}
          >
            GOOD TO KNOW
          </p>

          <h2
            className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl"
            style={{ color: COLORS.primary }}
          >
            Know what you are paying for.
          </h2>

          <div className="mt-8 space-y-6">
            <div>
              <h3
                className="font-semibold"
                style={{ color: COLORS.primary }}
              >
                What does ₹99 cover?
              </h3>

              <p
                className="mt-2 text-sm leading-7"
                style={{ color: COLORS.textSecondary }}
              >
                The ₹99 fee is the stated participation price for joining a
                Bite. Any additional gathering-specific costs, including
                food or venue charges, must be clearly disclosed before
                you confirm your booking.
              </p>
            </div>

            <div>
              <h3
                className="font-semibold"
                style={{ color: COLORS.primary }}
              >
                What does the ₹499 hosting fee cover?
              </h3>

              <p
                className="mt-2 text-sm leading-7"
                style={{ color: COLORS.textSecondary }}
              >
                The ₹499 fee is charged per hosting listing. Review the
                listing details and applicable charges before completing
                your payment.
              </p>
            </div>

            <div>
              <h3
                className="font-semibold"
                style={{ color: COLORS.primary }}
              >
                Who receives the payment?
              </h3>

              <p
                className="mt-2 text-sm leading-7"
                style={{ color: COLORS.textSecondary }}
              >
                Payment handling may depend on the transaction and the
                payment arrangement available for the gathering. The
                applicable payment details will be disclosed before
                checkout.
              </p>
            </div>

            <div>
              <h3
                className="font-semibold"
                style={{ color: COLORS.primary }}
              >
                What if plans change?
              </h3>

              <p
                className="mt-2 text-sm leading-7"
                style={{ color: COLORS.textSecondary }}
              >
                Please read our{" "}
                <Link
                  href="/cancellation-refund"
                  className="font-semibold underline underline-offset-4"
                  style={{ color: COLORS.primary }}
                >
                  Cancellation &amp; Refund Policy
                </Link>{" "}
                before making a payment.
              </p>
            </div>
          </div>
        </div>

        {/* Contact CTA */}
        <div
          className="mt-12 rounded-[1.75rem] p-7 sm:p-10"
          style={{
            backgroundColor: COLORS.primary,
            color: COLORS.textInverse,
          }}
        >
          <h2 className="text-2xl font-semibold sm:text-3xl">
            Have a question about pricing?
          </h2>

          <p className="mt-3 max-w-xl text-sm leading-7 opacity-85">
            Need help understanding a listing fee, participation charge,
            or payment? Get in touch with our team.
          </p>

          <Link
            href="/contact"
            className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition hover:-translate-y-0.5"
            style={{
              backgroundColor: COLORS.background,
              color: COLORS.primary,
            }}
          >
            Contact us
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
