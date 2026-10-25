
"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, MapPin, Sparkles } from "lucide-react";
import { COLORS } from "@/lib/colors";

const locations = [
  {
    name: "Dehradun",
    subtitle: "Garden cafés, laid-back spots & hidden gems",
    description: "Find your next favourite gathering place.",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=85",
    slug: "dehradun",
    featured: true,
  },
  {
    name: "Rishikesh",
    subtitle: "Riverside escapes & peaceful cafés",
    description: "Slow down and enjoy the moment.",
    image:
      "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1000&q=85",
    slug: "rishikesh",
    featured: false,
  },
  {
    name: "Mussoorie",
    subtitle: "Mountain views & cozy hideaways",
    description: "Make the hills your next escape.",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=85",
    slug: "mussoorie",
    featured: false,
  },
  {
    name: "Haridwar",
    subtitle: "Relaxed spaces & local discoveries",
    description: "Find a new way to enjoy your city.",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=85",
    slug: "haridwar",
    featured: false,
  },
];

export default function PopularLocations() {
  return (
    <section
      id="popular-locations"
      className="w-full overflow-hidden py-16 sm:py-20 lg:py-24"
      style={{ backgroundColor: COLORS.background }}
    >
      <div className="mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* Section heading */}
        <div className="mb-9 flex flex-col justify-between gap-5 sm:mb-12 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <div
              className="mb-4 inline-flex items-center gap-2 rounded-full border bg-white px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.16em]"
              style={{
                borderColor: COLORS.border,
                color: COLORS.primary,
              }}
            >
              <MapPin size={14} />
              Explore by destination
            </div>

            <h2
              className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl"
              style={{ color: COLORS.text }}
            >
              Find your place.
              <span
                className="block"
                style={{ color: COLORS.primary }}
              >
                Make it your own.
              </span>
            </h2>

            <p
              className="mt-4 max-w-xl text-sm leading-7 sm:text-base"
              style={{ color: COLORS.textSecondary }}
            >
              From mountain hideaways to charming cafés, discover
              places where you can bring your favourite food, meet
              your people, and enjoy time together.
            </p>
          </div>

          <Link
            href="/explore"
            className="group inline-flex w-fit shrink-0 items-center gap-2 rounded-full border bg-white px-5 py-3 text-sm font-semibold transition-colors duration-200 hover:bg-[#E8EFE9]"
            style={{
              borderColor: COLORS.borderStrong,
              color: COLORS.primary,
            }}
          >
            Explore all places
            <ArrowUpRight
              size={17}
              className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>

        {/* Destination cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {locations.map((location, index) => (
            <Link
              key={location.slug}
              href={`/explore?location=${encodeURIComponent(location.slug)}`}
              aria-label={`Explore places in ${location.name}`}
              className={`group relative isolate min-h-[320px] overflow-hidden rounded-[24px] bg-[#E6DED1] sm:min-h-[360px] ${
                location.featured
                  ? "lg:col-span-2 lg:min-h-[430px]"
                  : "lg:min-h-[430px]"
              }`}
            >
              <Image
                src={location.image}
                alt={`Scenic destination inspiration for ${location.name}`}
                fill
                priority={index === 0}
                sizes={
                  location.featured
                    ? "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 50vw"
                    : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                }
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />

              {/* Image overlay */}
              <div
                className="absolute inset-0 transition-opacity duration-300 group-hover:opacity-90"
                style={{
                  background:
                    "linear-gradient(to top, rgba(23,29,24,0.88) 0%, rgba(23,29,24,0.30) 48%, rgba(23,29,24,0.04) 100%)",
                }}
              />

              {/* Location label */}
              <div className="absolute left-5 top-5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-black/20 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md">
                  <MapPin size={12} />
                  Uttarakhand
                </span>
              </div>

              {/* Destination information */}
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 sm:p-6">
                <div className="min-w-0">
                  {location.featured && (
                    <span
                      className="mb-3 inline-flex items-center gap-1.5 text-xs font-semibold"
                      style={{ color: COLORS.accent }}
                    >
                      <Sparkles size={13} />
                      Start exploring
                    </span>
                  )}

                  <h3 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                    {location.name}
                  </h3>

                  <p className="mt-2 max-w-xs text-sm leading-6 text-white/85">
                    {location.subtitle}
                  </p>

                  <p className="mt-4 inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-white">
                    Explore local places
                    <ArrowRight
                      size={14}
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </p>
                </div>

                <span
                  aria-hidden="true"
                  className="mb-1 flex size-11 shrink-0 items-center justify-center rounded-full bg-white transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                  style={{ color: COLORS.primary }}
                >
                  <ArrowUpRight size={20} />
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Bottom call to action */}
        <div
          className="mt-8 flex flex-col gap-4 rounded-2xl border p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6"
          style={{
            borderColor: COLORS.border,
            backgroundColor: "rgba(255,255,255,0.72)",
          }}
        >
          <div>
            <p
              className="font-semibold"
              style={{ color: COLORS.text }}
            >
              Your next favourite spot could be closer than you think.
            </p>

            <p
              className="mt-1 text-sm leading-6"
              style={{ color: COLORS.textSecondary }}
            >
              Explore new places, discover gathering opportunities,
              and plan your next outing with BYOBite.
            </p>
          </div>

          <Link
            href="/explore"
            className="inline-flex w-fit shrink-0 items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-white transition-colors duration-200"
            style={{ backgroundColor: COLORS.primary }}
          >
            Find your place
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}
