"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  Clock3,
  CreditCard,
  Eye,
  FileText,
  MapPin,
  RefreshCw,
  ShieldCheck,
  Users,
  UtensilsCrossed,
  X,
  AlertCircle,
  Mail,
  Phone,
  UserRound,
  ChevronRight,
} from "lucide-react";

import {
  bitesApi,
  type BiteRecord,
  type BiteParticipant,
  type BiteJoinRequest,
  type BitePayment,
  type BiteStatus,
} from "@/app/api/bites.api";

import { COLORS } from "../../../../lib/colors";

// =====================================================
// HELPERS
// =====================================================

type TabKey =
  | "overview"
  | "participants"
  | "payments";

function getAuthToken() {
  if (typeof window === "undefined") return null;

  return (
    localStorage.getItem("accessToken") ||
    sessionStorage.getItem("accessToken")
  );
}

function formatDate(
  value?: string | Date | null,
  includeTime = false,
) {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "—";

  return date.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    ...(includeTime
      ? {
          hour: "2-digit",
          minute: "2-digit",
        }
      : {}),
  });
}

function formatNumber(value?: number | null) {
  return Number(value || 0).toLocaleString("en-IN");
}

function formatStatus(value: string) {
  return value
    .toLowerCase()
    .replace(/_/g, " ")
    .replace(/\b\w/g, (character) => character.toUpperCase());
}

function getInitials(name?: string) {
  if (!name) return "U";

  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");
}

function formatAmount(amount: number, currency: string) {
  // BYOBite stores monetary amounts in the smallest currency unit.
  const majorAmount =
    currency.toUpperCase() === "INR" ? amount / 100 : amount;

  try {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: currency.toUpperCase(),
      maximumFractionDigits: 2,
    }).format(majorAmount);
  } catch {
    return `${currency} ${majorAmount.toFixed(2)}`;
  }
}

// =====================================================
// STATUS BADGE
// =====================================================

function StatusBadge({ status }: { status: string }) {
  const styles: Record<
    string,
    { background: string; color: string }
  > = {
    DRAFT: {
      background: COLORS.background,
      color: COLORS.textSecondary,
    },
    PUBLISHED: {
      background: COLORS.successLight,
      color: COLORS.success,
    },
    FULL: {
      background: COLORS.warningLight,
      color: COLORS.warning,
    },
    CANCELLED: {
      background: COLORS.errorLight,
      color: COLORS.error,
    },
    COMPLETED: {
      background: COLORS.infoLight,
      color: COLORS.info,
    },
    PENDING: {
      background: COLORS.warningLight,
      color: COLORS.warning,
    },
    APPROVED: {
      background: COLORS.successLight,
      color: COLORS.success,
    },
    REJECTED: {
      background: COLORS.errorLight,
      color: COLORS.error,
    },
    WITHDRAWN: {
      background: COLORS.background,
      color: COLORS.textMuted,
    },
    CONFIRMED: {
      background: COLORS.successLight,
      color: COLORS.success,
    },
    SUCCESS: {
      background: COLORS.successLight,
      color: COLORS.success,
    },
    FAILED: {
      background: COLORS.errorLight,
      color: COLORS.error,
    },
    REFUNDED: {
      background: COLORS.infoLight,
      color: COLORS.info,
    },
    PARTIALLY_REFUNDED: {
      background: COLORS.warningLight,
      color: COLORS.warning,
    },
  };

  const style = styles[status] || {
    background: COLORS.background,
    color: COLORS.textSecondary,
  };

  return (
    <span
      className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-semibold"
      style={{
        backgroundColor: style.background,
        color: style.color,
      }}
    >
      <span
        className="h-1.5 w-1.5 rounded-full"
        style={{ backgroundColor: style.color }}
      />
      {formatStatus(status)}
    </span>
  );
}

// =====================================================
// SECTION CARD
// =====================================================

