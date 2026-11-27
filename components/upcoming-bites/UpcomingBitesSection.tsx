
"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock,
  Loader2,
  MapPin,
  Users,
  Utensils,
  X,
   Wallet
} from "lucide-react";

import {
  publicBitesApi,
  type BiteRecord,
} from "@/app/api/bites.api";
import { paymentsApi } from "@/app/api/payments.api";

import { COLORS } from "@/lib/colors";
import BiteSearchBar from "./BiteSearchBar";

const categories = [
  "All Bites",
  "Picnic",
  "Potluck",
  "Coffee & Chat",
  "Foodie Meetup",
  "Outdoor Dining",
];

function getAuthToken() {
  if (typeof window === "undefined") return null;

  return (
    localStorage.getItem("accessToken") ||
    sessionStorage.getItem("accessToken")
  );
}

function formatDate(value: string) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "Date unavailable";

  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function formatTime(value: string) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "";

  return date.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function getCapacity(bite: BiteRecord) {
  return bite.maxParticipants || bite.capacity || 0;
}

function getBookedCount(bite: BiteRecord) {
  return bite._count?.bookings ?? 0;
}

function getRemainingSpots(bite: BiteRecord) {
  return Math.max(0, getCapacity(bite) - getBookedCount(bite));
}

export default function UpcomingBitesSection() {
  const router = useRouter();

  const [bites, setBites] = useState<BiteRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState("");

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Bites");
  const [sort, setSort] = useState("upcoming");
  const [country, setCountry] = useState("");
  const [city, setCity] = useState("");

  const [selectedBite, setSelectedBite] =
    useState<BiteRecord | null>(null);

  const [guestCount, setGuestCount] = useState("1");
  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingError, setBookingError] = useState("");
  const [bookingSuccess, setBookingSuccess] = useState(false);

  // =====================================================
  // FETCH PUBLIC BITES
  // =====================================================

  useEffect(() => {
    let active = true;

    async function fetchBites() {
      try {
        setLoading(true);
        setFetchError("");

        const response = await publicBitesApi.getAll({
          page: 1,
          limit: 100,
          status: "PUBLISHED",
          sortBy: "startDate",
          sortOrder: "asc",
        });

        if (!active) return;

        const publicRecords = response.data.filter(
          (bite) =>
            bite.isPublic &&
            bite.status === "PUBLISHED" &&
            new Date(bite.endDate).getTime() > Date.now()
        );

        setBites(publicRecords);
      } catch (error) {
        if (!active) return;

        setFetchError(
          error instanceof Error
            ? error.message
            : "Unable to load upcoming Bites."
        );
      } finally {
        if (active) setLoading(false);
      }
    }

    fetchBites();

    return () => {
      active = false;
    };
  }, []);

  // =====================================================
  // FILTER OPTIONS
  // =====================================================

  const countries = useMemo(
    () =>
      Array.from(
        new Set(bites.map((bite) => bite.country).filter(Boolean))
      ).sort(),
    [bites]
  );

  const cities = useMemo(
    () =>
      Array.from(
        new Set(
          bites
            .filter(
              (bite) => !country || bite.country === country
            )
            .map((bite) => bite.city)
            .filter(Boolean)
        )
      ).sort(),
    [bites, country]
  );

  // =====================================================
  // FILTER AND SORT
  // =====================================================

  const filteredBites = useMemo(() => {
    const term = search.trim().toLowerCase();

    let result = bites.filter((bite) => {
      const matchesSearch =
        !term ||
        bite.title.toLowerCase().includes(term) ||
        bite.description.toLowerCase().includes(term) ||
        bite.city.toLowerCase().includes(term) ||
        bite.country.toLowerCase().includes(term) ||
        bite.host?.fullName?.toLowerCase().includes(term) ||
        bite.venueName?.toLowerCase().includes(term) ||
        bite.address?.toLowerCase().includes(term);

      const matchesCategory =
        category === "All Bites" ||
        bite.category === category;

      const matchesCountry =
        !country || bite.country === country;

      const matchesCity =
        !city || bite.city === city;

      const hasSpace = getRemainingSpots(bite) > 0;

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
        (a, b) => getBookedCount(b) - getBookedCount(a)
      );
    } else if (sort === "spots") {
      result = [...result].sort(
        (a, b) =>
          getRemainingSpots(b) - getRemainingSpots(a)
      );
    } else {
      result = [...result].sort(
        (a, b) =>
          new Date(a.startDate).getTime() -
          new Date(b.startDate).getTime()
      );
    }

    return result;
  }, [bites, search, category, country, city, sort]);

  // =====================================================
  // FILTER ACTIONS
  // =====================================================

  function clearFilters() {
    setSearch("");
    setCategory("All Bites");
    setCountry("");
    setCity("");
    setSort("upcoming");
  }

  // =====================================================
  // BOOKING MODAL
  // =====================================================

  function openBooking(bite: BiteRecord) {
    setSelectedBite(bite);
    setGuestCount("1");
    setBookingError("");
    setBookingSuccess(false);
  }

  function closeBooking() {
    if (bookingLoading) return;

    setSelectedBite(null);
    setBookingError("");
    setBookingSuccess(false);
  }

  // =====================================================
  // CONFIRM BOOKING
  // =====================================================

 

