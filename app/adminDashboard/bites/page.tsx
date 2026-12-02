
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  RefreshCw,
  UtensilsCrossed,
  CalendarDays,
  Users,
  Clock3,
  MapPin,
  ChevronLeft,
  ChevronRight,
  Eye,
  Filter,
  AlertCircle,
  CheckCircle2,
  X,
  Plus,
  Trash2,
} from "lucide-react";

import { useRouter } from "next/navigation";

import { COLORS } from "../../../lib/colors";
import {
  bitesApi,
  type BiteRecord,
  type BiteStatus,
} from "@/app/api/bites.api";
import {
  getCurrentUserRole,
} from "@/app/api/client";

// ==============================
// Types
// ==============================

interface BiteStats {
  total: number;
  draft: number;
  published: number;
  full: number;
  cancelled: number;
  completed: number;
  upcoming: number;
  totalParticipants: number;
}

interface Pagination {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage?: boolean;
  hasPreviousPage?: boolean;
}

type StatusFilter = "ALL" | BiteStatus;

const INITIAL_PAGINATION: Pagination = {
  total: 0,
  page: 1,
  limit: 10,
  totalPages: 1,
};

// ==============================
// Helpers
// ==============================

function getAuthToken() {
  if (typeof window === "undefined") return null;

  return (
    localStorage.getItem("accessToken") ||
    sessionStorage.getItem("accessToken")
  );
}

