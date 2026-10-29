
"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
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
import { bites } from "@/data/bites";

type Bite = (typeof bites)[number];

function formatDate(date: string) {
  return new Date(`${date}T12:00:00`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
  });
}

export default function FeaturedBites() {
  const [selectedBite, setSelectedBite] = useState<Bite | null>(null);
  const [joinedBites, setJoinedBites] = useState<string[]>([]);
  const [joinSuccess, setJoinSuccess] = useState(false);
  const [joinError, setJoinError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [joinForm, setJoinForm] = useState({
    name: "",
    email: "",
    phone: "",
    attendees: "1",
    message: "",
  });

  // Show featured bites first, then fill any remaining slots.
  // The homepage always displays a maximum of four bites.
  const featuredBites = [
    ...bites.filter((bite) => bite.featured),
    ...bites.filter((bite) => !bite.featured),
  ]
    .filter((bite, index, array) =>
      array.findIndex((item) => item.id === bite.id) === index
    )
    .slice(0, 4);

  function openJoinForm(bite: Bite) {
    if (joinedBites.includes(bite.id)) return;

    setSelectedBite(bite);
    setJoinSuccess(false);
    setJoinError("");
    setIsSubmitting(false);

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
    setIsSubmitting(false);
  }

  function handleJoinSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!selectedBite || isSubmitting) return;

    const attendeeCount = Number(joinForm.attendees);
    const remaining =
      selectedBite.capacity - selectedBite.attendees;

    if (!joinForm.name.trim() || !joinForm.email.trim()) {
      setJoinError("Please enter your name and email address.");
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

    // Demo behavior only.
    // Replace this section with your registration API call
    // before treating the registration as a real reservation.
    setIsSubmitting(true);

    setJoinedBites((current) =>
      current.includes(selectedBite.id)
        ? current
        : [...current, selectedBite.id]
    );

    setJoinError("");
    setJoinSuccess(true);
    setIsSubmitting(false);
  }

  return (
    <section
      id="featured-bites"
      className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20"
    >
      {/* Section heading */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p
            className="text-xs font-semibold uppercase tracking-[0.16em]"
            style={{ color: COLORS.secondary }}
          >
            Find new friends
          </p>

          <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
            Featured Bites
          </h2>

          <p
            className="mt-2 max-w-xl text-sm leading-6 sm:text-base"
            style={{ color: COLORS.textSecondary }}
          >
            Discover upcoming gatherings, meet new people, and share
            a memorable meal together.
          </p>
        </div>

        <Link
          href="/join-a-bite"
          className="inline-flex w-fit shrink-0 items-center gap-2 text-sm font-semibold transition-opacity hover:opacity-70"
          style={{ color: COLORS.primary }}
        >
          View All Bites
          <ArrowRight size={17} />
        </Link>
      </div>

      {/* Four bite cards */}
      {featuredBites.length > 0 ? (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {featuredBites.map((bite) => {
            const joined = joinedBites.includes(bite.id);
            const remaining = Math.max(
              0,
              bite.capacity - bite.attendees
            );

            return (
              <article
                key={bite.id}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                style={{
                  backgroundColor: COLORS.surface,
                  borderColor: COLORS.borderLight,
                }}
              >
                {/* Image */}
                <div className="relative aspect-[5/3] overflow-hidden">
                  <Image
                    src={bite.image}
                    alt={bite.title}
                    fill
                    sizes="(max-width: 639px) 100vw, (max-width: 1279px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  <span
                    className="absolute left-3 top-3 rounded-full px-3 py-1.5 text-xs font-semibold"
                    style={{
                      backgroundColor: COLORS.surface,
                      color: COLORS.primary,
                    }}
                  >
                    {bite.category}
                  </span>

                  {bite.featured && (
                    <span
                      className="absolute right-3 top-3 rounded-full px-3 py-1.5 text-xs font-semibold"
                      style={{
                        backgroundColor: COLORS.accent,
                        color: COLORS.primary,
                      }}
                    >
                      Featured
                    </span>
                  )}
                </div>

                {/* Card details */}
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-lg font-semibold tracking-tight">
                      {bite.title}
                    </h3>

                    <span
                      className="shrink-0 rounded-lg px-2 py-1.5 text-xs font-semibold"
                      style={{
                        backgroundColor: COLORS.successLight,
                        color: COLORS.success,
                      }}
                    >
                      {bite.price}
                    </span>
                  </div>

                  <p
                    className="mt-2 line-clamp-3 text-sm leading-6"
                    style={{ color: COLORS.textSecondary }}
                  >
                    {bite.description}
                  </p>

                  <div className="mt-4 space-y-3 text-sm">
                    <div className="flex items-center gap-2">
                      <CalendarDays
                        size={16}
                        className="shrink-0"
                        color={COLORS.primary}
                      />
                      <span>{formatDate(bite.date)}</span>
                      <span style={{ color: COLORS.textMuted }}>·</span>
                      <Clock
                        size={15}
                        className="shrink-0"
                        color={COLORS.primary}
                      />
                      <span>{bite.time}</span>
                    </div>

                    <div
                      className="flex items-start gap-2"
                      style={{ color: COLORS.textSecondary }}
                    >
                      <MapPin
                        size={16}
                        className="mt-0.5 shrink-0"
                        color={COLORS.primary}
                      />
                      <span>{bite.location}</span>
                    </div>

                    <div
                      className="flex items-start gap-2"
                      style={{ color: COLORS.textSecondary }}
                    >
                      <Users
                        size={16}
                        className="mt-0.5 shrink-0"
                        color={COLORS.primary}
                      />
                      <span>
                        Hosted by {bite.host}
                        <span className="block mt-1">
                          {remaining}{" "}
                          {remaining === 1 ? "spot" : "spots"} left
                        </span>
                      </span>
                    </div>
                  </div>

                  <div
                    className="mt-5 flex items-start gap-2 rounded-xl px-3 py-2.5 text-xs font-medium"
                    style={{
                      backgroundColor: COLORS.primaryLight,
                      color: COLORS.primary,
                    }}
                  >
                    <Utensils size={15} className="shrink-0" />
                    <span>{bite.food}</span>
                  </div>

                  {/* Join button opens the registration popup */}
                  <div
                    className="mt-auto border-t pt-4"
                    style={{
                      borderColor: COLORS.borderLight,
                      marginTop: "20px",
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => openJoinForm(bite)}
                      disabled={joined || remaining === 0}
                      aria-pressed={joined}
                      className="flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-opacity hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-70"
                      style={{
                        backgroundColor:
                          joined || remaining === 0
                            ? COLORS.primaryLight
                            : COLORS.primary,
                        color:
                          joined || remaining === 0
                            ? COLORS.primary
                            : COLORS.textInverse,
                      }}
                    >
                      {joined
                        ? "Joined ✓"
                        : remaining === 0
                          ? "Fully booked"
                          : "Join this Bite"}

                      {!joined && remaining > 0 && (
                        <ArrowRight size={16} />
                      )}
                    </button>

                    <p
                      className="mt-2 text-center text-xs"
                      style={{ color: COLORS.textMuted }}
                    >
                      Hosted by {bite.host}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div
          className="mt-8 rounded-2xl border px-5 py-12 text-center"
          style={{
            backgroundColor: COLORS.surface,
            borderColor: COLORS.border,
          }}
        >
          <Users
            size={32}
            className="mx-auto"
            color={COLORS.textMuted}
          />

          <h3 className="mt-4 text-lg font-semibold">
            New Bites are coming soon
          </h3>

          <p
            className="mt-2 text-sm"
            style={{ color: COLORS.textSecondary }}
          >
            Check back soon to discover your next gathering.
          </p>
        </div>
      )}

      {/* View all link below the cards on smaller screens */}
      <div className="mt-7 flex justify-center sm:hidden">
        <Link
          href="/join-a-bite"
          className="inline-flex items-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold"
          style={{
            borderColor: COLORS.border,
            color: COLORS.primary,
          }}
        >
          Explore All Bites
          <ArrowRight size={16} />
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

            {/* Success state */}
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
                  recorded in this demo. Your registration has not
                  been sent to the host yet.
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
                {/* Popup banner */}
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
                  {/* Gathering information */}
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
                        {Math.max(
                          0,
                          selectedBite.capacity -
                            selectedBite.attendees
                        )}{" "}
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

                  {/* Registration form */}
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
                        <span style={{ color: COLORS.primary }}>
                          *
                        </span>
                      </label>

                      <input
                        id="join-name"
                        name="name"
                        autoComplete="name"
                        required
                        maxLength={100}
                        value={joinForm.name}
                        onChange={(event) =>
                          setJoinForm((current) => ({
                            ...current,
                            name: event.target.value,
                          }))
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
                        <span style={{ color: COLORS.primary }}>
                          *
                        </span>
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
                          setJoinForm((current) => ({
                            ...current,
                            email: event.target.value,
                          }))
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
                          setJoinForm((current) => ({
                            ...current,
                            phone: event.target.value,
                          }))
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
                        <span style={{ color: COLORS.primary }}>
                          *
                        </span>
                      </label>

                      <select
                        id="join-attendees"
                        name="attendees"
                        value={joinForm.attendees}
                        onChange={(event) =>
                          setJoinForm((current) => ({
                            ...current,
                            attendees: event.target.value,
                          }))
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
                              Math.max(
                                0,
                                selectedBite.capacity -
                                  selectedBite.attendees
                              )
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
                          setJoinForm((current) => ({
                            ...current,
                            message: event.target.value,
                          }))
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
                      disabled={isSubmitting}
                      className="flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3.5 text-sm font-semibold transition-opacity hover:opacity-90 disabled:opacity-60"
                      style={{
                        backgroundColor: COLORS.primary,
                        color: COLORS.textInverse,
                      }}
                    >
                      {isSubmitting
                        ? "Submitting..."
                        : `Confirm & Join · ${selectedBite.price}`}
                      {!isSubmitting && <ArrowRight size={16} />}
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
