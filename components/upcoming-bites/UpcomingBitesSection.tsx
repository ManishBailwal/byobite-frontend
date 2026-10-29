
"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Users,
  Utensils,
  X,
} from "lucide-react";

import { COLORS } from "@/lib/colors";
import BiteSearchBar from "./BiteSearchBar";
import { bites } from "@/data/bites";

const categories = [
  "All Bites",
  "Picnic",
  "Potluck",
  "Coffee & Chat",
  "Foodie Meetup",
  "Outdoor Dining",
];

function formatDate(date: string) {
  return new Date(`${date}T12:00:00`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
  });
}

export default function UpcomingBitesSection() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Bites");
  const [sort, setSort] = useState("upcoming");
  const [country, setCountry] = useState("");
  const [city, setCity] = useState("");

  const [joinedBites, setJoinedBites] = useState<string[]>([]);
  const [selectedBite, setSelectedBite] =
    useState<(typeof bites)[number] | null>(null);
  const [joinSuccess, setJoinSuccess] = useState(false);
  const [joinError, setJoinError] = useState("");

  const [joinForm, setJoinForm] = useState({
    name: "",
    email: "",
    phone: "",
    attendees: "1",
    message: "",
  });

  // Countries available in the current Bite dataset.
  const countries = useMemo(
    () =>
      Array.from(
        new Set(bites.map((bite) => bite.country))
      ).sort(),
    []
  );

  // Show all cities when no country is selected.
  // When a country is selected, show only its cities.
  const cities = useMemo(
    () =>
      Array.from(
        new Set(
          bites
            .filter(
              (bite) =>
                !country || bite.country === country
            )
            .map((bite) => bite.city)
        )
      ).sort(),
    [country]
  );

  const filteredBites = useMemo(() => {
    let result = bites.filter((bite) => {
      const term = search.trim().toLowerCase();

      const matchesSearch =
        !term ||
        bite.title.toLowerCase().includes(term) ||
        bite.location.toLowerCase().includes(term) ||
        bite.host.toLowerCase().includes(term) ||
        bite.description.toLowerCase().includes(term) ||
        bite.city.toLowerCase().includes(term) ||
        bite.country.toLowerCase().includes(term);

      const matchesCategory =
        category === "All Bites" ||
        bite.category === category;

      const matchesCountry =
        !country || bite.country === country;

      const matchesCity =
        !city || bite.city === city;

      const hasSpace =
        bite.attendees < bite.capacity;

      return (
        matchesSearch &&
        matchesCategory &&
        matchesCountry &&
        matchesCity &&
        hasSpace
      );
    });

    if (sort === "popular") {
      result = [...result].sort(
        (a, b) =>
          b.attendees / b.capacity -
          a.attendees / a.capacity
      );
    } else if (sort === "spots") {
      result = [...result].sort(
        (a, b) =>
          b.capacity -
          b.attendees -
          (a.capacity - a.attendees)
      );
    } else {
      result = [...result].sort((a, b) =>
        a.date.localeCompare(b.date)
      );
    }

    return result;
  }, [search, category, sort, country, city]);

  function clearFilters() {
    setSearch("");
    setCategory("All Bites");
    setCountry("");
    setCity("");
    setSort("upcoming");
  }

  function openJoinForm(bite: (typeof bites)[number]) {
    if (joinedBites.includes(bite.id)) return;

    setSelectedBite(bite);
    setJoinSuccess(false);
    setJoinError("");

    setJoinForm({
      name: "",
      email: "",
      phone: "",
      attendees: "1",
      message: "",
    });
  }

  function closeJoinForm() {
    setSelectedBite(null);
    setJoinSuccess(false);
    setJoinError("");
  }

  function handleJoinSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (!selectedBite) return;

    const attendeeCount = Number(joinForm.attendees);
    const remaining =
      selectedBite.capacity - selectedBite.attendees;

    if (
      !joinForm.name.trim() ||
      !joinForm.email.trim()
    ) {
      setJoinError(
        "Please enter your name and email address."
      );
      return;
    }

    if (
      !Number.isInteger(attendeeCount) ||
      attendeeCount < 1 ||
      attendeeCount > remaining
    ) {
      setJoinError(
        "The number of attendees exceeds the available spots."
      );
      return;
    }

    // Demo only: connect this handler to your backend API
    // to save registrations and reserve actual spots.
    setJoinedBites((current) =>
      current.includes(selectedBite.id)
        ? current
        : [...current, selectedBite.id]
    );

    setJoinError("");
    setJoinSuccess(true);
  }

  return (
    <section
      id="upcoming-bites"
      className="mx-auto max-w-[1440px] px-5 pb-16 pt-8 sm:px-8 lg:px-12 lg:pb-24"
    >
      {/* Section heading */}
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

        <p
          className="mt-2 text-sm"
          style={{ color: COLORS.textSecondary }}
        >
          Small gatherings, good food, and new connections.
        </p>
      </div>

      {/* Search, country, city, and sorting */}
      <BiteSearchBar
        search={search}
        onSearchChange={setSearch}
        sort={sort}
        onSortChange={setSort}
        country={country}
        onCountryChange={(value) => {
          setCountry(value);
          setCity("");
        }}
        city={city}
        onCityChange={setCity}
        countries={countries}
        cities={cities}
      />

      {/* Category filters */}
      <div className="mt-7 flex gap-2 overflow-x-auto pb-2">
        {categories.map((item) => {
          const active = category === item;

          return (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              className="shrink-0 rounded-full border px-4 py-2.5 text-sm font-medium transition-colors"
              style={{
                backgroundColor: active
                  ? COLORS.primary
                  : COLORS.surface,
                color: active
                  ? COLORS.textInverse
                  : COLORS.textSecondary,
                borderColor: active
                  ? COLORS.primary
                  : COLORS.border,
              }}
            >
              {item}
            </button>
          );
        })}
      </div>

      {/* Results count */}
      <p
        className="mt-5 text-sm"
        style={{ color: COLORS.textSecondary }}
      >
        <strong style={{ color: COLORS.text }}>
          {filteredBites.length}
        </strong>{" "}
        upcoming gatherings
      </p>

      {/* Bite cards */}
      {filteredBites.length > 0 ? (
        <div className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {filteredBites.map((bite) => {
            const joined = joinedBites.includes(bite.id);
            const remaining =
              bite.capacity - bite.attendees;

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
                    <div className="flex flex-wrap items-center gap-2">
                      <CalendarDays
                        size={16}
                        color={COLORS.primary}
                        className="shrink-0"
                      />
                      <span>{formatDate(bite.date)}</span>
                      <span style={{ color: COLORS.textMuted }}>
                        ·
                      </span>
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
                      <span style={{ color: COLORS.textMuted }}>
                        ·
                      </span>
                      {remaining}{" "}
                      {remaining === 1 ? "spot" : "spots"} left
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
                      type="button"
                      onClick={() => openJoinForm(bite)}
                      aria-pressed={joined}
                      disabled={joined}
                      className="flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-opacity hover:opacity-85 disabled:cursor-default"
                      style={{
                        backgroundColor: joined
                          ? COLORS.primaryLight
                          : COLORS.primary,
                        color: joined
                          ? COLORS.primary
                          : COLORS.textInverse,
                      }}
                    >
                      {joined ? "Joined ✓" : "Join this Bite"}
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
            type="button"
            onClick={clearFilters}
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
            Start a Bite of your own. Pick a suitable place, invite
            people, and bring everyone together over food.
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

      {/* Join Bite popup */}
      {selectedBite && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/60 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeJoinForm();
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="join-bite-title"
            className="relative my-auto max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-3xl border shadow-2xl"
            style={{
              backgroundColor: COLORS.surface,
              borderColor: COLORS.border,
              color: COLORS.text,
            }}
          >
            <button
              type="button"
              onClick={closeJoinForm}
              aria-label="Close join form"
              className="absolute right-4 top-4 z-10 rounded-full p-2 transition-opacity hover:opacity-70"
              style={{
                backgroundColor: COLORS.surfaceSecondary,
              }}
            >
              <X size={18} />
            </button>

            {joinSuccess ? (
              <div className="px-6 py-10 text-center sm:px-8">
                <CheckCircle2
                  size={52}
                  className="mx-auto"
                  color={COLORS.success}
                />

                <h3
                  id="join-bite-title"
                  className="mt-4 text-2xl font-semibold"
                >
                  You're on the list!
                </h3>

                <p
                  className="mt-3 text-sm leading-6"
                  style={{ color: COLORS.textSecondary }}
                >
                  Your interest in{" "}
                  <strong>{selectedBite.title}</strong> has been
                  recorded in this demo. You'll receive a confirmation
                  message on WhatsApp with the gathering details.
                </p>

                <button
                  type="button"
                  onClick={closeJoinForm}
                  className="mt-7 w-full rounded-xl px-4 py-3 text-sm font-semibold"
                  style={{
                    backgroundColor: COLORS.primary,
                    color: COLORS.textInverse,
                  }}
                >
                  Done
                </button>
              </div>
            ) : (
              <>
                <div className="relative h-44 overflow-hidden sm:h-52">
                  <Image
                    src={selectedBite.image}
                    alt={selectedBite.title}
                    fill
                    sizes="(max-width: 640px) 100vw, 512px"
                    className="object-cover"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                  <div className="absolute bottom-4 left-5 right-5 text-white">
                    <span className="inline-flex rounded-full bg-white/20 px-3 py-1 text-xs font-semibold backdrop-blur">
                      {selectedBite.category}
                    </span>

                    <h3
                      id="join-bite-title"
                      className="mt-2 pr-8 text-xl font-semibold sm:text-2xl"
                    >
                      Join the Bite
                    </h3>

                    <p className="mt-1 text-sm text-white/90">
                      {selectedBite.title}
                    </p>
                  </div>
                </div>

                <div className="p-5 sm:p-7">
                  <div
                    className="mb-5 grid gap-3 rounded-2xl p-4 text-sm sm:grid-cols-2"
                    style={{
                      backgroundColor: COLORS.surfaceSecondary,
                    }}
                  >
                    <div className="flex items-start gap-2">
                      <CalendarDays
                        size={17}
                        className="mt-0.5 shrink-0"
                        color={COLORS.primary}
                      />
                      <span>
                        {formatDate(selectedBite.date)} ·{" "}
                        {selectedBite.time}
                      </span>
                    </div>

                    <div className="flex items-start gap-2">
                      <MapPin
                        size={17}
                        className="mt-0.5 shrink-0"
                        color={COLORS.primary}
                      />
                      <span>{selectedBite.location}</span>
                    </div>

                    <div className="flex items-center gap-2 sm:col-span-2">
                      <Users
                        size={17}
                        className="shrink-0"
                        color={COLORS.primary}
                      />
                      <span>
                        {selectedBite.capacity -
                          selectedBite.attendees}{" "}
                        spots available · Hosted by{" "}
                        {selectedBite.host}
                      </span>
                    </div>
                  </div>

                  <h4 className="text-lg font-semibold">
                    A little about you
                  </h4>

                  <p
                    className="mt-1 text-sm leading-5"
                    style={{ color: COLORS.textSecondary }}
                  >
                    Share your details with the host so they can
                    plan for your visit.
                  </p>

                  <form
                    onSubmit={handleJoinSubmit}
                    className="mt-5 space-y-4"
                  >
                    <div>
                      <label
                        htmlFor="join-name"
                        className="mb-1.5 block text-sm font-medium"
                      >
                        Full name{" "}
                        <span style={{ color: COLORS.primary }}>*</span>
                      </label>

                      <input
                        id="join-name"
                        name="name"
                        autoComplete="name"
                        required
                        maxLength={100}
                        value={joinForm.name}
                        onChange={(event) =>
                          setJoinForm({
                            ...joinForm,
                            name: event.target.value,
                          })
                        }
                        placeholder="Enter your full name"
                        className="w-full rounded-xl border px-4 py-3 text-sm outline-none focus:ring-2"
                        style={{
                          backgroundColor: COLORS.surface,
                          borderColor: COLORS.border,
                          color: COLORS.text,
                        }}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="join-email"
                        className="mb-1.5 flex items-center gap-2 text-sm font-medium"
                      >
                        <Mail size={15} color={COLORS.primary} />
                        Email address{" "}
                        <span style={{ color: COLORS.primary }}>*</span>
                      </label>

                      <input
                        id="join-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        maxLength={254}
                        value={joinForm.email}
                        onChange={(event) =>
                          setJoinForm({
                            ...joinForm,
                            email: event.target.value,
                          })
                        }
                        placeholder="you@example.com"
                        className="w-full rounded-xl border px-4 py-3 text-sm outline-none focus:ring-2"
                        style={{
                          backgroundColor: COLORS.surface,
                          borderColor: COLORS.border,
                          color: COLORS.text,
                        }}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="join-phone"
                        className="mb-1.5 flex items-center gap-2 text-sm font-medium"
                      >
                        <Phone size={15} color={COLORS.primary} />
                        Phone number{" "}
                        <span
                          className="font-normal"
                          style={{ color: COLORS.textMuted }}
                        >
                          (optional)
                        </span>
                      </label>

                      <input
                        id="join-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        maxLength={30}
                        value={joinForm.phone}
                        onChange={(event) =>
                          setJoinForm({
                            ...joinForm,
                            phone: event.target.value,
                          })
                        }
                        placeholder="Your contact number"
                        className="w-full rounded-xl border px-4 py-3 text-sm outline-none focus:ring-2"
                        style={{
                          backgroundColor: COLORS.surface,
                          borderColor: COLORS.border,
                          color: COLORS.text,
                        }}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="join-attendees"
                        className="mb-1.5 block text-sm font-medium"
                      >
                        Number of people{" "}
                        <span style={{ color: COLORS.primary }}>*</span>
                      </label>

                      <select
                        id="join-attendees"
                        name="attendees"
                        value={joinForm.attendees}
                        onChange={(event) =>
                          setJoinForm({
                            ...joinForm,
                            attendees: event.target.value,
                          })
                        }
                        className="w-full rounded-xl border px-4 py-3 text-sm outline-none focus:ring-2"
                        style={{
                          backgroundColor: COLORS.surface,
                          borderColor: COLORS.border,
                          color: COLORS.text,
                        }}
                      >
                        {Array.from(
                          {
                            length: Math.min(
                              4,
                              selectedBite.capacity -
                                selectedBite.attendees
                            ),
                          },
                          (_, index) => index + 1
                        ).map((count) => (
                          <option key={count} value={String(count)}>
                            {count}{" "}
                            {count === 1
                              ? "person (just me)"
                              : "people"}
                          </option>
                        ))}
                      </select>

                      <p
                        className="mt-1.5 text-xs"
                        style={{ color: COLORS.textMuted }}
                      >
                        Includes you. Only reserve spots for people
                        who plan to attend.
                      </p>
                    </div>

                    <div>
                      <label
                        htmlFor="join-message"
                        className="mb-1.5 flex items-center gap-2 text-sm font-medium"
                      >
                        <MessageSquare
                          size={15}
                          color={COLORS.primary}
                        />
                        Message to the host{" "}
                        <span
                          className="font-normal"
                          style={{ color: COLORS.textMuted }}
                        >
                          (optional)
                        </span>
                      </label>

                      <textarea
                        id="join-message"
                        name="message"
                        rows={3}
                        maxLength={500}
                        value={joinForm.message}
                        onChange={(event) =>
                          setJoinForm({
                            ...joinForm,
                            message: event.target.value,
                          })
                        }
                        placeholder="Anything you'd like the host to know?"
                        className="w-full resize-y rounded-xl border px-4 py-3 text-sm outline-none focus:ring-2"
                        style={{
                          backgroundColor: COLORS.surface,
                          borderColor: COLORS.border,
                          color: COLORS.text,
                        }}
                      />
                    </div>

                    {joinError && (
                      <p
                        role="alert"
                        className="rounded-xl px-3 py-2 text-sm"
                        style={{
                          backgroundColor: COLORS.surfaceSecondary,
                          color: COLORS.primary,
                        }}
                      >
                        {joinError}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3.5 text-sm font-semibold transition-opacity hover:opacity-90"
                      style={{
                        backgroundColor: COLORS.primary,
                        color: COLORS.textInverse,
                      }}
                    >
                      Confirm &amp; Join · {selectedBite.price}
                      <ArrowRight size={16} />
                    </button>

                    <p
                      className="text-center text-xs leading-5"
                      style={{ color: COLORS.textMuted }}
                    >
                      Please respect the host and other attendees.
                      Your details should only be shared with people
                      who need them to coordinate this Bite.
                    </p>
                  </form>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