function formatDate(date?: string | Date | null) {
  if (!date) return "—";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "—";

  return parsedDate.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function formatNumber(value: number) {
  return Number(value || 0).toLocaleString("en-IN");
}

function getInitials(name?: string) {
  if (!name) return "H";

  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");
}

function formatStatus(status: string) {
  return status
    .toLowerCase()
    .replace(/_/g, " ")
    .replace(/\b\w/g, (character) => character.toUpperCase());
}

// ==============================
// Status Badge
// ==============================

function StatusBadge({ status }: { status: BiteStatus }) {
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

// ==============================
// Main Page
// ==============================

export default function AdminBitesPage() {
  const router = useRouter();

  const [bites, setBites] = useState<BiteRecord[]>([]);
  const [stats, setStats] = useState<BiteStats | null>(null);

  const [pagination, setPagination] = useState<Pagination>(
    INITIAL_PAGINATION,
  );

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] =
    useState<StatusFilter>("ALL");

  const [page, setPage] = useState(1);

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const [error, setError] = useState("");
  const [deletingBiteId, setDeletingBiteId] = useState<string | null>(
    null,
  );

  const [toast, setToast] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  // ==============================
  // User Role
  // ==============================

  const currentUserRole = getCurrentUserRole();
  const isSuperAdmin = currentUserRole === "SUPER_ADMIN";

  // ==============================
  // Fetch Bites
  // ==============================

  const fetchBites = useCallback(
    async (
      requestedPage = page,
      requestedSearch = search,
      requestedStatus = statusFilter,
    ) => {
      const token = getAuthToken();

      if (!token) {
        setLoading(false);
        setError("Your session has expired. Please log in again.");
        return;
      }

      try {
        setError("");

        const [bitesResponse, statsResponse] = await Promise.all([
          bitesApi.getAll(token, {
            page: requestedPage,
            limit: 10,
            search: requestedSearch.trim() || undefined,
            status:
              requestedStatus === "ALL"
                ? undefined
                : requestedStatus,
          }),
          bitesApi.getStats(token),
        ]);

        setBites(bitesResponse.data);
        setPagination(bitesResponse.pagination);
        setStats(statsResponse);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Unable to load bites. Please try again.",
        );
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [page, search, statusFilter],
  );

  // ==============================
  // Initial Fetch and Filters
  // ==============================

  useEffect(() => {
    const timer = window.setTimeout(
      () => fetchBites(page, search, statusFilter),
      search ? 350 : 0,
    );

    return () => window.clearTimeout(timer);
  }, [page, search, statusFilter, fetchBites]);

  // ==============================
  // Toast
  // ==============================

  useEffect(() => {
    if (!toast) return;

    const timer = window.setTimeout(() => {
      setToast(null);
    }, 3500);

    return () => window.clearTimeout(timer);
  }, [toast]);

  // ==============================
  // Refresh
  // ==============================

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchBites(page, search, statusFilter);
  };

  // ==============================
  // Delete Bite - Super Admin
  // ==============================

  const handleDeleteBite = async (bite: BiteRecord) => {
    if (!isSuperAdmin) {
      setToast({
        type: "error",
        message: "Only Super Admin can delete a Bite.",
      });
      return;
    }

    const confirmed = window.confirm(
      `Are you sure you want to delete "${bite.title}"? This Bite will no longer be publicly available.`,
    );

    if (!confirmed) return;

    const token = getAuthToken();

    if (!token) {
      setToast({
        type: "error",
        message: "Your session has expired. Please log in again.",
      });
      return;
    }

    try {
      setDeletingBiteId(bite.id);

      // API signature: delete(biteId, token)
      await bitesApi.delete(bite.id, token);

      setToast({
        type: "success",
        message: "Bite deleted successfully.",
      });

      await fetchBites(page, search, statusFilter);
    } catch (err) {
      setToast({
        type: "error",
        message:
          err instanceof Error
            ? err.message
            : "Unable to delete Bite. Please try again.",
      });
    } finally {
      setDeletingBiteId(null);
    }
  };

  // ==============================
  // Status Filters
  // ==============================

  const statusFilters: StatusFilter[] = [
    "ALL",
    "DRAFT",
    "PUBLISHED",
    "FULL",
    "CANCELLED",
    "COMPLETED",
  ];

  // ==============================
  // Statistics Cards
  // ==============================

  const statCards = useMemo(
    () => [
      {
        label: "Total Bites",
        value: stats?.total ?? 0,
        icon: UtensilsCrossed,
        color: COLORS.primary,
        background: COLORS.primaryLight,
      },
      {
        label: "Upcoming Bites",
        value: stats?.upcoming ?? 0,
        icon: CalendarDays,
        color: COLORS.info,
        background: COLORS.infoLight,
      },
      {
        label: "Total Participants",
        value: stats?.totalParticipants ?? 0,
        icon: Users,
        color: COLORS.success,
        background: COLORS.successLight,
      },
      {
        label: "Published Bites",
        value: stats?.published ?? 0,
        icon: Clock3,
        color: COLORS.warning,
        background: COLORS.warningLight,
      },
    ],
    [stats],
  );

  // ==============================
  // Render
  // ==============================

  return (
    <div className="space-y-6">
      {/* Toast */}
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
            <CheckCircle2
              size={19}
              color={COLORS.success}
            />
          ) : (
            <AlertCircle
              size={19}
              color={COLORS.error}
            />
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

      {/* Page Heading */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h2
              className="text-xl font-semibold sm:text-2xl"
              style={{ color: COLORS.text }}
            >
              Bites Management
            </h2>

            <span
              className="rounded-full px-2.5 py-1 text-[10px] font-semibold"
              style={{
                backgroundColor: COLORS.primaryLight,
                color: COLORS.primary,
              }}
            >
              Platform Management
            </span>
          </div>

          <p
            className="mt-1 text-sm"
            style={{ color: COLORS.textSecondary }}
          >
            Monitor and manage all gatherings hosted on BYOBite.
          </p>
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() =>
              router.push("/adminDashboard/bites/create-bite")
            }
            className="inline-flex items-center justify-center gap-2 cursor-pointer rounded-xl px-4 py-2.5 text-sm font-semibold transition hover:opacity-85"
            style={{
              backgroundColor: COLORS.primary,
              color: COLORS.textInverse,
            }}
          >
            <Plus size={16} />
            Create Bite
          </button>

          <button
            type="button"
            onClick={handleRefresh}
            disabled={refreshing || loading}
            className="inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition hover:opacity-80 disabled:opacity-60"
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
        </div>
      </section>

      {/* Error */}
      {error && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border px-4 py-3 text-sm"
          style={{
            backgroundColor: COLORS.errorLight,
            borderColor: COLORS.border,
            color: COLORS.error,
          }}
        >
          <AlertCircle size={18} className="mt-0.5 shrink-0" />

          <div className="flex-1">{error}</div>

          <button
            type="button"
            onClick={() => fetchBites(page, search, statusFilter)}
            className="font-semibold underline"
          >
            Retry
          </button>
        </div>
      )}

      {/* Statistics */}
      <section className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {statCards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.label}
              className="rounded-2xl border p-5 transition hover:-translate-y-0.5 hover:shadow-lg"
              style={{
                backgroundColor: COLORS.surface,
                borderColor: COLORS.border,
                boxShadow: `0 3px 15px ${COLORS.shadow}`,
              }}
            >
              <div className="flex items-center justify-between gap-3">
                <div
                  className="flex h-11 w-11 items-center justify-center rounded-xl"
                  style={{
                    backgroundColor: card.background,
                    color: card.color,
                  }}
                >
                  <Icon size={21} />
                </div>

                <span
                  className="text-2xl font-semibold tabular-nums"
                  style={{ color: COLORS.text }}
                >
                  {formatNumber(card.value)}
                </span>
              </div>

              <p
                className="mt-4 text-sm"
                style={{ color: COLORS.textSecondary }}
              >
                {card.label}
              </p>
            </div>
          );
        })}
      </section>

      {/* Status Overview */}
      <section
        className="rounded-2xl border p-5"
        style={{
          backgroundColor: COLORS.surface,
          borderColor: COLORS.border,
        }}
      >
        <div className="mb-4">
          <h3
            className="font-semibold"
            style={{ color: COLORS.text }}
          >
            Bite Overview
          </h3>

          <p
            className="mt-1 text-xs"
            style={{ color: COLORS.textMuted }}
          >
            Current distribution of gatherings by status
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
          {[
            {
              label: "Draft",
              value: stats?.draft ?? 0,
              color: COLORS.textSecondary,
              background: COLORS.background,
            },
            {
              label: "Published",
              value: stats?.published ?? 0,
              color: COLORS.success,
              background: COLORS.successLight,
            },
            {
              label: "Full",
              value: stats?.full ?? 0,
              color: COLORS.warning,
              background: COLORS.warningLight,
            },
            {
              label: "Cancelled",
              value: stats?.cancelled ?? 0,
              color: COLORS.error,
              background: COLORS.errorLight,
            },
            {
              label: "Completed",
              value: stats?.completed ?? 0,
              color: COLORS.info,
              background: COLORS.infoLight,
            },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-xl p-3"
              style={{ backgroundColor: item.background }}
            >
              <p
                className="text-xs font-medium"
                style={{ color: item.color }}
              >
                {item.label}
              </p>

              <p
                className="mt-2 text-xl font-bold"
                style={{ color: item.color }}
              >
                {formatNumber(item.value)}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Bites Table */}
      <section
        className="overflow-hidden rounded-2xl border"
        style={{
          backgroundColor: COLORS.surface,
          borderColor: COLORS.border,
        }}
      >
        {/* Filters */}
        <div
          className="flex flex-col gap-4 border-b p-4 sm:p-5"
          style={{ borderColor: COLORS.border }}
        >
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h3
                className="font-semibold"
                style={{ color: COLORS.text }}
              >
                All Bites
              </h3>

              <p
                className="mt-1 text-xs"
                style={{ color: COLORS.textMuted }}
              >
                {pagination.total} gatherings registered
              </p>
            </div>

            {/* Search */}
            <div className="relative w-full sm:max-w-[320px]">
              <Search
                size={17}
                className="absolute left-3.5 top-1/2 -translate-y-1/2"
                style={{ color: COLORS.textMuted }}
              />

              <input
                type="search"
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setPage(1);
                }}
                placeholder="Search title, host or location..."
                className="w-full rounded-xl border py-2.5 pl-10 pr-4 text-sm outline-none transition focus:ring-2"
                style={{
                  backgroundColor: COLORS.background,
                  borderColor: COLORS.border,
                  color: COLORS.text,
                  "--tw-ring-color": COLORS.focusRing,
                } as React.CSSProperties}
              />
            </div>
          </div>

          {/* Status Filters */}
          <div className="flex flex-wrap items-center gap-2">
            <Filter
              size={15}
              style={{ color: COLORS.textMuted }}
            />

            {statusFilters.map((status) => {
              const active = statusFilter === status;

              return (
                <button
                  key={status}
                  type="button"
                  onClick={() => {
                    setStatusFilter(status);
                    setPage(1);
                  }}
                  className="rounded-lg px-3 py-1.5 text-xs font-medium transition"
                  style={{
                    backgroundColor: active
                      ? COLORS.primary
                      : COLORS.background,
                    color: active
                      ? COLORS.textInverse
                      : COLORS.textSecondary,
                  }}
                >
                  {status === "ALL"
                    ? "All Bites"
                    : formatStatus(status)}
                </button>
              );
            })}
          </div>
        </div>

        {/* Loading / Empty / Table */}
        {loading && bites.length === 0 ? (
          <div className="flex min-h-[300px] flex-col items-center justify-center gap-3">
            <RefreshCw
              size={27}
              className="animate-spin"
              color={COLORS.primary}
            />

            <p
              className="text-sm"
              style={{ color: COLORS.textSecondary }}
            >
              Loading bites...
            </p>
          </div>
        ) : !loading && bites.length === 0 ? (
          <div className="flex min-h-[300px] flex-col items-center justify-center px-5 text-center">
            <div
              className="flex h-14 w-14 items-center justify-center rounded-2xl"
              style={{
                backgroundColor: COLORS.primaryLight,
                color: COLORS.primary,
              }}
            >
              <UtensilsCrossed size={27} />
            </div>

            <h3
              className="mt-4 text-base font-semibold"
              style={{ color: COLORS.text }}
            >
              {search || statusFilter !== "ALL"
                ? "No matching bites found"
                : "No bites created yet"}
            </h3>

            <p
              className="mt-1 max-w-sm text-sm"
              style={{ color: COLORS.textMuted }}
            >
              {search || statusFilter !== "ALL"
                ? "Try changing your search or status filter."
                : "Gatherings created by hosts will appear here."}
            </p>
          </div>
        ) : (
          <>
            {/* Desktop Table */}
            <div className="max-h-[650px] overflow-auto">
              <table className="w-full min-w-[1050px] text-left">
                <thead
                  className="sticky top-0 z-20"
                  style={{ backgroundColor: COLORS.background }}
                >
                  <tr>
                    {[
                      "Bite",
                      "Host",
                      "Location",
                      "Date",
                      "Capacity",
                      "Status",
                      "Action",
                    ].map((heading) => (
                      <th
                        key={heading}
                        className="px-5 py-4 text-xs font-semibold uppercase tracking-wider"
                        style={{ color: COLORS.textMuted }}
                      >
                        {heading}
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody>
                  {bites.map((bite) => (
                    <tr
                      key={bite.id}
                      className="border-t transition hover:bg-black/[0.02]"
                      style={{ borderColor: COLORS.borderLight }}
                    >
                      {/* Bite */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div
                            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                            style={{
                              backgroundColor: COLORS.primaryLight,
                              color: COLORS.primary,
                            }}
                          >
                            <UtensilsCrossed size={18} />
                          </div>

                          <div className="min-w-0">
                            <p
                              className="max-w-[220px] truncate text-sm font-semibold"
                              style={{ color: COLORS.text }}
                            >
                              {bite.title}
                            </p>

                            <p
                              className="mt-0.5 text-xs"
                              style={{ color: COLORS.textMuted }}
                            >
                              {bite.category || "Uncategorised"}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Host */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2.5">
                          {bite.host?.profileImage ? (
                            <img
                              src={bite.host.profileImage}
                              alt={bite.host.fullName}
                              className="h-9 w-9 rounded-full object-cover"
                            />
                          ) : (
                            <div
                              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold"
                              style={{
                                backgroundColor: COLORS.primaryLight,
                                color: COLORS.primary,
                              }}
                            >
                              {getInitials(bite.host?.fullName)}
                            </div>
                          )}

                          <div className="min-w-0">
                            <p
                              className="max-w-[150px] truncate text-sm font-medium"
                              style={{ color: COLORS.text }}
                            >
                              {bite.host?.fullName || "Unknown host"}
                            </p>

                            <p
                              className="max-w-[150px] truncate text-xs"
                              style={{ color: COLORS.textMuted }}
                            >
                              {bite.host?.email || "—"}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Location */}
                      <td className="px-5 py-4">
                        <div
                          className="flex max-w-[180px] items-center gap-1.5 text-xs"
                          style={{ color: COLORS.textSecondary }}
                        >
                          <MapPin
                            size={13}
                            className="shrink-0"
                          />

                          <span className="truncate">
                            {[bite.city, bite.countryCode]
                              .filter(Boolean)
                              .join(", ") || "—"}
                          </span>
                        </div>
                      </td>

                      {/* Date */}
                      <td className="whitespace-nowrap px-5 py-4">
                        <div
                          className="flex items-center gap-2 text-xs"
                          style={{ color: COLORS.textSecondary }}
                        >
                          <CalendarDays size={14} />
                          {formatDate(bite.startDate)}
                        </div>
                      </td>

                      {/* Capacity */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2 text-xs">
                          <Users size={14} color={COLORS.textMuted} />

                          <span style={{ color: COLORS.text }}>
                            {formatNumber(bite._count?.bookings ?? 0)}
                          </span>

                          <span style={{ color: COLORS.textMuted }}>
                            / {formatNumber(bite.maxParticipants)}
                          </span>
                        </div>
                      </td>

                      {/* Status */}
                      <td className="px-5 py-4">
                        <StatusBadge status={bite.status} />
                      </td>

                      {/* Action */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-1">
                          <Link
                            href={`/adminDashboard/bites/${bite.id}`}
                            title="View bite details"
                            aria-label={`View ${bite.title}`}
                            className="inline-flex h-9 w-9 items-center justify-center rounded-lg transition hover:bg-black/5"
                            style={{ color: COLORS.primary }}
                          >
                            <Eye size={17} />
                          </Link>

                          {/* Delete is visible only to SUPER_ADMIN */}
                          {isSuperAdmin && (
                            <button
                              type="button"
                              title="Delete bite"
                              aria-label={`Delete ${bite.title}`}
                              disabled={deletingBiteId === bite.id}
                              onClick={() => handleDeleteBite(bite)}
                              className="inline-flex h-9 w-9 items-center justify-center cursor-pointer rounded-lg transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                              style={{ color: "#DC2626" }}
                            >
                              {deletingBiteId === bite.id ? (
                                <RefreshCw
                                  size={16}
                                  className="animate-spin"
                                />
                              ) : (
                                <Trash2 size={17} />
                              )}
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div
              className="sticky bottom-0 z-20 flex flex-col gap-3 border-t px-5 py-4 shadow-[0_-4px_12px_rgba(0,0,0,0.03)] sm:flex-row sm:items-center sm:justify-between"
              style={{
                borderColor: COLORS.border,
                backgroundColor: COLORS.surface,
              }}
            >
              <p
                className="text-xs"
                style={{ color: COLORS.textSecondary }}
              >
                Page {pagination.page} of{" "}
                {Math.max(1, pagination.totalPages)}
                {" · "}
                {formatNumber(pagination.total)} total bites
              </p>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={pagination.page <= 1 || loading}
                  onClick={() =>
                    setPage((current) => Math.max(1, current - 1))
                  }
                  className="inline-flex items-center gap-1 rounded-lg border px-3 py-2 text-xs font-medium disabled:cursor-not-allowed disabled:opacity-40"
                  style={{
                    borderColor: COLORS.border,
                    color: COLORS.text,
                  }}
                >
                  <ChevronLeft size={15} />
                  Previous
                </button>

                <button
                  type="button"
                  disabled={
                    pagination.page >= pagination.totalPages ||
                    loading
                  }
                  onClick={() =>
                    setPage((current) => current + 1)
                  }
                  className="inline-flex items-center gap-1 rounded-lg border px-3 py-2 text-xs font-medium disabled:cursor-not-allowed disabled:opacity-40"
                  style={{
                    borderColor: COLORS.border,
                    color: COLORS.text,
                  }}
                >
                  Next
                  <ChevronRight size={15} />
                </button>
              </div>
            </div>
          </>
        )}
      </section>
    </div>
  );
}