function SectionCard({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      className="overflow-hidden rounded-2xl border"
      style={{
        backgroundColor: COLORS.surface,
        borderColor: COLORS.border,
      }}
    >
      <div
        className="border-b px-5 py-4"
        style={{ borderColor: COLORS.border }}
      >
        <h3
          className="font-semibold"
          style={{ color: COLORS.text }}
        >
          {title}
        </h3>

        {subtitle && (
          <p
            className="mt-1 text-xs"
            style={{ color: COLORS.textMuted }}
          >
            {subtitle}
          </p>
        )}
      </div>

      <div className="p-5">{children}</div>
    </section>
  );
}

// =====================================================
// DETAIL ITEM
// =====================================================

function DetailItem({
  label,
  value,
}: {
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="min-w-0">
      <p
        className="text-xs"
        style={{ color: COLORS.textMuted }}
      >
        {label}
      </p>

      <div
        className="mt-1 break-words text-sm font-medium"
        style={{ color: COLORS.text }}
      >
        {value || "—"}
      </div>
    </div>
  );
}

// =====================================================
// MAIN PAGE
// =====================================================

export default function AdminBiteDetailsPage() {
  const params = useParams<{ id: string }>();
  const biteId = params.id;

  const [bite, setBite] = useState<BiteRecord | null>(null);
  const [participants, setParticipants] = useState<
    BiteParticipant[]
  >([]);

  const [payments, setPayments] = useState<BitePayment[]>([]);

  const [activeTab, setActiveTab] = useState<TabKey>("overview");

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const [error, setError] = useState("");

  const [pendingStatus, setPendingStatus] =
    useState<BiteStatus | null>(null);

  const [updatingStatus, setUpdatingStatus] = useState(false);

  const [toast, setToast] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  // ===================================================
  // FETCH DETAILS
  // ===================================================

  const fetchDetails = useCallback(async () => {
    const token = getAuthToken();

    if (!token) {
      setError("Your session has expired. Please log in again.");
      setLoading(false);
      setRefreshing(false);
      return;
    }

    try {
      setError("");

      const [
  biteResponse,
  participantsResponse,
  paymentsResponse,
] = await Promise.all([
  bitesApi.getById(biteId, token),
  bitesApi.getParticipants(biteId, token),
  bitesApi.getPayments(biteId, token),
]);

setBite(biteResponse);
setParticipants(participantsResponse);
setPayments(paymentsResponse);

      setBite(biteResponse);
      setParticipants(participantsResponse);
    
      setPayments(paymentsResponse);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load bite details.",
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [biteId]);

  useEffect(() => {
    fetchDetails();
  }, [fetchDetails]);

  // ===================================================
  // TOAST
  // ===================================================

  useEffect(() => {
    if (!toast) return;

    const timer = window.setTimeout(() => {
      setToast(null);
    }, 3500);

    return () => window.clearTimeout(timer);
  }, [toast]);

  // ===================================================
  // UPDATE STATUS
  // ===================================================

  const handleStatusUpdate = async () => {
    if (!pendingStatus || !bite) return;

    const token = getAuthToken();

    if (!token) {
      setToast({
        type: "error",
        message: "Your session has expired. Please log in again.",
      });
      return;
    }

    try {
      setUpdatingStatus(true);

      const updatedBite = await bitesApi.updateStatus(
        bite.id,
        pendingStatus,
        token,
      );

      setBite(updatedBite);
      setPendingStatus(null);

      setToast({
        type: "success",
        message: `Bite status changed to ${formatStatus(pendingStatus)}.`,
      });
    } catch (err) {
      setToast({
        type: "error",
        message:
          err instanceof Error
            ? err.message
            : "Unable to update bite status.",
      });
    } finally {
      setUpdatingStatus(false);
    }
  };

  // ===================================================
  // TABS
  // ===================================================

  const tabs: {
    id: TabKey;
    label: string;
    count?: number;
    icon: typeof Users;
  }[] = [
    {
      id: "overview",
      label: "Overview",
      icon: FileText,
    },
    {
      id: "participants",
      label: "Participants",
      count: participants.length,
      icon: Users,
    },
  
    {
      id: "payments",
      label: "Payments",
      count: payments.length,
      icon: CreditCard,
    },
  ];

  const paymentSummary = useMemo(() => {
    return payments.reduce(
      (summary, payment) => {
        if (payment.status === "SUCCESS") {
          summary.successful += 1;
          summary.amount += payment.amount;
        }

        if (payment.status === "PENDING") {
          summary.pending += 1;
        }

        if (payment.status === "FAILED") {
          summary.failed += 1;
        }

        return summary;
      },
      {
        successful: 0,
        pending: 0,
        failed: 0,
        amount: 0,
      },
    );
  }, [payments]);

  // ===================================================
  // LOADING
  // ===================================================

  if (loading) {
    return (
      <div className="flex min-h-[400px] flex-col items-center justify-center gap-3">
        <RefreshCw
          size={28}
          className="animate-spin"
          color={COLORS.primary}
        />

        <p
          className="text-sm"
          style={{ color: COLORS.textSecondary }}
        >
          Loading bite details...
        </p>
      </div>
    );
  }

  // ===================================================
  // ERROR / NOT FOUND
  // ===================================================

  if (error && !bite) {
    return (
      <div
        className="rounded-2xl border p-6"
        style={{
          backgroundColor: COLORS.surface,
          borderColor: COLORS.border,
        }}
      >
        <div className="flex items-start gap-3">
          <AlertCircle
            size={20}
            color={COLORS.error}
          />

          <div className="flex-1">
            <h3
              className="font-semibold"
              style={{ color: COLORS.text }}
            >
              Unable to load bite
            </h3>

            <p
              className="mt-1 text-sm"
              style={{ color: COLORS.textSecondary }}
            >
              {error}
            </p>

            <button
              type="button"
              onClick={() => {
                setLoading(true);
                fetchDetails();
              }}
              className="mt-4 rounded-lg px-4 py-2 text-sm font-semibold"
              style={{
                backgroundColor: COLORS.primary,
                color: COLORS.textInverse,
              }}
            >
              Try again
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!bite) return null;

  // ===================================================
  // MAIN RENDER
  // ===================================================

  return (
    <div className="space-y-6">

      {/* TOAST */}
      {toast && (
        <div
          role="status"
          className="fixed right-5 top-24 z-[100] flex max-w-[calc(100vw-40px)] items-center gap-3 rounded-xl border px-4 py-3 shadow-xl"
          style={{
            backgroundColor: COLORS.surface,
            borderColor:
              toast.type === "success"
                ? COLORS.success
                : COLORS.error,
          }}
        >
          {toast.type === "success" ? (
            <CheckCircle2 size={18} color={COLORS.success} />
          ) : (
            <AlertCircle size={18} color={COLORS.error} />
          )}

          <p
            className="text-sm font-medium"
            style={{ color: COLORS.text }}
          >
            {toast.message}
          </p>

          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label="Dismiss notification"
          >
            <X size={16} color={COLORS.textMuted} />
          </button>
        </div>
      )}

      {/* BREADCRUMB */}
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <Link
          href="/adminDashboard/bites"
          className="inline-flex items-center gap-1.5 transition hover:opacity-70"
          style={{ color: COLORS.textSecondary }}
        >
          <ArrowLeft size={16} />
          Bites Management
        </Link>

        <ChevronRight
          size={15}
          color={COLORS.textMuted}
        />

        <span style={{ color: COLORS.text }}>
          Bite Details
        </span>
      </div>

      {/* HEADER */}
      <section className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
        <div className="flex min-w-0 items-start gap-4">
          <div
            className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl"
            style={{
              backgroundColor: COLORS.primaryLight,
              color: COLORS.primary,
            }}
          >
            {bite.coverImage ? (
              <img
                src={bite.coverImage}
                alt={bite.title}
                className="h-full w-full object-cover"
              />
            ) : (
              <UtensilsCrossed size={25} />
            )}
          </div>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h2
                className="break-words text-xl font-semibold sm:text-2xl"
                style={{ color: COLORS.text }}
              >
                {bite.title}
              </h2>

              <StatusBadge status={bite.status} />
            </div>

            <p
              className="mt-1 text-sm"
              style={{ color: COLORS.textSecondary }}
            >
              {bite.category || "Uncategorised"} · Created{" "}
              {formatDate(bite.createdAt)}
            </p>

            <p
              className="mt-1 break-all text-xs"
              style={{ color: COLORS.textMuted }}
            >
              ID: {bite.id}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={async () => {
              setRefreshing(true);
              await fetchDetails();
            }}
            disabled={refreshing}
            className="inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium disabled:opacity-60"
            style={{
              backgroundColor: COLORS.surface,
              borderColor: COLORS.border,
              color: COLORS.text,
            }}
          >
            <RefreshCw
              size={16}
              className={refreshing ? "animate-spin" : ""}
            />
            Refresh
          </button>

          <select
            value={bite.status}
            onChange={(event) =>
              setPendingStatus(event.target.value as BiteStatus)
            }
            className="rounded-xl border px-3 py-2.5 text-sm outline-none"
            style={{
              backgroundColor: COLORS.surface,
              borderColor: COLORS.border,
              color: COLORS.text,
            }}
          >
            <option value="DRAFT">Draft</option>
            <option value="PUBLISHED">Published</option>
            <option value="FULL">Full</option>
            <option value="CANCELLED">Cancelled</option>
            <option value="COMPLETED">Completed</option>
          </select>

          <button
            type="button"
            disabled={!pendingStatus || updatingStatus}
            onClick={handleStatusUpdate}
            className="rounded-xl px-4 py-2.5 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-40"
            style={{
              backgroundColor: COLORS.primary,
              color: COLORS.textInverse,
            }}
          >
            {updatingStatus ? "Updating..." : "Update Status"}
          </button>
        </div>
      </section>

      {/* ERROR */}
      {error && (
        <div
          className="rounded-xl border px-4 py-3 text-sm"
          style={{
            backgroundColor: COLORS.errorLight,
            borderColor: COLORS.border,
            color: COLORS.error,
          }}
        >
          {error}
        </div>
      )}

      {/* QUICK STATS */}
      <section className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        {[
          {
            label: "Participants",
            value: participants.length,
            icon: Users,
            color: COLORS.info,
            background: COLORS.infoLight,
          },
         
          {
            label: "Payments",
            value: payments.length,
            icon: CreditCard,
            color: COLORS.success,
            background: COLORS.successLight,
          },
          {
            label: "Successful Payments",
            value: paymentSummary.successful,
            icon: CheckCircle2,
            color: COLORS.success,
            background: COLORS.successLight,
          },
        ].map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className="rounded-2xl border p-4"
              style={{
                backgroundColor: COLORS.surface,
                borderColor: COLORS.border,
              }}
            >
              <div className="flex items-center justify-between gap-2">
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-xl"
                  style={{
                    backgroundColor: item.background,
                    color: item.color,
                  }}
                >
                  <Icon size={19} />
                </div>

                <span
                  className="text-2xl font-semibold tabular-nums"
                  style={{ color: COLORS.text }}
                >
                  {formatNumber(item.value)}
                </span>
              </div>

              <p
                className="mt-3 text-xs"
                style={{ color: COLORS.textSecondary }}
              >
                {item.label}
              </p>
            </div>
          );
        })}
      </section>

      {/* TABS */}
      <div
        className="flex gap-1 overflow-x-auto border-b"
        style={{ borderColor: COLORS.border }}
      >
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className="inline-flex shrink-0 items-center gap-2 border-b-2 px-4 py-3 cursor-pointer text-sm font-medium transition"
              style={{
                borderColor: active
                  ? COLORS.primary
                  : "transparent",
                color: active
                  ? COLORS.primary
                  : COLORS.textSecondary,
              }}
            >
              <Icon size={16} />
              {tab.label}

              {tab.count !== undefined && (
                <span
                  className="rounded-full px-2 py-0.5 text-[10px]"
                  style={{
                    backgroundColor: active
                      ? COLORS.primaryLight
                      : COLORS.background,
                    color: active
                      ? COLORS.primary
                      : COLORS.textMuted,
                  }}
                >
                  {tab.count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* OVERVIEW TAB */}
      {activeTab === "overview" && (
        <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">

          {/* BITE INFORMATION */}
          <div className="space-y-5 xl:col-span-2">
            <SectionCard
              title="Bite Information"
              subtitle="General details and gathering information"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <DetailItem
                  label="Title"
                  value={bite.title}
                />

                <DetailItem
                  label="Category"
                  value={bite.category}
                />

                <DetailItem
                  label="Start Date"
                  value={formatDate(bite.startDate, true)}
                />

                <DetailItem
                  label="End Date"
                  value={formatDate(bite.endDate, true)}
                />


                <DetailItem
                  label="Maximum Participants"
                  value={formatNumber(bite.maxParticipants)}
                />

                <DetailItem
                  label="Visibility"
                  value={bite.isPublic ? "Public" : "Private"}
                />

                <DetailItem
                  label="Created At"
                  value={formatDate(bite.createdAt, true)}
                />

                <DetailItem
                  label="Last Updated"
                  value={formatDate(bite.updatedAt, true)}
                />

                <DetailItem
                  label="Venue"
                  value={bite.venueName || "Not specified"}
                />

              
<DetailItem
  label="Price per Guest"
  value={
    bite.price === 0
      ? "Free"
      : formatAmount(bite.price, bite.currency || "INR")
  }
/>

              </div>

              <div
                className="mt-6 border-t pt-5"
                style={{ borderColor: COLORS.border }}
              >
                <p
                  className="mb-2 text-xs"
                  style={{ color: COLORS.textMuted }}
                >
                  Description
                </p>

                <p
                  className="whitespace-pre-wrap text-sm leading-6"
                  style={{ color: COLORS.textSecondary }}
                >
                  {bite.description || "No description provided."}
                </p>
              </div>

              {bite.requirements && (
                <div
                  className="mt-5 border-t pt-5"
                  style={{ borderColor: COLORS.border }}
                >
                  <p
                    className="mb-2 text-xs"
                    style={{ color: COLORS.textMuted }}
                  >
                    Requirements
                  </p>

                  <p
                    className="whitespace-pre-wrap text-sm leading-6"
                    style={{ color: COLORS.textSecondary }}
                  >
                    {bite.requirements}
                  </p>
                </div>
              )}
            </SectionCard>

            {/* LOCATION */}
            <SectionCard
              title="Location"
              subtitle="Gathering venue and address"
            >
              <div className="flex items-start gap-3">
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                  style={{
                    backgroundColor: COLORS.primaryLight,
                    color: COLORS.primary,
                  }}
                >
                  <MapPin size={19} />
                </div>

                <div>
                  <p
                    className="text-sm font-semibold"
                    style={{ color: COLORS.text }}
                  >
                    {bite.venueName || bite.city}
                  </p>

                  <p
                    className="mt-1 text-sm"
                    style={{ color: COLORS.textSecondary }}
                  >
                    {[
                      bite.address,
                      bite.city,
                      bite.country,
                      bite.countryCode,
                    ]
                      .filter(Boolean)
                      .join(", ") || "No location information"}
                  </p>

                  {bite.latitude && bite.longitude && (
                    <p
                      className="mt-2 text-xs"
                      style={{ color: COLORS.textMuted }}
                    >
                      Coordinates: {bite.latitude},{" "}
                      {bite.longitude}
                    </p>
                  )}
                </div>
              </div>
            </SectionCard>
          </div>

          {/* HOST */}
          <div className="space-y-5">
            <SectionCard
              title="Host Information"
              subtitle="Account responsible for this Bite"
            >
              <div className="flex flex-col items-center text-center">
                {bite.host?.profileImage ? (
                  <img
                    src={bite.host.profileImage}
                    alt={bite.host.fullName}
                    className="h-20 w-20 rounded-full object-cover"
                  />
                ) : (
                  <div
                    className="flex h-20 w-20 items-center justify-center rounded-full text-xl font-bold"
                    style={{
                      backgroundColor: COLORS.primaryLight,
                      color: COLORS.primary,
                    }}
                  >
                    {getInitials(bite.host?.fullName)}
                  </div>
                )}

                <h4
                  className="mt-3 text-base font-semibold"
                  style={{ color: COLORS.text }}
                >
                  {bite.host?.fullName || "Unknown host"}
                </h4>

                <p
                  className="mt-1 text-xs"
                  style={{ color: COLORS.textMuted }}
                >
                  Host ID: {bite.hostId}
                </p>

                <div className="mt-3 flex flex-wrap justify-center gap-2">
                  <span
                    className="rounded-full px-2.5 py-1 text-[10px] font-semibold"
                    style={{
                      backgroundColor: bite.host?.isActive
                        ? COLORS.successLight
                        : COLORS.errorLight,
                      color: bite.host?.isActive
                        ? COLORS.success
                        : COLORS.error,
                    }}
                  >
                    {bite.host?.isActive
                      ? "Active Account"
                      : "Inactive Account"}
                  </span>

                  {bite.host?.isEmailVerified && (
                    <span
                      className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold"
                      style={{
                        backgroundColor: COLORS.infoLight,
                        color: COLORS.info,
                      }}
                    >
                      <ShieldCheck size={11} />
                      Email Verified
                    </span>
                  )}
                </div>
              </div>

              <div
                className="mt-5 space-y-4 border-t pt-5"
                style={{ borderColor: COLORS.border }}
              >
                <div className="flex items-start gap-3">
                  <Mail
                    size={16}
                    className="mt-0.5 shrink-0"
                    color={COLORS.textMuted}
                  />

                  <div className="min-w-0">
                    <p
                      className="text-xs"
                      style={{ color: COLORS.textMuted }}
                    >
                      Email
                    </p>

                    <p
                      className="mt-1 break-all text-sm"
                      style={{ color: COLORS.text }}
                    >
                      {bite.host?.email || "Not available"}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone
                    size={16}
                    className="mt-0.5 shrink-0"
                    color={COLORS.textMuted}
                  />

                  <div>
                    <p
                      className="text-xs"
                      style={{ color: COLORS.textMuted }}
                    >
                      Phone
                    </p>

                    <p
                      className="mt-1 text-sm"
                      style={{ color: COLORS.text }}
                    >
                      {bite.host?.phone || "Not available"}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <ShieldCheck
                    size={16}
                    className="mt-0.5 shrink-0"
                    color={COLORS.textMuted}
                  />

                  <div>
                    <p
                      className="text-xs"
                      style={{ color: COLORS.textMuted }}
                    >
                      Phone Verification
                    </p>

                    <p
                      className="mt-1 text-sm"
                      style={{ color: COLORS.text }}
                    >
                      {bite.host?.isPhoneVerified
                        ? "Verified"
                        : "Not verified"}
                    </p>
                  </div>
                </div>
              </div>
            </SectionCard>

            {/* PAYMENT SUMMARY */}
            <SectionCard
              title="Payment Summary"
              subtitle="Payment activity for this Bite"
            >
              <div className="space-y-4">
                <DetailItem
                  label="Successful Payments"
                  value={formatNumber(paymentSummary.successful)}
                />

                <DetailItem
                  label="Pending Payments"
                  value={formatNumber(paymentSummary.pending)}
                />

                <DetailItem
                  label="Failed Payments"
                  value={formatNumber(paymentSummary.failed)}
                />

                <div
                  className="border-t pt-4"
                  style={{ borderColor: COLORS.border }}
                >
                  <p
                    className="text-xs"
                    style={{ color: COLORS.textMuted }}
                  >
                    Successful Payment Amount
                  </p>

                  <p
                    className="mt-1 text-xl font-semibold"
                    style={{ color: COLORS.success }}
                  >
                    {formatAmount(
                      paymentSummary.amount,
                      payments[0]?.currency || "INR",
                    )}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setActiveTab("payments")}
                className="mt-5 inline-flex items-center gap-1 text-sm font-semibold"
                style={{ color: COLORS.primary }}
              >
                View payments
                <ChevronRight size={16} />
              </button>
            </SectionCard>
          </div>
        </div>
      )}

      {/* PARTICIPANTS TAB */}
      {activeTab === "participants" && (
        <SectionCard
          title="Participants"
          subtitle={`${participants.length} booking records associated with this Bite`}
        >
          {participants.length === 0 ? (
            <EmptyState message="No participants found for this Bite." />
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[750px] text-left">
                <TableHead
                  columns={[
                    "Participant",
                    "Phone",
                    "Guests",
                    "Booking Status",
                    "Joined",
                  ]}
                />

                <tbody>
                  {participants.map((participant) => (
                    <tr
                      key={participant.id}
                      className="border-t"
                      style={{ borderColor: COLORS.borderLight }}
                    >
                      <td className="px-4 py-4">
                        <PersonCell
                          name={participant.user?.fullName}
                          email={participant.user?.email}
                          image={participant.user?.profileImage}
                        />
                      </td>

                      <td
                        className="px-4 py-4 text-sm"
                        style={{ color: COLORS.textSecondary }}
                      >
                        {participant.user?.phone || "—"}
                      </td>

                      <td
                        className="px-4 py-4 text-sm"
                        style={{ color: COLORS.text }}
                      >
                        {participant.guestCount}
                      </td>

                      <td className="px-4 py-4">
                        <StatusBadge status={participant.status} />
                      </td>

                      <td
                        className="whitespace-nowrap px-4 py-4 text-xs"
                        style={{ color: COLORS.textSecondary }}
                      >
                        {formatDate(participant.createdAt, true)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </SectionCard>
      )}

     

      {/* PAYMENTS TAB */}
      {activeTab === "payments" && (
        <SectionCard
          title="Payments"
          subtitle={`${payments.length} payment records associated with this Bite`}
        >
          {payments.length === 0 ? (
            <EmptyState message="No payments found for this Bite." />
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[850px] text-left">
                <TableHead
                  columns={[
                    "User",
                    "Purpose",
                    "Amount",
                    "Provider",
                    "Status",
                    "Paid At",
                  ]}
                />

                <tbody>
                  {payments.map((payment) => (
                    <tr
                      key={payment.id}
                      className="border-t"
                      style={{ borderColor: COLORS.borderLight }}
                    >
                      <td className="px-4 py-4">
                        <PersonCell
                          name={payment.user?.fullName}
                          email={payment.user?.email}
                        />
                      </td>

                      <td
                        className="px-4 py-4 text-xs"
                        style={{ color: COLORS.textSecondary }}
                      >
                        {formatStatus(payment.purpose)}
                      </td>

                      <td
                        className="whitespace-nowrap px-4 py-4 text-sm font-semibold"
                        style={{ color: COLORS.text }}
                      >
                        {formatAmount(payment.amount, payment.currency)}
                      </td>

                      <td
                        className="px-4 py-4 text-xs"
                        style={{ color: COLORS.textSecondary }}
                      >
                        {payment.provider}
                      </td>

                      <td className="px-4 py-4">
                        <StatusBadge status={payment.status} />
                      </td>

                      <td
                        className="whitespace-nowrap px-4 py-4 text-xs"
                        style={{ color: COLORS.textSecondary }}
                      >
                        {formatDate(payment.paidAt, true)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </SectionCard>
      )}

      {/* STATUS CONFIRMATION */}
      {pendingStatus && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center bg-black/50 p-4">
          <div
            className="w-full max-w-md rounded-2xl border p-6 shadow-2xl"
            style={{
              backgroundColor: COLORS.surface,
              borderColor: COLORS.border,
            }}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3
                  className="text-lg font-semibold"
                  style={{ color: COLORS.text }}
                >
                  Confirm status change
                </h3>

                <p
                  className="mt-2 text-sm leading-6"
                  style={{ color: COLORS.textSecondary }}
                >
                  Are you sure you want to change this Bite from{" "}
                  <strong>{formatStatus(bite.status)}</strong> to{" "}
                  <strong>{formatStatus(pendingStatus)}</strong>?
                </p>
              </div>

              <button
                type="button"
                onClick={() => setPendingStatus(null)}
                disabled={updatingStatus}
                aria-label="Close confirmation"
              >
                <X size={19} color={COLORS.textMuted} />
              </button>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                disabled={updatingStatus}
                onClick={() => setPendingStatus(null)}
                className="rounded-xl border px-4 py-2.5 text-sm font-medium"
                style={{
                  borderColor: COLORS.border,
                  color: COLORS.text,
                }}
              >
                Cancel
              </button>

              <button
                type="button"
                disabled={updatingStatus}
                onClick={handleStatusUpdate}
                className="rounded-xl px-4 py-2.5 text-sm font-semibold disabled:opacity-60"
                style={{
                  backgroundColor: COLORS.primary,
                  color: COLORS.textInverse,
                }}
              >
                {updatingStatus ? "Updating..." : "Confirm Change"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// =====================================================
// REUSABLE TABLE COMPONENTS
// =====================================================

function TableHead({ columns }: { columns: string[] }) {
  return (
    <thead style={{ backgroundColor: COLORS.background }}>
      <tr>
        {columns.map((column) => (
          <th
            key={column}
            className="whitespace-nowrap px-4 py-3 text-xs font-semibold uppercase tracking-wider"
            style={{ color: COLORS.textMuted }}
          >
            {column}
          </th>
        ))}
      </tr>
    </thead>
  );
}

function PersonCell({
  name,
  email,
  image,
}: {
  name?: string;
  email?: string;
  image?: string | null;
}) {
  return (
    <div className="flex items-center gap-2.5">
      {image ? (
        <img
          src={image}
          alt={name || "User"}
          className="h-9 w-9 shrink-0 rounded-full object-cover"
        />
      ) : (
        <div
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold"
          style={{
            backgroundColor: COLORS.primaryLight,
            color: COLORS.primary,
          }}
        >
          {getInitials(name)}
        </div>
      )}

      <div className="min-w-0">
        <p
          className="max-w-[180px] truncate text-sm font-medium"
          style={{ color: COLORS.text }}
        >
          {name || "Unknown user"}
        </p>

        <p
          className="max-w-[180px] truncate text-xs"
          style={{ color: COLORS.textMuted }}
        >
          {email || "—"}
        </p>
      </div>
    </div>
  );
}

function EmptyState({ message }: { message: string }) {
  return (
    <div className="flex min-h-[220px] flex-col items-center justify-center text-center">
      <div
        className="flex h-12 w-12 items-center justify-center rounded-xl"
        style={{
          backgroundColor: COLORS.primaryLight,
          color: COLORS.primary,
        }}
      >
        <Eye size={22} />
      </div>

      <p
        className="mt-3 text-sm"
        style={{ color: COLORS.textSecondary }}
      >
        {message}
      </p>
    </div>
  );
}