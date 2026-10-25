
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarPlus,
  
  Mail,
  MapPin,
  Users,
  Utensils,
} from "lucide-react";
import { COLORS } from "@/lib/colors";

const exploreLinks = [
  { label: "Explore places", href: "/explore" },
  { label: "Join a Bite", href: "/bites" },
  { label: "Host a Bite", href: "/host-a-bite" },
  { label: "How it works", href: "/#how-it-works" },
  { label: "Why BYOBite", href: "/#why-byobite" },
];

const destinationLinks = [
  { label: "Dehradun", href: "/explore?location=dehradun" },
  { label: "Rishikesh", href: "/explore?location=rishikesh" },
  { label: "Mussoorie", href: "/explore?location=mussoorie" },
  { label: "Haridwar", href: "/explore?location=haridwar" },
];

const experienceLinks = [
  {
    title: "Explore Places",
    description: "Find your next favourite spot.",
    href: "/explore",
    icon: MapPin,
  },
  {
    title: "Join a Bite",
    description: "Meet people over good food.",
    href: "/bites",
    icon: Users,
  },
  {
    title: "Host a Bite",
    description: "Bring your people together.",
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
        {/* Experience shortcuts */}
        <div className="mb-12 grid grid-cols-1 gap-3 sm:grid-cols-3">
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
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:gap-12">
          {/* Brand */}
          <div className="max-w-sm">
            <Link href="/" className="inline-flex items-center gap-3">
              <span
                className="flex size-11 items-center justify-center rounded-2xl"
                style={{
                  backgroundColor: COLORS.primary,
                  color: COLORS.accent,
                }}
              >
                <MapPin size={22} />
              </span>

              <span
                className="text-xl font-bold tracking-tight"
                style={{ color: COLORS.text }}
              >
                Bring Your Own
                <span style={{ color: COLORS.primary }}> Bite</span>
              </span>
            </Link>

            <p
              className="mt-5 text-sm leading-7"
              style={{ color: COLORS.textSecondary }}
            >
              Discover welcoming places, bring the food you love,
              meet new people, and create memorable experiences
              your way.
            </p>

            <a
              href="mailto:hello@bringyourownbite.com"
              className="mt-5 inline-flex items-center gap-2 text-sm font-medium transition-colors hover:underline"
              style={{ color: COLORS.primary }}
            >
              <Mail size={16} />
              hello@bringyourownbite.com
              <ArrowUpRight size={14} />
            </a>

            <div className="mt-5 flex items-center gap-3">
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex size-10 items-center justify-center rounded-full border transition-colors hover:bg-[#E8EFE9]"
                style={{
                  borderColor: COLORS.border,
                  color: COLORS.primary,
                }}
              >
                {/* <Instagram size={18} /> */}
              </a>
            </div>
          </div>

          {/* Explore */}
          <div>
            <h3
              className="text-sm font-semibold"
              style={{ color: COLORS.text }}
            >
              Explore BYOBite
            </h3>

            <ul className="mt-5 space-y-3.5">
              {exploreLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm transition-colors hover:underline"
                    style={{ color: COLORS.textSecondary }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Destinations */}
          <div>
            <h3
              className="text-sm font-semibold"
              style={{ color: COLORS.text }}
            >
              Popular destinations
            </h3>

            <ul className="mt-5 space-y-3.5">
              {destinationLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm transition-colors hover:underline"
                    style={{ color: COLORS.textSecondary }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* About */}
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
              Good food, welcoming places, and meaningful connections.
              Find a venue, join a gathering, or host an experience
              of your own.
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
            © {new Date().getFullYear()} Bring Your Own Bite. All rights
            reserved.
          </p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <Link
              href="/privacy"
              className="transition-colors hover:underline"
              style={{ color: COLORS.textSecondary }}
            >
              Privacy policy
            </Link>

            <Link
              href="/terms"
              className="transition-colors hover:underline"
              style={{ color: COLORS.textSecondary }}
            >
              Terms of service
            </Link>

            <a
              href="mailto:hello@bringyourownbite.com"
              className="transition-colors hover:underline"
              style={{ color: COLORS.textSecondary }}
            >
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
