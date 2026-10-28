
"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Clock3,
  Heart,
  MapPin,
  Search,
  SlidersHorizontal,
  Sparkles,
  Utensils,
  Users,
} from "lucide-react";
import { COLORS } from "@/lib/colors";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const categories = [
  "All places",
  "Garden cafés",
  "Picnic spots",
  "Unique hideaways",
  "Outdoor spaces",
];

const places = [
  {
    id: "1",
    name: "The Green Courtyard",
    category: "Garden cafés",
    location: "Dehradun, Uttarakhand",
    description:
      "A leafy courtyard for slow afternoons, shared meals, and good company.",
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1000&q=85",
    price: "₹300–₹600",
    priceLabel: "per person",
    policy: "Outside food welcome",
    amenities: ["Outdoor seating", "Garden"],
    rating: "4.8",
    featured: true,
  },
  {
    id: "2",
    name: "Pine & Picnic",
    category: "Picnic spots",
    location: "Mussoorie, Uttarakhand",
    description:
      "A relaxed green escape for picnics, board games, and weekend gatherings.",
    image:
      "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?auto=format&fit=crop&w=1000&q=85",
    price: "₹200–₹400",
    priceLabel: "per person",
    policy: "Picnic-friendly",
    amenities: ["Open space", "Nature"],
    rating: "4.7",
    featured: false,
  },
  {
    id: "3",
    name: "The Secret Garden",
    category: "Unique hideaways",
    location: "Rishikesh, Uttarakhand",
    description:
      "A tucked-away outdoor setting for intimate meetups and memorable bites.",
    image:
      "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=1000&q=85",
    price: "₹400–₹800",
    priceLabel: "per person",
    policy: "Ask about BYOF",
    amenities: ["Private setting", "Garden"],
    rating: "4.9",
    featured: true,
  },
  {
    id: "4",
    name: "Meadow House",
    category: "Outdoor spaces",
    location: "Haridwar, Uttarakhand",
    description:
      "A spacious outdoor setting for friends, family lunches, and small events.",
    image:
      "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1000&q=85",
    price: "₹250–₹500",
    priceLabel: "per person",
    policy: "Confirm food policy",
    amenities: ["Open space", "Group-friendly"],
    rating: "4.6",
    featured: false,
  },
];

