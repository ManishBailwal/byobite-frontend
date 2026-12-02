
"use client";

import { Suspense, useCallback, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  CalendarDays,
  Clock3,
  MapPin,
  Users,
  UserRound,
  Phone,
  Mail,
  CreditCard,
  RefreshCw,
  AlertCircle,
  UtensilsCrossed,
  CheckCircle2,
} from "lucide-react";

import Header from "@/components/Header";
import { COLORS } from "@/lib/colors";

import {
  getBiteDetails,
  type BiteDetailsResponse,
  type BitePayment,
} from "@/app/api/userDashboard.api";

// ==========================================
// HELPERS
// ==========================================

function formatDate(value: string) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Date unavailable";
  }

  return date.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

function formatTime(start: string, end: string) {
  const startDate = new Date(start);
  const endDate = new Date(end);

  if (
    Number.isNaN(startDate.getTime()) ||
    Number.isNaN(endDate.getTime())
  ) {
    return "Time unavailable";
  }

  const options: Intl.DateTimeFormatOptions = {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  };

  return `${startDate.toLocaleTimeString(
    "en-IN",
    options,
  )} - ${endDate.toLocaleTimeString("en-IN", options)}`;
}

function formatAmount(amount: number | string, currency: string) {
  const numericAmount = Number(amount);

  if (!Number.isFinite(numericAmount)) {
    return `${amount} ${currency}`;
  }

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: currency || "INR",
  }).format(numericAmount);
}

function getStatusStyle(status: string) {
  switch (status.toUpperCase()) {
    case "CONFIRMED":
    case "PAID":
    case "SUCCESS":
      return {
        background: COLORS.successLight,
        color: COLORS.success,
      };

    case "PENDING":
    case "PROCESSING":
      return {
        background: COLORS.warningLight,
        color: COLORS.warning,
      };

    case "FAILED":
    case "CANCELLED":
    case "REFUNDED":
      return {
        background: COLORS.errorLight,
        color: COLORS.error,
      };

    default:
      return {
        background: COLORS.infoLight,
        color: COLORS.info,
      };
  }
}

