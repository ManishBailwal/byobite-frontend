
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarPlus,
  Mail,
  Users,
  Utensils,
  

  

} from "lucide-react";

import { COLORS } from "@/lib/colors";

const experienceLinks = [
  {
    title: "Join a Bite",
    description: "Discover gatherings and meet people over good food.",
    href: "/bites",
    icon: Users,
  },
  {
    title: "Host a Bite",
    description: "Create a gathering and bring people together.",
    href: "/host-a-bite",
    icon: CalendarPlus,
  },
];



export default function Footer() {
  return (
    <footer
      className="w-full border-t"
      style={{
        backgroundColor: COLORS.surface,
        borderColor: COLORS.border,
      }}
    >
      <div className="mx-auto w-full max-w-[1600px] px-5 pb-6 pt-14 sm:px-8 sm:pt-16 lg:px-12 xl:px-16">
        {/* Core experience shortcuts */}
        <div className="mb-12 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {experienceLinks.map((experience) => {
            const Icon = experience.icon;

            return (
              <Link
                key={experience.title}
                href={experience.href}
                className="group flex items-center gap-4 rounded-2xl border p-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md sm:p-5"
                style={{
                  borderColor: COLORS.borderLight,
                  backgroundColor: COLORS.background,
                }}
              >
                <span
                  className="flex size-11 shrink-0 items-center justify-center rounded-xl"
                  style={{
                    backgroundColor: COLORS.primaryLight,
                    color: COLORS.primary,
                  }}
                >
                  <Icon size={21} strokeWidth={1.8} />
                </span>

                <span className="min-w-0 flex-1">
                  <span
                    className="block text-sm font-semibold"
                    style={{ color: COLORS.text }}
                  >
                    {experience.title}
                  </span>

                  <span
                    className="mt-1 block text-xs leading-5"
                    style={{ color: COLORS.textSecondary }}
                  >
                    {experience.description}
                  </span>
                </span>

                <ArrowUpRight
                  size={17}
                  className="shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  color={COLORS.secondary}
                />
              </Link>
            );
          })}
        </div>

        {/* Main footer columns */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr] lg:gap-12">
  {/* Brand */}
  <div className="max-w-sm">
    <Link href="/" className="inline-flex items-center gap-3">
      <span
        className="flex size-11 shrink-0 items-center justify-center rounded-2xl"
        style={{
          backgroundColor: COLORS.primary,
          color: COLORS.accent,
        }}
      >
        <Utensils size={22} />
      </span>

      <span className="flex flex-col leading-tight">
        <span
          className="text-xl font-bold tracking-tight"
          style={{ color: COLORS.text }}
        >
          BYOBite
        </span>

        <span
          className="text-[11px] font-medium tracking-wide"
          style={{ color: COLORS.primary }}
        >
          Bring People Together
        </span>
      </span>
    </Link>

    <p
      className="mt-5 text-sm leading-7"
      style={{ color: COLORS.textSecondary }}
    >
      Bring your favourite food, meet new people, and make
      meaningful connections through shared gatherings.
      Join a Bite or host one of your own.
    </p>

    <a
      href="mailto:byobite.official@gmail.com"
      className="mt-5 inline-flex items-center gap-2 text-sm font-medium transition-colors hover:underline"
      style={{ color: COLORS.primary }}
    >
      <Mail size={16} />
     byobite.official@gmail.com
      <ArrowUpRight size={14} />
    </a>

    {/* Social Media Links */}
    <div className="mt-6 flex items-center gap-3">
      {/* Instagram */}
      <a
        href="https://www.instagram.com/bringyourownbite/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram"
        title="Instagram"
        className="flex size-10 items-center justify-center rounded-full border transition-all duration-200 hover:-translate-y-1 hover:bg-[#E8EFE9]"
        style={{
          borderColor: COLORS.border,
          color: COLORS.primary,
        }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle
            cx="17.5"
            cy="6.5"
            r=".8"
            fill="currentColor"
            stroke="none"
          />
        </svg>
      </a>

      {/* Facebook */}
      <a
        href="https://www.facebook.com/profile.php?id=61597146416260"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Facebook"
        title="Facebook"
        className="flex size-10 items-center justify-center rounded-full border transition-all duration-200 hover:-translate-y-1 hover:bg-[#E8EFE9]"
        style={{
          borderColor: COLORS.border,
          color: COLORS.primary,
        }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.6 1.6-1.6h1.7V3.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.3v3.2h2.8V21h3.4Z" />
        </svg>
      </a>

      {/* LinkedIn */}
      <a
        href="https://www.linkedin.com/company/byobite/about/?viewAsMember=true"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn"
        title="LinkedIn"
        className="flex size-10 items-center justify-center rounded-full border transition-all duration-200 hover:-translate-y-1 hover:bg-[#E8EFE9]"
        style={{
          borderColor: COLORS.border,
          color: COLORS.primary,
        }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2ZM8.3 18H5.7V9.5h2.6V18ZM7 8.3a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3ZM18.3 18h-2.6v-4.1c0-1 0-2.2-1.4-2.2s-1.6 1.1-1.6 2.1V18h-2.6V9.5h2.5v1.2h.1a2.8 2.8 0 0 1 2.5-1.4c2.7 0 3.2 1.8 3.2 4.1V18Z" />
        </svg>
      </a>

      {/* YouTube */}
<a
  href="https://www.youtube.com/@BringYourOwnBite"
  target="_blank"
  rel="noopener noreferrer"
  aria-label="YouTube"
  title="YouTube"
  className="flex size-10 items-center justify-center rounded-full border transition-all duration-200 hover:-translate-y-1 hover:bg-[#E8EFE9]"
  style={{
    borderColor: COLORS.border,
    color: COLORS.primary,
  }}
>
  <svg
  xmlns="http://www.w3.org/2000/svg"
  width="18"
  height="18"
  viewBox="0 0 24 24"
  fill="currentColor"
>
  <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1C24 15.9 24 12 24 12s0-3.9-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
</svg>
</a>
    </div>
  </div>

  {/* Join and host */}
  <div>
    <h3
      className="text-sm font-semibold"
      style={{ color: COLORS.text }}
    >
      Get started
    </h3>

    <ul className="mt-5 space-y-3.5">
      <li>
        <Link
          href="/bites"
          className="text-sm transition-colors hover:underline"
          style={{ color: COLORS.textSecondary }}
        >
          Join a Bite
        </Link>
      </li>

      <li>
        <Link
          href="/host-a-bite"
          className="text-sm transition-colors hover:underline"
          style={{ color: COLORS.textSecondary }}
        >
          Host a Bite
        </Link>
      </li>

      <li>
        <Link
          href="/#how-it-works"
          className="text-sm transition-colors hover:underline"
          style={{ color: COLORS.textSecondary }}
        >
          How it works
        </Link>
      </li>

      <li>
        <Link
          href="/operations"
          className="text-sm transition-colors hover:underline"
          style={{ color: COLORS.textSecondary }}
        >
          Our Operations
        </Link>
      </li>

      <li>
        <Link
          href="/blog"
          className="text-sm transition-colors hover:underline"
          style={{ color: COLORS.textSecondary }}
        >
         Blogs
        </Link>
      </li>
    </ul>
  </div>

  {/* About and contact */}
  <div>
    <h3
      className="text-sm font-semibold"
      style={{ color: COLORS.text }}
    >
      The BYOBite idea
    </h3>

    <p
      className="mt-5 text-sm leading-7"
      style={{ color: COLORS.textSecondary }}
    >
      Good food brings people together. We make it easier
      to find a gathering, share an experience, and turn
      new connections into memorable moments.
    </p>

    <Link
      href="/about"
      className="mt-4 inline-flex items-center gap-2 text-sm font-semibold transition-colors hover:underline"
      style={{ color: COLORS.primary }}
    >
      Our story
      <ArrowRight size={16} />
    </Link>

    <Link
      href="/host-a-bite"
      className="mt-3 flex w-fit items-center gap-2 text-sm font-medium transition-colors hover:underline"
      style={{ color: COLORS.secondary }}
    >
      <Utensils size={15} />
      Start hosting
    </Link>
  </div>
</div>
        {/* Bottom divider */}
        <div
          className="my-9 h-px w-full sm:my-10"
          style={{ backgroundColor: COLORS.border }}
        />

        {/* Legal links */}
        <div className="flex flex-col gap-4 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p style={{ color: COLORS.textMuted }}>
            © 2026 Bring Your Own Bite. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <Link
              href="/privacy-policy"
              className="transition-colors hover:underline"
              style={{ color: COLORS.textSecondary }}
            >
              Privacy policy
            </Link>

            <Link
              href="/terms-and-conditions"
              className="transition-colors hover:underline"
              style={{ color: COLORS.textSecondary }}
            >
              Terms of service
            </Link>

            <Link
              href="/child-safety"
              className="transition-colors hover:underline"
              style={{ color: COLORS.textSecondary }}
            >
              Child Safety Standards
            </Link>

            <Link
              href="/pricing"
              className="transition-colors hover:underline"
              style={{ color: COLORS.textSecondary }}
            >
              Pricing
            </Link>

            <Link
              href="/cancellation-refund"
              className="transition-colors hover:underline"
              style={{ color: COLORS.textSecondary }}
            >
              Cancellation & Refund Policy
            </Link>



            <Link
              href="/contact"
              className="transition-colors hover:underline"
              style={{ color: COLORS.textSecondary }}
            >
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
