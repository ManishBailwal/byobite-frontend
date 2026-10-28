
"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  CalendarDays,
  Clock,
  MapPin,
  Search,
  Users,
  Utensils,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import { COLORS } from "@/lib/colors";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

const categories = [
  "All Bites",
  "Picnic",
  "Potluck",
  "Coffee & Chat",
  "Foodie Meetup",
  "Outdoor Dining",
];

const bites = [
  {
    id: "1",
    title: "Sunday Garden Picnic",
    category: "Picnic",
    host: "Aarav",
    location: "Dehradun, Uttarakhand",
    date: "2026-11-01",
    time: "11:00 AM",
    attendees: 5,
    capacity: 10,
    price: "Free",
    description:
      "Bring your favourite homemade snacks, a picnic blanket, and spend a relaxed Sunday meeting new people.",
    image:
      "https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=1000&q=85",
    food: "Bring your own food",
    featured: true,
  },
  {
    id: "2",
    title: "Homemade Potluck Evening",
    category: "Potluck",
    host: "Meera",
    location: "Haridwar, Uttarakhand",
    date: "2026-11-04",
    time: "5:30 PM",
    attendees: 7,
    capacity: 12,
    price: "Free",
    description:
      "Everyone brings something they love to eat. Discover new flavours and share stories around the table.",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=85",
    food: "Bring a dish to share",
    featured: true,
  },
  {
    id: "3",
    title: "Coffee, Conversations & Cake",
    category: "Coffee & Chat",
    host: "Riya",
    location: "Dehradun, Uttarakhand",
    date: "2026-11-07",
    time: "4:00 PM",
    attendees: 3,
    capacity: 8,
    price: "Free",
    description:
      "A laid-back meetup for people who love meaningful conversations, sweet treats, and new friendships.",
    image:
      "https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1000&q=85",
    food: "Bring your own treats",
    featured: false,
  },
  {
    id: "4",
    title: "Sunset Foodie Meetup",
    category: "Foodie Meetup",
    host: "Kabir",
    location: "Rishikesh, Uttarakhand",
    date: "2026-11-08",
    time: "5:00 PM",
    attendees: 8,
    capacity: 15,
    price: "Free",
    description:
      "Meet local food lovers, share your favourite bites, and enjoy an easygoing evening outdoors.",
    image:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1000&q=85",
    food: "Bring your own food",
    featured: false,
  },
  {
    id: "5",
    title: "Friends Around the Table",
    category: "Outdoor Dining",
    host: "Ananya",
    location: "Mussoorie, Uttarakhand",
    date: "2026-11-10",
    time: "12:30 PM",
    attendees: 4,
    capacity: 8,
    price: "Free",
    description:
      "Bring lunch, meet welcoming people, and enjoy an unhurried afternoon with a beautiful view.",
    image:
      "https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?auto=format&fit=crop&w=1000&q=85",
    food: "Bring your own lunch",
    featured: false,
  },
  {
    id: "6",
    title: "The Weekend Snack Club",
    category: "Foodie Meetup",
    host: "Dev",
    location: "Dehradun, Uttarakhand",
    date: "2026-11-14",
    time: "3:00 PM",
    attendees: 6,
    capacity: 10,
    price: "Free",
    description:
      "A friendly gathering to taste homemade snacks, exchange recipes, and find your next food buddy.",
    image:
      "https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=1000&q=85",
    food: "Bring a snack",
    featured: false,
  },
];

function formatDate(date: string) {
  return new Date(`${date}T12:00:00`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
  });
}