export default function ExplorePage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All places");
  const [savedPlaces, setSavedPlaces] = useState<string[]>([]);
  const [outdoorOnly, setOutdoorOnly] = useState(false);
  const [sortBy, setSortBy] = useState("featured");

  const filteredPlaces = useMemo(() => {
    let result = places.filter((place) => {
      const term = search.toLowerCase().trim();

      const matchesSearch =
        !term ||
        place.name.toLowerCase().includes(term) ||
        place.location.toLowerCase().includes(term) ||
        place.category.toLowerCase().includes(term) ||
        place.amenities.some((item) => item.toLowerCase().includes(term));

      const matchesCategory =
        activeCategory === "All places" ||
        place.category === activeCategory;

      const matchesOutdoor =
        !outdoorOnly ||
        place.amenities.some((item) =>
          ["outdoor seating", "open space", "garden", "nature"].includes(
            item.toLowerCase()
          )
        );

      return matchesSearch && matchesCategory && matchesOutdoor;
    });

    if (sortBy === "rating") {
      result = [...result].sort(
        (a, b) => Number(b.rating) - Number(a.rating)
      );
    } else if (sortBy === "price") {
      result = [...result].sort(
        (a, b) =>
          Number(a.price.match(/\d+/)?.[0] ?? 0) -
          Number(b.price.match(/\d+/)?.[0] ?? 0)
      );
    } else {
      result = [...result].sort(
        (a, b) => Number(b.featured) - Number(a.featured)
      );
    }

    return result;
  }, [search, activeCategory, outdoorOnly, sortBy]);

  function toggleSaved(id: string) {
    setSavedPlaces((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  }

  return (
    <main
      className="min-h-screen"
      style={{ backgroundColor: COLORS.background, color: COLORS.text }}
    >
        <Header/>
      {/* Hero */}
      <section className="mx-auto max-w-[1440px] px-5 pb-10 pt-10 sm:px-8 sm:pt-16 lg:px-12 lg:pb-14">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_0.8fr] lg:gap-16">
          <div>
            <div
              className="mb-5 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em]"
              style={{
                backgroundColor: COLORS.primaryLight,
                color: COLORS.primary,
              }}
            >
              <Sparkles size={14} />
              Discover your next favourite place
            </div>

            <h1 className="max-w-2xl text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
              Your food.
              <br />
              Your kind of <span style={{ color: COLORS.primary }}>place.</span>
            </h1>

            <p
              className="mt-5 max-w-xl text-base leading-7 sm:text-lg sm:leading-8"
              style={{ color: COLORS.textSecondary }}
            >
              Find welcoming spaces where you can bring your favourite food,
              gather your people, and make every bite your own.
            </p>

            <div className="mt-7 flex flex-wrap gap-4 text-sm">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} color={COLORS.success} />
                BYOF-friendly discovery
              </span>
              <span className="flex items-center gap-2">
                <MapPin size={17} color={COLORS.secondary} />
                Find places nearby
              </span>
            </div>
          </div>

          <div
            className="relative min-h-[260px] overflow-hidden rounded-[2rem] sm:min-h-[340px]"
            style={{ backgroundColor: COLORS.surfaceSecondary }}
          >
            <Image
              src="https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?auto=format&fit=crop&w=1200&q=85"
              alt="A beautifully prepared outdoor meal shared with friends"
              fill
              priority
              sizes="(max-width: 1023px) 100vw, 45vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />

            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
              <span className="text-sm font-medium text-white/80">
                Make room for good moments
              </span>
              <p className="mt-2 max-w-sm text-2xl font-semibold leading-snug text-white sm:text-3xl">
                The best meals begin with a place to belong.
              </p>
            </div>
          </div>
        </div>

        {/* Search */}
        <div
          className="relative z-10 mt-10 rounded-2xl border p-3 sm:p-4"
          style={{
            backgroundColor: COLORS.surface,
            borderColor: COLORS.border,
            boxShadow: `0 12px 35px ${COLORS.shadow}`,
          }}
        >
          <div className="flex flex-col gap-3 sm:flex-row">
            <div
              className="flex min-w-0 flex-1 items-center gap-3 rounded-xl px-4 py-3"
              style={{ backgroundColor: COLORS.surfaceSecondary }}
            >
              <Search size={20} color={COLORS.primary} />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search places, cities, or experiences..."
                aria-label="Search places"
                className="w-full bg-transparent text-sm outline-none placeholder:opacity-60"
                style={{ color: COLORS.text }}
              />
              {search && (
                <button
                  onClick={() => setSearch("")}
                  className="text-xs font-medium"
                  style={{ color: COLORS.primary }}
                >
                  Clear
                </button>
              )}
            </div>

            <label
              className="flex items-center justify-between gap-3 rounded-xl border px-4 py-3 sm:min-w-[210px]"
              style={{
                backgroundColor: COLORS.surface,
                borderColor: COLORS.border,
              }}
            >
              <span className="flex items-center gap-2 text-sm">
                <SlidersHorizontal size={17} color={COLORS.primary} />
                Sort places
              </span>
              <select
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value)}
                className="max-w-[120px] bg-transparent text-sm outline-none"
                style={{ color: COLORS.text }}
                aria-label="Sort places"
              >
                <option value="featured">Featured</option>
                <option value="rating">Top rated</option>
                <option value="price">Price: low first</option>
              </select>
            </label>
          </div>
        </div>
      </section>

      {/* Discovery */}
      <section className="mx-auto max-w-[1440px] px-5 pb-16 sm:px-8 lg:px-12 lg:pb-24">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p
              className="text-xs font-semibold uppercase tracking-[0.16em]"
              style={{ color: COLORS.secondary }}
            >
              Find your spot
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              Places worth gathering for
            </h2>
            <p className="mt-2 text-sm" style={{ color: COLORS.textSecondary }}>
              Discover somewhere new to share your next bite.
            </p>
          </div>

          <label
            className="flex w-fit cursor-pointer items-center gap-3 rounded-full border px-4 py-2.5 text-sm"
            style={{
              backgroundColor: outdoorOnly
                ? COLORS.primaryLight
                : COLORS.surface,
              borderColor: outdoorOnly ? COLORS.focusRing : COLORS.border,
              color: COLORS.primary,
            }}
          >
            <input
              type="checkbox"
              checked={outdoorOnly}
              onChange={(event) => setOutdoorOnly(event.target.checked)}
              className="accent-green-800"
            />
            Outdoor spaces
          </label>
        </div>

        {/* Category filters */}
        <div className="mt-7 flex gap-2 overflow-x-auto pb-2">
          {categories.map((category) => {
            const active = activeCategory === category;

            return (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className="shrink-0 rounded-full border px-4 py-2.5 text-sm font-medium transition-colors"
                style={{
                  backgroundColor: active ? COLORS.primary : COLORS.surface,
                  color: active ? COLORS.textInverse : COLORS.textSecondary,
                  borderColor: active ? COLORS.primary : COLORS.border,
                }}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="mt-6 flex items-center justify-between">
          <p className="text-sm" style={{ color: COLORS.textSecondary }}>
            <span className="font-semibold" style={{ color: COLORS.text }}>
              {filteredPlaces.length}
            </span>{" "}
            {filteredPlaces.length === 1 ? "place" : "places"} to explore
          </p>
          <span
            className="flex items-center gap-1 text-xs"
            style={{ color: COLORS.textMuted }}
          >
            <MapPin size={13} />
            Sample Uttarakhand listings
          </span>
        </div>

        {/* Place cards */}
        {filteredPlaces.length > 0 ? (
          <div className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {filteredPlaces.map((place) => {
              const saved = savedPlaces.includes(place.id);

              return (
                <article
                  key={place.id}
                  className="group overflow-hidden rounded-2xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                  style={{
                    backgroundColor: COLORS.surface,
                    borderColor: COLORS.borderLight,
                  }}
                >
                  <div className="relative aspect-[5/3] overflow-hidden">
                    <Image
                      src={place.image}
                      alt={place.name}
                      fill
                      sizes="(max-width: 639px) 100vw, (max-width: 1279px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                    <div className="absolute left-3 top-3 flex flex-wrap gap-2">
                      {place.featured && (
                        <span
                          className="rounded-full px-3 py-1.5 text-xs font-semibold"
                          style={{
                            backgroundColor: COLORS.surface,
                            color: COLORS.primary,
                          }}
                        >
                          Featured
                        </span>
                      )}
                    </div>

                    <button
                      onClick={() => toggleSaved(place.id)}
                      aria-label={
                        saved ? "Remove saved place" : "Save place"
                      }
                      aria-pressed={saved}
                      className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full transition-transform hover:scale-105"
                      style={{
                        backgroundColor: COLORS.surface,
                        color: saved ? COLORS.error : COLORS.text,
                      }}
                    >
                      <Heart
                        size={19}
                        fill={saved ? COLORS.error : "none"}
                      />
                    </button>

                    <div className="absolute bottom-3 left-3">
                      <span
                        className="rounded-full px-3 py-1.5 text-xs font-medium"
                        style={{
                          backgroundColor: COLORS.primaryLight,
                          color: COLORS.primary,
                        }}
                      >
                        {place.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-5 sm:p-6">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h3 className="text-lg font-semibold tracking-tight">
                          {place.name}
                        </h3>
                        <p
                          className="mt-2 flex items-center gap-1.5 text-sm"
                          style={{ color: COLORS.textSecondary }}
                        >
                          <MapPin size={15} className="shrink-0" />
                          {place.location}
                        </p>
                      </div>

                      <span
                        className="shrink-0 rounded-lg px-2.5 py-1.5 text-sm font-semibold"
                        style={{
                          backgroundColor: COLORS.successLight,
                          color: COLORS.success,
                        }}
                      >
                        ★ {place.rating}
                      </span>
                    </div>

                    <p
                      className="mt-4 line-clamp-2 text-sm leading-6"
                      style={{ color: COLORS.textSecondary }}
                    >
                      {place.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {place.amenities.map((amenity) => (
                        <span
                          key={amenity}
                          className="rounded-md px-2.5 py-1.5 text-xs"
                          style={{
                            backgroundColor: COLORS.surfaceSecondary,
                            color: COLORS.textSecondary,
                          }}
                        >
                          {amenity}
                        </span>
                      ))}
                    </div>

                    <div
                      className="mt-5 flex items-center gap-2 rounded-xl px-3 py-2.5 text-xs font-medium"
                      style={{
                        backgroundColor: COLORS.primaryLight,
                        color: COLORS.primary,
                      }}
                    >
                      <Utensils size={15} />
                      {place.policy}
                    </div>

                    <div
                      className="mt-5 flex items-center justify-between gap-3 border-t pt-4"
                      style={{ borderColor: COLORS.borderLight }}
                    >
                      <div>
                        <p className="text-base font-semibold">
                          {place.price}
                        </p>
                        <p
                          className="mt-0.5 text-xs"
                          style={{ color: COLORS.textMuted }}
                        >
                          {place.priceLabel}
                        </p>
                      </div>

                      <Link
                        href={`/explore/${place.id}`}
                        className="inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-opacity hover:opacity-85"
                        style={{
                          backgroundColor: COLORS.primary,
                          color: COLORS.textInverse,
                        }}
                      >
                        View place
                        <ArrowRight size={16} />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div
            className="mt-6 rounded-2xl border px-5 py-16 text-center"
            style={{
              backgroundColor: COLORS.surface,
              borderColor: COLORS.border,
            }}
          >
            <Search
              size={30}
              className="mx-auto"
              color={COLORS.textMuted}
            />
            <h3 className="mt-4 text-lg font-semibold">No places found</h3>
            <p
              className="mt-2 text-sm"
              style={{ color: COLORS.textSecondary }}
            >
              Try another search or choose a different category.
            </p>
            <button
              onClick={() => {
                setSearch("");
                setActiveCategory("All places");
                setOutdoorOnly(false);
                setSortBy("featured");
              }}
              className="mt-5 rounded-xl px-4 py-3 text-sm font-semibold"
              style={{
                backgroundColor: COLORS.primary,
                color: COLORS.textInverse,
              }}
            >
              Clear all filters
            </button>
          </div>
        )}

        {/* Host CTA */}
        <div
          className="mt-12 flex flex-col gap-6 overflow-hidden rounded-3xl p-6 sm:p-9 lg:flex-row lg:items-center lg:justify-between lg:p-12"
          style={{
            backgroundColor: COLORS.primaryLight,
            border: `1px solid ${COLORS.border}`,
          }}
        >
          <div className="max-w-2xl">
            <span
              className="text-xs font-semibold uppercase tracking-[0.15em]"
              style={{ color: COLORS.secondary }}
            >
              Good food is better together
            </span>
            <h2
              className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl"
              style={{ color: COLORS.primary }}
            >
              Have a place in mind? Bring your people together.
            </h2>
            <p
              className="mt-3 max-w-xl text-sm leading-6 sm:text-base"
              style={{ color: COLORS.textSecondary }}
            >
              Create your own gathering, invite others, and make a little
              more room for connection.
            </p>
          </div>

          <Link
            href="/host-a-bite"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold"
            style={{
              backgroundColor: COLORS.primary,
              color: COLORS.textInverse,
            }}
          >
            Host a Bite
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>
      <Footer/>
    </main>
  );
}