async function handleBookingSubmit(
  event: React.FormEvent<HTMLFormElement>
) {
  event.preventDefault();

  if (!selectedBite) return;

  // 1. Check authentication
  const token = getAuthToken();

  if (!token) {
    router.push("/login");
    return;
  }

  // 2. Validate attendee count
  const count = Number(guestCount);
  const remaining = getRemainingSpots(selectedBite);

  if (
    !Number.isInteger(count) ||
    count < 1 ||
    count > remaining
  ) {
    setBookingError(
      "Please select a valid number of available spots."
    );
    return;
  }

  try {
    setBookingLoading(true);
    setBookingError("");

    // 3. Create booking or payment order through backend
    const order = await paymentsApi.createPaymentOrder(
      {
        biteId: selectedBite.id,
        guestCount: count,
      },
      token
    );

    // 4. FREE BOOKING — skip Razorpay
    if (order.paymentRequired === false) {
      setBookingSuccess(true);

      // Refresh Bites to update available spots
      try {
        const response = await publicBitesApi.getAll({
          page: 1,
          limit: 100,
          status: "PUBLISHED",
          sortBy: "startDate",
          sortOrder: "asc",
        });

        setBites(
          response.data.filter(
            (bite) =>
              bite.isPublic &&
              bite.status === "PUBLISHED" &&
              new Date(bite.endDate).getTime() > Date.now()
          )
        );
      } catch (refreshError) {
        console.error(
          "Unable to refresh Bites:",
          refreshError
        );
      }

      setBookingLoading(false);
      return;
    }

    // 5. PAID BOOKING — open Razorpay Checkout
    await paymentsApi.openCheckout({
      order: order.order,
      key: order.keyId,
      customer: order.customer,
      description: `Join ${selectedBite.title}`,

      onSuccess: async (paymentResponse) => {
        try {
          // Verify payment with backend
          await paymentsApi.verifyPayment(
            paymentResponse,
            token
          );

          // Show success only after backend verification
          setBookingSuccess(true);

          // Refresh Bites to update available spots
          const response = await publicBitesApi.getAll({
            page: 1,
            limit: 100,
            status: "PUBLISHED",
            sortBy: "startDate",
            sortOrder: "asc",
          });

          setBites(
            response.data.filter(
              (bite) =>
                bite.isPublic &&
                bite.status === "PUBLISHED" &&
                new Date(bite.endDate).getTime() > Date.now()
            )
          );
        } catch (error) {
          setBookingError(
            error instanceof Error
              ? error.message
              : "Payment verification failed. Please contact support."
          );
        } finally {
          setBookingLoading(false);
        }
      },

      onFailure: (response) => {
        const orderId = response.error.metadata?.order_id;

        if (orderId) {
          void paymentsApi
            .reportPaymentFailure(orderId, token)
            .catch(console.error);
        }

        setBookingError(
          response.error.description ||
            "Payment failed. Please try again."
        );

        setBookingLoading(false);
      },

      onDismiss: () => {
        // Do not mark payment failed just because Checkout was closed.
        setBookingLoading(false);
      },
    });
  } catch (error) {
    setBookingError(
      error instanceof Error
        ? error.message
        : "Unable to initiate booking. Please try again."
    );

    setBookingLoading(false);
  }
}



  // =====================================================
  // RENDER
  // =====================================================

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

      {/* Search and filters */}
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
      {!loading && !fetchError && (
        <p
          className="mt-5 text-sm"
          style={{ color: COLORS.textSecondary }}
        >
          <strong style={{ color: COLORS.text }}>
            {filteredBites.length}
          </strong>{" "}
          upcoming gatherings
        </p>
      )}

      {/* Loading */}
      {loading && (
        <div
          className="mt-8 flex flex-col items-center justify-center rounded-2xl border py-16"
          style={{
            backgroundColor: COLORS.surface,
            borderColor: COLORS.border,
          }}
        >
          <Loader2
            size={30}
            className="animate-spin"
            color={COLORS.primary}
          />
          <p
            className="mt-4 text-sm"
            style={{ color: COLORS.textSecondary }}
          >
            Finding upcoming Bites...
          </p>
        </div>
      )}

      {/* API error */}
      {!loading && fetchError && (
        <div
          className="mt-8 rounded-2xl border px-5 py-12 text-center"
          style={{
            backgroundColor: COLORS.surface,
            borderColor: COLORS.border,
          }}
        >
          <p className="font-semibold">
            Unable to load Bites
          </p>

          <p
            className="mt-2 text-sm"
            style={{ color: COLORS.textSecondary }}
          >
            {fetchError}
          </p>

          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-5 rounded-xl px-5 py-3 text-sm font-semibold"
            style={{
              backgroundColor: COLORS.primary,
              color: COLORS.textInverse,
            }}
          >
            Try again
          </button>
        </div>
      )}

      {/* Bite cards */}
      {!loading && !fetchError && filteredBites.length > 0 && (
        <div className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {filteredBites.map((bite) => {
            const remaining = getRemainingSpots(bite);

            return (
              <article
                key={bite.id}
                className="group overflow-hidden rounded-2xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                style={{
                  backgroundColor: COLORS.surface,
                  borderColor: COLORS.borderLight,
                }}
              >
                {/* Cover image */}
                <div className="relative aspect-[5/3] overflow-hidden">
                  {bite.coverImage ? (
                    <Image
                      src={bite.coverImage}
                      alt={bite.title}
                      fill
                      unoptimized
                      sizes="(max-width: 639px) 100vw, (max-width: 1279px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div
                      className="flex h-full items-center justify-center"
                      style={{
                        backgroundColor: COLORS.primaryLight,
                      }}
                    >
                      <Utensils
                        size={42}
                        color={COLORS.primary}
                      />
                    </div>
                  )}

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
                </div>

                {/* Card content */}
                <div className="p-5 sm:p-6">
                  <h3 className="text-lg font-semibold tracking-tight">
                    {bite.title}
                  </h3>

                  <p
                    className="mt-2 line-clamp-2 text-sm leading-6"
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

                      <span>{formatDate(bite.startDate)}</span>

                      <span style={{ color: COLORS.textMuted }}>
                        ·
                      </span>

                      <Clock
                        size={15}
                        color={COLORS.primary}
                        className="shrink-0"
                      />

                      <span>{formatTime(bite.startDate)}</span>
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

                      <span>
                        {bite.venueName
                          ? `${bite.venueName}, `
                          : ""}
                        {bite.city}, {bite.country}
                      </span>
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

                      <span>
                        Hosted by {bite.host?.fullName || "BYOBite host"}
                      </span>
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

                      <span>
                        {remaining}{" "}
                        {remaining === 1 ? "spot" : "spots"} remaining
                      </span>
                    </div>
                  </div>


<div
  className="flex items-center gap-2"
  style={{ color: COLORS.textSecondary }}
>
  <Wallet
    size={16}
    color={COLORS.primary}
    className="shrink-0"
  />


<span>
  {bite.price === 0
    ? "Free"
    : `${new Intl.NumberFormat("en", {
        style: "currency",
        currency: bite.currency || "INR",
      }).format(bite.price / 100)} per guest`}
</span>

</div>


                  {bite.requirements && (
                    <div
                      className="mt-5 rounded-xl px-3 py-2.5 text-xs leading-5"
                      style={{
                        backgroundColor: COLORS.primaryLight,
                        color: COLORS.primary,
                      }}
                    >
                      {bite.requirements}
                    </div>
                  )}

                  <div
                    className="mt-5 border-t pt-4"
                    style={{ borderColor: COLORS.borderLight }}
                  >
                    <button
                      type="button"
                      onClick={() => openBooking(bite)}
                      className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-opacity hover:opacity-85"
                      style={{
                        backgroundColor: COLORS.primary,
                        color: COLORS.textInverse,
                      }}
                    >
                      Join this Bite
                      <ArrowRight size={16} />
                    </button>

                    <p
                      className="mt-2 text-center text-xs"
                      style={{ color: COLORS.textMuted }}
                    >
                      Hosted by {bite.host?.fullName || "BYOBite host"}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Empty state */}
      {!loading && !fetchError && filteredBites.length === 0 && (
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

      {/* Booking modal */}
      {selectedBite && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/60 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeBooking();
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
              onClick={closeBooking}
              disabled={bookingLoading}
              aria-label="Close booking"
              className="absolute right-4 top-4 z-10 rounded-full p-2 transition-opacity hover:opacity-70"
              style={{
                backgroundColor: COLORS.surfaceSecondary,
              }}
            >
              <X size={18} />
            </button>

            {/* Success */}
            {bookingSuccess ? (
              <div className="px-6 py-12 text-center sm:px-8">
                <CheckCircle2
                  size={54}
                  className="mx-auto"
                  color={COLORS.success}
                />

                <h3
                  id="join-bite-title"
                  className="mt-4 text-2xl font-semibold"
                >
                  You're booked!
                </h3>

                <p
                  className="mt-3 text-sm leading-6"
                  style={{ color: COLORS.textSecondary }}
                >
                  Your booking for{" "}
                  <strong>{selectedBite.title}</strong> has been
                  confirmed for {guestCount}{" "}
                  {Number(guestCount) === 1 ? "person" : "people"}.
                </p>

                <button
                  type="button"
                  onClick={closeBooking}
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
                {/* Modal header */}
                <div className="relative h-44 overflow-hidden sm:h-52">
                  {selectedBite.coverImage ? (
                    <Image
                      src={selectedBite.coverImage}
                      alt={selectedBite.title}
                      fill
                      unoptimized
                      sizes="(max-width: 640px) 100vw, 512px"
                      className="object-cover"
                    />
                  ) : (
                    <div
                      className="flex h-full items-center justify-center"
                      style={{
                        backgroundColor: COLORS.primaryLight,
                      }}
                    >
                      <Utensils
                        size={42}
                        color={COLORS.primary}
                      />
                    </div>
                  )}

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
                  {/* Bite summary */}
                  <div
                    className="grid gap-3 rounded-2xl p-4 text-sm sm:grid-cols-2"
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
                        {formatDate(selectedBite.startDate)}
                        {" · "}
                        {formatTime(selectedBite.startDate)}
                      </span>
                    </div>

                    <div className="flex items-start gap-2">
                      <MapPin
                        size={17}
                        className="mt-0.5 shrink-0"
                        color={COLORS.primary}
                      />
                      <span>
                        {selectedBite.venueName
                          ? `${selectedBite.venueName}, `
                          : ""}
                        {selectedBite.city}, {selectedBite.country}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 sm:col-span-2">
                      <Users
                        size={17}
                        className="shrink-0"
                        color={COLORS.primary}
                      />
                      <span>
                        {getRemainingSpots(selectedBite)} spots available
                        {" · "}Hosted by{" "}
                        {selectedBite.host?.fullName || "BYOBite host"}
                      </span>
                    </div>
                  </div>

                  <div className="mt-6">
                    <h4 className="text-lg font-semibold">
                      Confirm your spot
                    </h4>

                    <p
                      className="mt-1 text-sm leading-5"
                      style={{ color: COLORS.textSecondary }}
                    >
                      Your BYOBite account details will be used
                      automatically. Just choose how many people
                      are attending.
                    </p>
                  </div>

                  <form
                    onSubmit={handleBookingSubmit}
                    className="mt-5 space-y-5"
                  >
                    {/* Guest count */}
                    <div>
                      <label
                        htmlFor="join-attendees"
                        className="mb-2 block text-sm font-medium"
                      >
                        Number of people
                      </label>

                      <select
                        id="join-attendees"
                        name="guestCount"
                        value={guestCount}
                        onChange={(event) =>
                          setGuestCount(event.target.value)
                        }
                        disabled={bookingLoading}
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
                              getRemainingSpots(selectedBite)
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
                        className="mt-2 text-xs"
                        style={{ color: COLORS.textMuted }}
                      >
                        Includes you. Only reserve spots for people
                        who plan to attend.
                      </p>
                    </div>

                    {/* Booking error */}
                    {bookingError && (
                      <p
                        role="alert"
                        className="rounded-xl px-3 py-3 text-sm"
                        style={{
                          backgroundColor: COLORS.errorLight,
                          color: COLORS.error,
                        }}
                      >
                        {bookingError}
                      </p>
                    )}

                    {/* Submit */}
                    <button
                      type="submit"
                      disabled={bookingLoading}
                      className="flex w-full items-center justify-center gap-2 rounded-xl cursor-pointer px-4 py-3.5 text-sm font-semibold transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
                      style={{
                        backgroundColor: COLORS.primary,
                        color: COLORS.textInverse,
                      }}
                    >
                      {bookingLoading ? (
                        <>
                          <Loader2
                            size={17}
                            className="animate-spin"
                          />
                          Confirming booking...
                        </>
                      ) : (
                        <>
                          Confirm Booking
                          <ArrowRight size={16} />
                        </>
                      )}
                    </button>

                    <p
                      className="text-center text-xs leading-5"
                      style={{ color: COLORS.textMuted }}
                    >
                      By confirming, you agree to respect the host
                      and other attendees.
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