export default function BitesPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Bites");
  const [sort, setSort] = useState("upcoming");
  const [joinedBites, setJoinedBites] = useState<string[]>([]);

  const filteredBites = useMemo(() => {
    let result = bites.filter((bite) => {
      const term = search.trim().toLowerCase();

      const matchesSearch =
        !term ||
        bite.title.toLowerCase().includes(term) ||
        bite.location.toLowerCase().includes(term) ||
        bite.host.toLowerCase().includes(term) ||
        bite.description.toLowerCase().includes(term);

      const matchesCategory =
        category === "All Bites" || bite.category === category;

      const hasSpace = bite.attendees < bite.capacity;

      return matchesSearch && matchesCategory && hasSpace;
    });

    if (sort === "popular") {
      result = [...result].sort(
        (a, b) => b.attendees / b.capacity - a.attendees / a.capacity
      );
    } else if (sort === "spots") {
      result = [...result].sort(
        (a, b) =>
          b.capacity - b.attendees - (a.capacity - a.attendees)
      );
    } else {
      result = [...result].sort((a, b) =>
        a.date.localeCompare(b.date)
      );
    }

    return result;
  }, [search, category, sort]);

  function toggleJoin(id: string) {
    setJoinedBites((current) =>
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
      <section className="mx-auto max-w-[1440px] px-5 pb-10 pt-10 sm:px-8 sm:pt-16 lg:px-12">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_0.85fr] lg:gap-16">
          <div>
            <div
              className="mb-5 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em]"
              style={{
                backgroundColor: COLORS.primaryLight,
                color: COLORS.primary,
              }}
            >
              <Sparkles size={14} />
              Good food brings us together
            </div>

            <h1 className="max-w-2xl text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
              Come for the food.
              <br />
              Stay for the{" "}
              <span style={{ color: COLORS.primary }}>people.</span>
            </h1>

            <p
              className="mt-5 max-w-xl text-base leading-7 sm:text-lg sm:leading-8"
              style={{ color: COLORS.textSecondary }}
            >
              Find your next Bite — relaxed gatherings, shared food, new
              friendships, and little moments that turn into great memories.
            </p>

            <div className="mt-7 flex flex-wrap gap-4 text-sm">
              <span className="flex items-center gap-2">
                <Users size={17} color={COLORS.primary} />
                Meet food lovers
              </span>
              <span className="flex items-center gap-2">
                <Utensils size={17} color={COLORS.secondary} />
                Bring your own food
              </span>
            </div>

            <Link
              href="/host-a-bite"
              className="mt-8 inline-flex items-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold transition-opacity hover:opacity-85"
              style={{
                backgroundColor: COLORS.primary,
                color: COLORS.textInverse,
                boxShadow: `0 8px 20px ${COLORS.shadow}`,
              }}
            >
              Host your own Bite
              <ArrowRight size={17} />
            </Link>
          </div>

          <div
            className="relative min-h-[300px] overflow-hidden rounded-[2rem] sm:min-h-[380px]"
            style={{ backgroundColor: COLORS.surfaceSecondary }}
          >
            <Image
              src="https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=1200&q=85"
              alt="Friends gathering around a table and sharing a meal"
              fill
              priority
              sizes="(max-width: 1023px) 100vw, 45vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
              <p className="text-sm font-medium text-white/80">
                Your seat at the table is waiting
              </p>
              <h2 className="mt-2 max-w-sm text-2xl font-semibold leading-snug text-white sm:text-3xl">
                New faces. Favourite food. Unforgettable Bites.
              </h2>
            </div>
          </div>
        </div>

        {/* Search */}
        <div
          className="mt-10 flex flex-col gap-3 rounded-2xl border p-3 sm:flex-row sm:p-4"
          style={{
            backgroundColor: COLORS.surface,
            borderColor: COLORS.border,
            boxShadow: `0 12px 35px ${COLORS.shadow}`,
          }}
        >
          <div
            className="flex min-w-0 flex-1 items-center gap-3 rounded-xl px-4 py-3"
            style={{ backgroundColor: COLORS.surfaceSecondary }}
          >
            <Search size={20} color={COLORS.primary} />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search gatherings, hosts, or locations..."
              aria-label="Search gatherings"
              className="w-full bg-transparent text-sm outline-none placeholder:opacity-60"
              style={{ color: COLORS.text }}
            />
          </div>

          <label
            className="flex items-center justify-between gap-3 rounded-xl border px-4 py-3 sm:min-w-[220px]"
            style={{ borderColor: COLORS.border }}
          >
            <span className="flex items-center gap-2 text-sm">
              <SlidersHorizontal size={17} color={COLORS.primary} />
              Sort by
            </span>
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value)}
              className="max-w-[130px] bg-transparent text-sm outline-none"
              style={{ color: COLORS.text }}
              aria-label="Sort gatherings"
            >
              <option value="upcoming">Upcoming</option>
              <option value="popular">Most popular</option>
              <option value="spots">Most space</option>
            </select>
          </label>
        </div>
      </section>

      {/* Gatherings */}
      <section className="mx-auto max-w-[1440px] px-5 pb-16 sm:px-8 lg:px-12 lg:pb-24">
        <div>
          <p
            className="text-xs font-semibold uppercase tracking-[0.16em]"
            style={{ color: COLORS.secondary }}
          >
            Find your people
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
            Upcoming Bites
          </h2>
          <p className="mt-2 text-sm" style={{ color: COLORS.textSecondary }}>
            Small gatherings, good food, and new connections.
          </p>
        </div>

        <div className="mt-7 flex gap-2 overflow-x-auto pb-2">
          {categories.map((item) => {
            const active = category === item;

            return (
              <button
                key={item}
                onClick={() => setCategory(item)}
                className="shrink-0 rounded-full border px-4 py-2.5 text-sm font-medium transition-colors"
                style={{
                  backgroundColor: active ? COLORS.primary : COLORS.surface,
                  color: active ? COLORS.textInverse : COLORS.textSecondary,
                  borderColor: active ? COLORS.primary : COLORS.border,
                }}
              >
                {item}
              </button>
            );
          })}
        </div>

        <p className="mt-5 text-sm" style={{ color: COLORS.textSecondary }}>
          <strong style={{ color: COLORS.text }}>{filteredBites.length}</strong>{" "}
          upcoming gatherings
        </p>

        {filteredBites.length ? (
          <div className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {filteredBites.map((bite) => {
              const joined = joinedBites.includes(bite.id);
              const remaining = bite.capacity - bite.attendees;

              return (
                <article
                  key={bite.id}
                  className="group overflow-hidden rounded-2xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                  style={{
                    backgroundColor: COLORS.surface,
                    borderColor: COLORS.borderLight,
                  }}
                >
                  <div className="relative aspect-[5/3] overflow-hidden">
                    <Image
                      src={bite.image}
                      alt={bite.title}
                      fill
                      sizes="(max-width: 639px) 100vw, (max-width: 1279px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                    <div className="absolute left-3 top-3">
                      <span
                        className="rounded-full px-3 py-1.5 text-xs font-semibold"
                        style={{
                          backgroundColor: COLORS.surface,
                          color: COLORS.primary,
                        }}
                      >
                        {bite.category}
                      </span>
                    </div>

                    {bite.featured && (
                      <div className="absolute right-3 top-3">
                        <span
                          className="rounded-full px-3 py-1.5 text-xs font-semibold"
                          style={{
                            backgroundColor: COLORS.accent,
                            color: COLORS.primary,
                          }}
                        >
                          Featured
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="p-5 sm:p-6">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-lg font-semibold tracking-tight">
                        {bite.title}
                      </h3>
                      <span
                        className="shrink-0 rounded-lg px-2.5 py-1.5 text-sm font-semibold"
                        style={{
                          backgroundColor: COLORS.successLight,
                          color: COLORS.success,
                        }}
                      >
                        {bite.price}
                      </span>
                    </div>

                    <p
                      className="mt-2 text-sm leading-6"
                      style={{ color: COLORS.textSecondary }}
                    >
                      {bite.description}
                    </p>

                    <div className="mt-4 space-y-3 text-sm">
                      <div className="flex items-center gap-2">
                        <CalendarDays
                          size={16}
                          color={COLORS.primary}
                          className="shrink-0"
                        />
                        <span>{formatDate(bite.date)}</span>
                        <span style={{ color: COLORS.textMuted }}>·</span>
                        <Clock
                          size={15}
                          color={COLORS.primary}
                          className="shrink-0"
                        />
                        <span>{bite.time}</span>
                      </div>

                      <div
                        className="flex items-center gap-2"
                        style={{ color: COLORS.textSecondary }}
                      >
                        <MapPin
                          size={16}
                          color={COLORS.primary}
                          className="shrink-0"
                        />
                        {bite.location}
                      </div>

                      <div
                        className="flex items-center gap-2"
                        style={{ color: COLORS.textSecondary }}
                      >
                        <Users
                          size={16}
                          color={COLORS.primary}
                          className="shrink-0"
                        />
                        Hosted by {bite.host}
                        <span style={{ color: COLORS.textMuted }}>·</span>
                        {remaining} {remaining === 1 ? "spot" : "spots"} left
                      </div>
                    </div>

                    <div
                      className="mt-5 flex items-center gap-2 rounded-xl px-3 py-2.5 text-xs font-medium"
                      style={{
                        backgroundColor: COLORS.primaryLight,
                        color: COLORS.primary,
                      }}
                    >
                      <Utensils size={15} />
                      {bite.food}
                    </div>

                    <div
                      className="mt-5 border-t pt-4"
                      style={{ borderColor: COLORS.borderLight }}
                    >
                      <button
                        onClick={() => toggleJoin(bite.id)}
                        aria-pressed={joined}
                        className="flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-opacity hover:opacity-85"
                        style={{
                          backgroundColor: joined
                            ? COLORS.primaryLight
                            : COLORS.primary,
                          color: joined ? COLORS.primary : COLORS.textInverse,
                        }}
                      >
                        {joined ? "Interested ✓" : "Join this Bite"}
                        {!joined && <ArrowRight size={16} />}
                      </button>

                      <p
                        className="mt-2 text-center text-xs"
                        style={{ color: COLORS.textMuted }}
                      >
                        Hosted by {bite.host} · Community gathering
                      </p>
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
            <Users
              size={30}
              className="mx-auto"
              color={COLORS.textMuted}
            />
            <h3 className="mt-4 text-lg font-semibold">
              No Bites found just yet
            </h3>
            <p
              className="mt-2 text-sm"
              style={{ color: COLORS.textSecondary }}
            >
              Try another category or search for a different location.
            </p>
            <button
              onClick={() => {
                setSearch("");
                setCategory("All Bites");
              }}
              className="mt-5 rounded-xl px-4 py-3 text-sm font-semibold"
              style={{
                backgroundColor: COLORS.primary,
                color: COLORS.textInverse,
              }}
            >
              Clear filters
            </button>
          </div>
        )}

        {/* Host CTA */}
        <div
          className="mt-12 flex flex-col gap-6 rounded-3xl p-6 sm:p-9 lg:flex-row lg:items-center lg:justify-between lg:p-12"
          style={{
            backgroundColor: COLORS.surfaceSecondary,
            border: `1px solid ${COLORS.border}`,
          }}
        >
          <div className="max-w-2xl">
            <p
              className="text-xs font-semibold uppercase tracking-[0.15em]"
              style={{ color: COLORS.secondary }}
            >
              Make it happen
            </p>
            <h2
              className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl"
              style={{ color: COLORS.primary }}
            >
              Your kind of gathering, your kind of people.
            </h2>
            <p
              className="mt-3 text-sm leading-6 sm:text-base"
              style={{ color: COLORS.textSecondary }}
            >
              Start a Bite of your own. Pick a place, invite people, and bring
              everyone together over food.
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
