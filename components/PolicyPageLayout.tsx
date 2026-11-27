
import type { ReactNode } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  FileText,
  ShieldCheck,
  ShieldAlert,
} from "lucide-react";

import { COLORS } from "@/lib/colors";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

type PolicySection = {
  title: string;
  content: ReactNode;
};

type PolicyPageLayoutProps = {
  type: "privacy" | "terms" | "safety";
  title: ReactNode;
  description: string;
  sections: PolicySection[];
};

export default function PolicyPageLayout({
  type,
  title,
  description,
  sections,
}: PolicyPageLayoutProps) {
  const isPrivacy = type === "privacy";
  const isSafety = type === "safety";

  const Icon = isPrivacy
    ? ShieldCheck
    : isSafety
      ? ShieldAlert
      : FileText;

  const badgeText = isPrivacy
    ? "YOUR PRIVACY MATTERS"
    : isSafety
      ? "YOUR SAFETY MATTERS"
      : "THE GROUND RULES";

  const infoCards = isPrivacy
    ? [
        {
          label: "Clear information",
          text: "Understand how BYOBite handles your information.",
        },
        {
          label: "People come first",
          text: "Your privacy and trust matter to us.",
        },
        {
          label: "Questions are welcome",
          text: "Contact us if anything is unclear.",
        },
      ]
    : isSafety
      ? [
          {
            label: "Safety first",
            text: "We have zero tolerance for child exploitation.",
          },
          {
            label: "Report concerns",
            text: "Help us identify and address safety issues.",
          },
          {
            label: "Accountability",
            text: "We take appropriate action against violations.",
          },
        ]
      : [
          {
            label: "Clear expectations",
            text: "Understand the rules for using BYOBite.",
          },
          {
            label: "People come first",
            text: "Respect, honesty and accountability.",
          },
          {
            label: "Questions are welcome",
            text: "Contact us if anything is unclear.",
          },
        ];

  return (
    <main
      className="min-h-screen overflow-hidden"
      style={{
        backgroundColor: COLORS.background,
        color: COLORS.text,
      }}
    >
      <Header />

      {/* Hero Section */}
      <section className="relative">
        <div
          className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full opacity-40 blur-3xl"
          style={{ backgroundColor: COLORS.accent }}
        />

        <div
          className="pointer-events-none absolute -left-28 top-44 size-72 rounded-full opacity-25 blur-3xl"
          style={{ backgroundColor: COLORS.primaryLight }}
        />

        <div className="relative mx-auto w-full max-w-[1200px] px-5 pb-12 pt-12 sm:px-8 sm:pt-16 lg:px-12 lg:pt-20">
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
            <Icon size={15} color={COLORS.secondary} />
            {badgeText}
          </div>

          <h1
            className="max-w-4xl text-5xl font-semibold leading-[1.06] tracking-[-0.055em] sm:text-6xl lg:text-7xl"
            style={{ color: COLORS.primary }}
          >
            {title}
          </h1>

          <p
            className="mt-7 max-w-2xl text-base leading-8 sm:text-lg"
            style={{ color: COLORS.textSecondary }}
          >
            {description}
          </p>

          <div
            className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t pt-5 text-sm"
            style={{
              borderColor: COLORS.border,
              color: COLORS.textSecondary,
            }}
          >
            <span>BYOBite</span>
            <span aria-hidden="true">•</span>
            <span>Last updated: 27 November 2026</span>
          </div>
        </div>
      </section>

      {/* Information Cards */}
      <section
        className="border-y"
        style={{
          backgroundColor: COLORS.surface,
          borderColor: COLORS.borderLight,
        }}
      >
        <div className="mx-auto grid w-full max-w-[1200px] gap-3 px-5 py-6 sm:grid-cols-2 sm:px-8 lg:grid-cols-3 lg:px-12">
          {infoCards.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border p-4 sm:p-5"
              style={{
                backgroundColor: COLORS.background,
                borderColor: COLORS.borderLight,
              }}
            >
              <h2
                className="text-sm font-semibold"
                style={{ color: COLORS.primary }}
              >
                {item.label}
              </h2>

              <p
                className="mt-2 text-sm leading-6"
                style={{ color: COLORS.textSecondary }}
              >
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Policy Content */}
      <section className="mx-auto w-full max-w-[1200px] px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-16">
          {/* Sidebar */}
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <p
              className="text-xs font-bold tracking-[0.18em]"
              style={{ color: COLORS.secondary }}
            >
              ON THIS PAGE
            </p>

            <nav className="mt-5 space-y-2">
              {sections.map((section, index) => (
                <a
                  key={section.title}
                  href={`#section-${index + 1}`}
                  className="block rounded-xl px-3 py-2.5 text-sm transition hover:bg-white"
                  style={{ color: COLORS.textSecondary }}
                >
                  {String(index + 1).padStart(2, "0")}{" "}
                  <span className="ml-2">{section.title}</span>
                </a>
              ))}
            </nav>

            <div
              className="mt-8 rounded-2xl border p-5"
              style={{
                backgroundColor: COLORS.surface,
                borderColor: COLORS.border,
              }}
            >
              <p
                className="text-sm font-semibold"
                style={{ color: COLORS.primary }}
              >
                {isSafety
                  ? "Report a concern"
                  : "Need clarification?"}
              </p>

              <p
                className="mt-2 text-sm leading-6"
                style={{ color: COLORS.textSecondary }}
              >
                {isSafety
                  ? "Contact our team if you have a child safety concern."
                  : "We are happy to help with questions about this policy."}
              </p>

              <a
                href="mailto:hello@bringyourownbite.com"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold"
                style={{ color: COLORS.primary }}
              >
                Contact BYOBite <ArrowRight size={15} />
              </a>
            </div>
          </aside>

          {/* Main Sections */}
          <div className="min-w-0 space-y-5">
            {sections.map((section, index) => (
              <section
                key={section.title}
                id={`section-${index + 1}`}
                className="scroll-mt-28 rounded-2xl border bg-white p-5 sm:rounded-3xl sm:p-8"
                style={{ borderColor: COLORS.borderLight }}
              >
                <div className="flex items-start gap-4">
                  <span
                    className="flex size-10 shrink-0 items-center justify-center rounded-xl text-sm font-semibold"
                    style={{
                      backgroundColor: COLORS.primaryLight,
                      color: COLORS.primary,
                    }}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="min-w-0 flex-1">
                    <h2
                      className="text-xl font-semibold tracking-tight sm:text-2xl"
                      style={{ color: COLORS.primary }}
                    >
                      {section.title}
                    </h2>

                    <div
                      className="policy-content mt-4 space-y-4 text-sm leading-7 sm:text-base"
                      style={{ color: COLORS.textSecondary }}
                    >
                      {section.content}
                    </div>
                  </div>
                </div>
              </section>
            ))}

            {/* Bottom CTA */}
            <div
              className="rounded-2xl p-6 sm:p-8"
              style={{
                backgroundColor: COLORS.primary,
                color: COLORS.textInverse,
              }}
            >
              <h2 className="text-xl font-semibold">
                {isSafety
                  ? "A safer community starts with everyone."
                  : "Good things start with a conversation."}
              </h2>

              <p className="mt-2 text-sm leading-7 opacity-85">
                {isSafety
                  ? "Help us make BYOBite a safe, respectful and welcoming community."
                  : "If you have questions about BYOBite or this policy, get in touch with our team."}
              </p>

              <Link
                href="/contact"
                className="mt-5 inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition hover:-translate-y-0.5"
                style={{
                  backgroundColor: COLORS.background,
                  color: COLORS.primary,
                }}
              >
                Contact us <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