// ==========================================
// MAIN PAGE
// ==========================================
function BiteDetailsContent() {
  const params = useParams();
  const router = useRouter();

  const biteId = params.biteId as string;

  

  const [details, setDetails] =
    useState<BiteDetailsResponse | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDetails = useCallback(async () => {
    if (!biteId) return;

    try {
      setLoading(true);
      setError("");

      const response = await getBiteDetails(biteId);

      setDetails(response);
    } catch (err) {
      setDetails(null);

      setError(
        err instanceof Error
          ? err.message
          : "Unable to load Bite details.",
      );
    } finally {
      setLoading(false);
    }
  }, [biteId]);

  useEffect(() => {
    fetchDetails();
  }, [fetchDetails]);

  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {
    return (
      <main
        className="min-h-screen px-4 pb-10 sm:px-6"
        style={{ backgroundColor: COLORS.background }}
      >
        <Header />

        <div className="mx-auto mt-16 flex max-w-7xl items-center justify-center gap-3">
          <RefreshCw
            size={20}
            className="animate-spin"
            style={{ color: COLORS.primary }}
          />
          <p
            className="text-sm font-medium"
            style={{ color: COLORS.textSecondary }}
          >
            Loading Bite details...
          </p>
        </div>
      </main>
    );
  }

  // ==========================================
  // ERROR
  // ==========================================

  if (error || !details) {
    return (
      <main
        className="min-h-screen px-4 pb-10 sm:px-6"
        style={{ backgroundColor: COLORS.background }}
      >
        <Header />

        <div className="mx-auto mt-12 max-w-xl rounded-2xl border p-8 text-center"
          style={{
            backgroundColor: COLORS.surface,
            borderColor: COLORS.border,
          }}
        >
          <div
            className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl"
            style={{
              backgroundColor: COLORS.errorLight,
              color: COLORS.error,
            }}
          >
            <AlertCircle size={25} />
          </div>

          <h2
            className="mt-4 text-lg font-bold"
            style={{ color: COLORS.text }}
          >
            Unable to load Bite details
          </h2>

          <p
            className="mt-2 text-sm"
            style={{ color: COLORS.textSecondary }}
          >
            {error || "This Bite could not be found or you don't have access to it."}
          </p>

          <div className="mt-6 flex justify-center gap-3">
            <button
              onClick={fetchDetails}
              className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
              style={{
                backgroundColor: COLORS.primary,
                color: COLORS.textInverse,
              }}
            >
              <RefreshCw size={16} />
              Try again
            </button>

            <button
              onClick={() => router.back()}
              className="rounded-xl border px-5 py-3 text-sm font-semibold"
              style={{
                borderColor: COLORS.border,
                color: COLORS.text,
              }}
            >
              Go back
            </button>
          </div>
        </div>
      </main>
    );
  }

  const { bite, role } = details;

  const location = [
    bite.venueName,
    bite.address,
    bite.city,
    bite.country,
  ]
    .filter(Boolean)
    .join(", ");

  return (
    <main
      className="min-h-screen px-4 pb-12 sm:px-6 lg:px-8"
      style={{ backgroundColor: COLORS.background }}
    >
      <Header />

      <div className="mx-auto mt-6 max-w-7xl space-y-6">

        {/* Back Navigation */}

        <Link
          href="/userDashboard"
          className="inline-flex items-center gap-2 text-sm font-semibold transition hover:opacity-70"
          style={{ color: COLORS.textSecondary }}
        >
          <ArrowLeft size={17} />
          Back to dashboard
        </Link>

        {/* Bite Header */}

        <section
          className="overflow-hidden rounded-3xl border"
          style={{
            backgroundColor: COLORS.surface,
            borderColor: COLORS.border,
            boxShadow: `0 4px 20px ${COLORS.shadow}`,
          }}
        >
          {bite.coverImage && (
            <div className="h-56 overflow-hidden sm:h-72">
              <img
                src={bite.coverImage}
                alt={bite.title}
                className="h-full w-full object-cover"
              />
            </div>
          )}

          <div className="p-5 sm:p-8">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="rounded-full px-3 py-1 text-xs font-semibold"
                style={{
                  backgroundColor: COLORS.primaryLight,
                  color: COLORS.primary,
                }}
              >
                {bite.category || "Gathering"}
              </span>

              <span
                className="rounded-full px-3 py-1 text-xs font-semibold"
                style={{
                  backgroundColor:
                    role === "HOST"
                      ? COLORS.infoLight
                      : COLORS.successLight,
                  color:
                    role === "HOST"
                      ? COLORS.info
                      : COLORS.success,
                }}
              >
                {role === "HOST" ? "You are hosting" : "You have joined"}
              </span>

              <span
                className="rounded-full px-3 py-1 text-xs font-semibold"
                style={{
                  backgroundColor: getStatusStyle(bite.status).background,
                  color: getStatusStyle(bite.status).color,
                }}
              >
                {bite.status}
              </span>
            </div>

            <h1
              className="mt-4 text-2xl font-bold sm:text-3xl"
              style={{ color: COLORS.text }}
            >
              {bite.title}
            </h1>

            {bite.description && (
              <p
                className="mt-3 max-w-3xl text-sm leading-7"
                style={{ color: COLORS.textSecondary }}
              >
                {bite.description}
              </p>
            )}

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <InfoItem
                icon={<CalendarDays size={19} />}
                label="Date"
                value={formatDate(bite.startDate)}
              />

              <InfoItem
                icon={<Clock3 size={19} />}
                label="Time"
                value={formatTime(bite.startDate, bite.endDate)}
              />

              <InfoItem
                icon={<MapPin size={19} />}
                label="Location"
                value={location || "Location not specified"}
              />

              <InfoItem
                icon={<Users size={19} />}
                label="Maximum participants"
                value={String(bite.maxParticipants)}
              />
            </div>
          </div>
        </section>

        {/* Host Information */}

        <section
          className="rounded-2xl border p-5 sm:p-6"
          style={{
            backgroundColor: COLORS.surface,
            borderColor: COLORS.border,
          }}
        >
          <SectionHeading
            title="Host Information"
            subtitle="Get to know the person hosting this Bite."
          />

          <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center">
            <div
              className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl"
              style={{
                backgroundColor: COLORS.primaryLight,
                color: COLORS.primary,
              }}
            >
              {bite.host.profileImage ? (
                <img
                  src={bite.host.profileImage}
                  alt={bite.host.fullName}
                  className="h-full w-full object-cover"
                />
              ) : (
                <UserRound size={25} />
              )}
            </div>

            <div className="min-w-0 flex-1">
              <p
                className="font-bold"
                style={{ color: COLORS.text }}
              >
                {bite.host.fullName}
              </p>

              {bite.host.bio && (
                <p
                  className="mt-1 text-sm"
                  style={{ color: COLORS.textSecondary }}
                >
                  {bite.host.bio}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-2 text-sm">
              {bite.host.phone && (
                <a
                  href={`tel:${bite.host.phone}`}
                  className="inline-flex items-center gap-2 font-medium hover:opacity-70"
                  style={{ color: COLORS.primary }}
                >
                  <Phone size={15} />
                  {bite.host.phone}
                </a>
              )}

              {bite.host.email && (
                <a
                  href={`mailto:${bite.host.email}`}
                  className="inline-flex items-center gap-2 font-medium hover:opacity-70"
                  style={{ color: COLORS.primary }}
                >
                  <Mail size={15} />
                  {bite.host.email}
                </a>
              )}
            </div>
          </div>
        </section>

        {/* HOST VIEW */}

        {role === "HOST" && (
          <HostParticipants
            participants={details.participants ?? []}
          />
        )}

        {/* GUEST VIEW */}

        {role === "GUEST" && details.booking && (
          <GuestBooking
            booking={details.booking}
          />
        )}

      </div>
    </main>
  );
}

// ==========================================
// REUSABLE COMPONENTS
// ==========================================

function SectionHeading({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  return (
    <div>
      <h2
        className="text-lg font-bold"
        style={{ color: COLORS.text }}
      >
        {title}
      </h2>

      <p
        className="mt-1 text-sm"
        style={{ color: COLORS.textSecondary }}
      >
        {subtitle}
      </p>
    </div>
  );
}

function InfoItem({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <div
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
        style={{
          backgroundColor: COLORS.primaryLight,
          color: COLORS.primary,
        }}
      >
        {icon}
      </div>

      <div className="min-w-0">
        <p
          className="text-xs font-medium"
          style={{ color: COLORS.textMuted }}
        >
          {label}
        </p>

        <p
          className="mt-1 break-words text-sm font-semibold"
          style={{ color: COLORS.text }}
        >
          {value}
        </p>
      </div>
    </div>
  );
}

// ==========================================
// HOST PARTICIPANTS
// ==========================================

function HostParticipants({
  participants,
}: {
  participants: NonNullable<BiteDetailsResponse["participants"]>;
}) {
  const totalGuests = participants.reduce(
    (total, participant) => total + participant.guestCount,
    0,
  );

  return (
    <section
      className="rounded-2xl border p-5 sm:p-6"
      style={{
        backgroundColor: COLORS.surface,
        borderColor: COLORS.border,
      }}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <SectionHeading
          title="Confirmed Participants"
          subtitle="People who have successfully joined your Bite."
        />

        <div
          className="rounded-xl px-4 py-2 text-sm font-bold"
          style={{
            backgroundColor: COLORS.primaryLight,
            color: COLORS.primary,
          }}
        >
          {totalGuests} guests
        </div>
      </div>

      {participants.length === 0 ? (
        <p
          className="mt-6 rounded-xl p-6 text-center text-sm"
          style={{
            backgroundColor: COLORS.background,
            color: COLORS.textSecondary,
          }}
        >
          No confirmed participants yet.
        </p>
      ) : (
        <div className="mt-5 space-y-3">
          {participants.map((participant) => (
            <div
              key={participant.id}
              className="flex flex-col gap-4 rounded-xl border p-4 sm:flex-row sm:items-center"
              style={{
                borderColor: COLORS.border,
                backgroundColor: COLORS.background,
              }}
            >
              <div
                className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl"
                style={{
                  backgroundColor: COLORS.primaryLight,
                  color: COLORS.primary,
                }}
              >
                {participant.user.profileImage ? (
                  <img
                    src={participant.user.profileImage}
                    alt={participant.user.fullName}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <UserRound size={21} />
                )}
              </div>

              <div className="min-w-0 flex-1">
                <p
                  className="font-semibold"
                  style={{ color: COLORS.text }}
                >
                  {participant.user.fullName}
                </p>

                <p
                  className="mt-1 text-xs"
                  style={{ color: COLORS.textSecondary }}
                >
                  {participant.guestCount} guest(s)
                </p>

                <div className="mt-2 flex flex-wrap gap-3 text-xs">
                  <a
                    href={`tel:${participant.user.phone}`}
                    className="inline-flex items-center gap-1.5"
                    style={{ color: COLORS.primary }}
                  >
                    <Phone size={13} />
                    {participant.user.phone}
                  </a>

                  <a
                    href={`mailto:${participant.user.email}`}
                    className="inline-flex items-center gap-1.5"
                    style={{ color: COLORS.primary }}
                  >
                    <Mail size={13} />
                    {participant.user.email}
                  </a>
                </div>
              </div>

              <div className="text-left sm:text-right">
                <StatusBadge status={participant.status} />

                <p
                  className="mt-2 text-xs"
                  style={{ color: COLORS.textMuted }}
                >
                  {participant.payments.length} payment record(s)
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      <div
        className="mt-5 rounded-xl p-4 text-sm"
        style={{
          backgroundColor: COLORS.infoLight,
          color: COLORS.info,
        }}
      >
        <Users size={17} className="mr-2 inline" />
        {participants.length} confirmed booking(s), representing {totalGuests} guest(s).
      </div>
    </section>
  );
}

// ==========================================
// GUEST BOOKING
// ==========================================

function GuestBooking({
  booking,
}: {
  booking: NonNullable<BiteDetailsResponse["booking"]>;
}) {
  return (
    <section
      className="rounded-2xl border p-5 sm:p-6"
      style={{
        backgroundColor: COLORS.surface,
        borderColor: COLORS.border,
      }}
    >
      <SectionHeading
        title="Your Booking"
        subtitle="Your booking and payment information for this Bite."
      />

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <InfoItem
          icon={<CheckCircle2 size={19} />}
          label="Booking status"
          value={booking.status}
        />

        <InfoItem
          icon={<Users size={19} />}
          label="Guest count"
          value={String(booking.guestCount)}
        />

        <InfoItem
          icon={<CalendarDays size={19} />}
          label="Booking date"
          value={formatDate(booking.createdAt)}
        />
      </div>

      <div className="mt-6">
        <h3
          className="flex items-center gap-2 text-sm font-bold"
          style={{ color: COLORS.text }}
        >
          <CreditCard size={17} />
          Payment Information
        </h3>

        <PaymentList payments={booking.payments} />
      </div>
    </section>
  );
}

// ==========================================
// PAYMENT LIST
// ==========================================

function PaymentList({
  payments,
}: {
  payments: BitePayment[];
}) {
  if (payments.length === 0) {
    return (
      <p
        className="mt-3 rounded-xl p-4 text-sm"
        style={{
          backgroundColor: COLORS.background,
          color: COLORS.textSecondary,
        }}
      >
        No payment records available.
      </p>
    );
  }

  return (
    <div className="mt-3 space-y-3">
      {payments.map((payment) => (
        <div
          key={payment.id}
          className="flex flex-wrap items-center justify-between gap-3 rounded-xl border p-4"
          style={{
            borderColor: COLORS.border,
            backgroundColor: COLORS.background,
          }}
        >
          <div>
            <p
              className="text-sm font-semibold"
              style={{ color: COLORS.text }}
            >
              {formatAmount(payment.amount, payment.currency)}
            </p>

            <p
              className="mt-1 text-xs"
              style={{ color: COLORS.textMuted }}
            >
              {payment.purpose} · {payment.provider}
            </p>

            {payment.paidAt && (
              <p
                className="mt-1 text-xs"
                style={{ color: COLORS.textSecondary }}
              >
                Paid on {formatDate(payment.paidAt)}
              </p>
            )}
          </div>

          <StatusBadge status={payment.status} />
        </div>
      ))}
    </div>
  );
}

// ==========================================
// STATUS BADGE
// ==========================================

function StatusBadge({ status }: { status: string }) {
  const style = getStatusStyle(status);

  return (
    <span
      className="inline-flex rounded-full px-3 py-1 text-xs font-semibold"
      style={{
        backgroundColor: style.background,
        color: style.color,
      }}
    >
      {status}
    </span>
  );
}

export default function BiteDetailsPage() {
  return (
    <Suspense
      fallback={
        <main
          className="flex min-h-screen items-center justify-center"
          style={{ backgroundColor: COLORS.background }}
        >
          <p
            className="text-sm font-medium"
            style={{ color: COLORS.textSecondary }}
          >
            Loading Bite details...
          </p>
        </main>
      }
    >
      <BiteDetailsContent />
    </Suspense>
  );
}