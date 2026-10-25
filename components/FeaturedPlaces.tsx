
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  MapPin,
  Heart,
  Utensils,
  CheckCircle2,
  CalendarPlus,
} from "lucide-react";
import { COLORS } from "@/lib/colors";

type Place = {
  id: string;
  name: string;
  location: string;
  category: string;
  image: string;
  imageAlt: string;
  outsideFoodAllowed: boolean;
  featured?: boolean;
};

const places: Place[] = [
  {
    id: "garden-escape",
    name: "The Garden Escape",
    location: "Dehradun, Uttarakhand",
    category: "Garden café",
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "A beautifully arranged dining space for a special outing",
    outsideFoodAllowed: true,
    featured: true,
  },
  {
    id: "picnic-hideaway",
    name: "The Picnic Hideaway",
    location: "Dehradun, Uttarakhand",
    category: "Picnic spot",
    image:
      "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "A peaceful green landscape for an outdoor gathering",
    outsideFoodAllowed: true,
  },
  {
    id: "terrace-retreat",
    name: "The Terrace Retreat",
    location: "Mussoorie, Uttarakhand",
    category: "Outdoor space",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "A welcoming restaurant interior with warm lighting",
    outsideFoodAllowed: false,
  },
];

function PlaceCard({ place }: { place: Place }) {
  return (
    <article
      className="group overflow-hidden rounded-2xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
      style={{
        backgroundColor: COLORS.surface,
        borderColor: COLORS.borderLight,
        boxShadow: `0 4px 20px ${COLORS.shadow}`,
      }}
    >
      {/* Venue image */}
      <Link
        href={`/places/${place.id}`}
        className="relative block aspect-[4/3] overflow-hidden"
        aria-label={`View ${place.name}`}
      >
        <Image
          src={place.image}
          alt={place.imageAlt}
          fill
          priority={place.featured}
          sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

        {/* Category */}
        <span
          className="absolute left-4 top-4 rounded-full px-3 py-1.5 text-xs font-medium backdrop-blur-md"
          style={{
            backgroundColor: `${COLORS.surface}E8`,
            color: COLORS.primary,
          }}
        >
          {place.category}
        </span>

        {/* Featured badge */}
        {place.featured && (
          <span
            className="absolute bottom-4 left-4 rounded-full px-3 py-1.5 text-xs font-semibold"
            style={{
              backgroundColor: COLORS.secondary,
              color: COLORS.textInverse,
            }}
          >
            Featured place
          </span>
        )}

        {/* Decorative favourite icon */}
        <span
          aria-hidden="true"
          className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full shadow-sm transition-transform duration-200 group-hover:scale-110"
          style={{
            backgroundColor: COLORS.surface,
            color: COLORS.primary,
          }}
        >
          <Heart size={18} strokeWidth={1.8} />
        </span>
      </Link>

      {/* Venue details */}
      <div className="p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <Link
              href={`/places/${place.id}`}
              className="outline-none focus-visible:underline"
            >
              <h3
                className="text-lg font-semibold tracking-tight transition-colors group-hover:opacity-75"
                style={{ color: COLORS.text }}
              >
                {place.name}
              </h3>
            </Link>

            <p
              className="mt-2 flex items-center gap-1.5 text-sm"
              style={{ color: COLORS.textMuted }}
            >
              <MapPin size={15} className="shrink-0" />
              <span>{place.location}</span>
            </p>
          </div>

          <span
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
            style={{ backgroundColor: COLORS.primaryLight }}
          >
            <Utensils
              size={19}
              strokeWidth={1.6}
              color={COLORS.primary}
            />
          </span>
        </div>

        {/* BYO policy */}
        <div
          className="mt-4 flex items-center gap-2 border-t pt-4"
          style={{ borderColor: COLORS.borderLight }}
        >
          {place.outsideFoodAllowed ? (
            <CheckCircle2
              size={17}
              className="shrink-0"
              color={COLORS.success}
            />
          ) : (
            <Utensils
              size={16}
              className="shrink-0"
              color={COLORS.warning}
            />
          )}

          <span
            className="text-xs font-medium"
            style={{
              color: place.outsideFoodAllowed
                ? COLORS.success
                : COLORS.textSecondary,
            }}
          >
            {place.outsideFoodAllowed
              ? "Outside food permitted"
              : "BYO policy needs confirmation"}
          </span>
        </div>

        {/* Card action */}
        <Link
          href={`/places/${place.id}`}
          className="mt-4 flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold transition-opacity hover:opacity-85"
          style={{
            backgroundColor: COLORS.primaryLight,
            color: COLORS.primary,
          }}
        >
          View place details
          <ArrowRight size={16} />
        </Link>
      </div>
    </article>
  );
}

export default function FeaturedPlaces() {
  return (
    <section
      id="explore"
      className="py-16 sm:py-20 lg:py-24"
      style={{ backgroundColor: COLORS.background }}
    >
      <div className="mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* Section heading */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: COLORS.secondary }}
              />

              <p
                className="text-xs font-semibold uppercase tracking-[0.2em]"
                style={{ color: COLORS.secondary }}
              >
                EXPLORE PLACES
              </p>
            </div>

            <h2
              className="mt-3 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl"
              style={{ color: COLORS.text }}
            >
              Your food.
              <br className="hidden sm:block" /> Your kind of place.
            </h2>

            <p
              className="mt-4 max-w-xl text-sm leading-7 sm:text-base"
              style={{ color: COLORS.textSecondary }}
            >
              Discover cafés, gardens, and outdoor spaces where
              you can bring your favourite food and enjoy time
              your way.
            </p>
          </div>

          <Link
            href="/explore"
            className="group inline-flex w-fit shrink-0 items-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition-colors hover:bg-white"
            style={{
              color: COLORS.primary,
              borderColor: COLORS.border,
            }}
          >
            Explore all places
            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>

        {/* Venue cards */}
        <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-6">
          {places.map((place) => (
            <PlaceCard key={place.id} place={place} />
          ))}
        </div>

        {/* Policy note */}
        <p
          className="mt-6 text-xs leading-5"
          style={{ color: COLORS.textMuted }}
        >
          Venue policies can change. Always confirm outside-food
          permissions, applicable charges, and booking conditions
          before your visit.
        </p>

        {/* Secondary CTA */}
        <div
          className="mt-12 flex flex-col gap-5 rounded-2xl border p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8"
          style={{
            backgroundColor: COLORS.surfaceSecondary,
            borderColor: COLORS.borderLight,
          }}
        >
          <div className="max-w-xl">
            <h3
              className="text-xl font-semibold sm:text-2xl"
              style={{ color: COLORS.text }}
            >
              Have a gathering in mind?
            </h3>

            <p
              className="mt-2 text-sm leading-6"
              style={{ color: COLORS.textSecondary }}
            >
              Create a picnic, organise a casual meetup, and
              bring people together over good food.
            </p>
          </div>

          <Link
            href="/host-a-bite"
            className="inline-flex w-fit shrink-0 items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:opacity-90"
            style={{
              backgroundColor: COLORS.primary,
              boxShadow: `0 4px 12px ${COLORS.shadow}`,
            }}
          >
            <CalendarPlus size={17} />
            Host a Bite
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
