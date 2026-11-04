
"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Users,
  UtensilsCrossed,
  CalendarDays,
  UserPlus,
  CreditCard,
  RefreshCw,
  TrendingUp,
  ShieldCheck,
  AlertCircle,
  ArrowUpRight,
} from "lucide-react";

import { COLORS } from "../../lib/colors";
import { api } from "@/app/api/client";

// ==============================
// Types
// ==============================

interface RoleStat {
  _count: {
    _all: number;
  };
  role: string;
}

interface StatusStat {
  status: string;
  _count: {
    _all: number;
  };
}

interface DashboardStats {
  totalUsers: number;
  totalBites: number;
  totalBookings: number;
  totalJoinRequests: number;
  totalPayments: number;
  usersByRole: RoleStat[];
  bitesByStatus: StatusStat[];
  bookingsByStatus: StatusStat[];
  paymentsByStatus: StatusStat[];
}

interface DashboardResponse {
  message: string;
  data: DashboardStats;
}

// ==============================
// Helpers
// ==============================

const formatNumber = (value: number) =>
  new Intl.NumberFormat("en-IN").format(value);

const formatLabel = (value: string) =>
  value
    .replace(/_/g, " ")
    .toLowerCase()
    .replace(/\b\w/g, (char) => char.toUpperCase());

// ==============================
// Dashboard Page
// ==============================

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const fetchDashboard = useCallback(async (isRefresh = false) => {
    try {
      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      setError("");

      const token =
        localStorage.getItem("accessToken") ||
        sessionStorage.getItem("accessToken");

      if (!token) {
        throw new Error("Your session has expired. Please log in again.");
      }

      const response = await api.get<DashboardResponse>(
        "/admin/dashboard",
        token
      );

      setStats(response.data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load dashboard statistics."
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchDashboard();
  }, [fetchDashboard]);

  // ==============================
  // Stat Cards
  // ==============================

  const statCards = [
    {
      title: "Total Users",
      value: stats?.totalUsers ?? 0,
      description: "Registered platform users",
      icon: Users,
      color: COLORS.primary,
      background: COLORS.primaryLight,
    },
    {
      title: "Total Bites",
      value: stats?.totalBites ?? 0,
      description: "Created gatherings",
      icon: UtensilsCrossed,
      color: COLORS.secondary,
      background: "#F9EAE3",
    },
    {
      title: "Total Bookings",
      value: stats?.totalBookings ?? 0,
      description: "Platform bookings",
      icon: CalendarDays,
      color: COLORS.info,
      background: COLORS.infoLight,
    },
    {
      title: "Join Requests",
      value: stats?.totalJoinRequests ?? 0,
      description: "Requests to join bites",
      icon: UserPlus,
      color: COLORS.warning,
      background: COLORS.warningLight,
    },
    {
      title: "Total Payments",
      value: stats?.totalPayments ?? 0,
      description: "Payment records",
      icon: CreditCard,
      color: COLORS.success,
      background: COLORS.successLight,
    },
  ];

  // ==============================
  // Loading State
  // ==============================

  if (loading) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4">
        <div
          className="h-10 w-10 animate-spin rounded-full border-[3px] border-t-transparent"
          style={{
            borderColor: COLORS.primaryLight,
            borderTopColor: COLORS.primary,
          }}
        />

        <p className="text-sm" style={{ color: COLORS.textSecondary }}>
          Loading dashboard statistics...
        </p>
      </div>
    );
  }

  // ==============================
  // Error State
  // ==============================

  if (error && !stats) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div
          className="w-full max-w-md rounded-2xl border p-7 text-center"
          style={{
            backgroundColor: COLORS.surface,
            borderColor: COLORS.border,
          }}
        >
          <div
            className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl"
            style={{ backgroundColor: COLORS.errorLight }}
          >
            <AlertCircle size={24} color={COLORS.error} />
          </div>

          <h2
            className="text-lg font-semibold"
            style={{ color: COLORS.text }}
          >
            Unable to load dashboard
          </h2>

          <p className="mt-2 text-sm" style={{ color: COLORS.textSecondary }}>
            {error}
          </p>

          <button
            type="button"
            onClick={() => fetchDashboard()}
            className="mt-6 inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
            style={{
              backgroundColor: COLORS.primary,
              color: COLORS.textInverse,
            }}
          >
            <RefreshCw size={16} />
            Try again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">

      {/* Page Heading */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <h2
              className="text-xl font-semibold sm:text-2xl"
              style={{ color: COLORS.text }}
            >
              Platform Overview
            </h2>

            <span
              className="rounded-full px-2.5 py-1 text-[10px] font-semibold"
              style={{
                backgroundColor: COLORS.successLight,
                color: COLORS.success,
              }}
            >
              Live Data
            </span>
          </div>

          <p className="mt-1 text-sm" style={{ color: COLORS.textSecondary }}>
            Monitor your BYOBite platform activity and performance.
          </p>
        </div>

        <button
          type="button"
          onClick={() => fetchDashboard(true)}
          disabled={refreshing}
          className="inline-flex items-center justify-center gap-2 self-start rounded-xl border px-4 py-2.5 text-sm font-medium transition hover:bg-white disabled:opacity-60 sm:self-auto"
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
          {refreshing ? "Refreshing..." : "Refresh"}
        </button>
      </section>

      {/* Refresh Error */}
      {error && (
        <div
          role="alert"
          className="rounded-xl border px-4 py-3 text-sm"
          style={{
            backgroundColor: COLORS.errorLight,
            borderColor: "#F2C9C5",
            color: COLORS.error,
          }}
        >
          {error}
        </div>
      )}

      {/* Statistics Cards */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h3
            className="text-sm font-semibold"
            style={{ color: COLORS.text }}
          >
            Key Statistics
          </h3>

          <span className="text-xs" style={{ color: COLORS.textMuted }}>
            Platform totals
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {statCards.map((card) => {
            const Icon = card.icon;

            return (
              <div
                key={card.title}
                className="group rounded-2xl border p-5 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
                style={{
                  backgroundColor: COLORS.surface,
                  borderColor: COLORS.border,
                  boxShadow: `0 3px 15px ${COLORS.shadow}`,
                }}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p
                      className="text-sm font-medium"
                      style={{ color: COLORS.textSecondary }}
                    >
                      {card.title}
                    </p>

                    <h3
                      className="mt-3 text-3xl font-bold tracking-tight"
                      style={{ color: COLORS.text }}
                    >
                      {formatNumber(card.value)}
                    </h3>
                  </div>

                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-xl"
                    style={{
                      backgroundColor: card.background,
                      color: card.color,
                    }}
                  >
                    <Icon size={23} />
                  </div>
                </div>

                <div className="mt-5 flex items-center gap-1.5">
                  <ArrowUpRight
                    size={14}
                    style={{ color: COLORS.textMuted }}
                  />

                  <p
                    className="text-xs"
                    style={{ color: COLORS.textMuted }}
                  >
                    {card.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Platform Breakdown */}
      <section className="grid grid-cols-1 gap-5 xl:grid-cols-2">

        {/* Users by Role */}
        <div
          className="rounded-2xl border p-5 sm:p-6"
          style={{
            backgroundColor: COLORS.surface,
            borderColor: COLORS.border,
          }}
        >
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h3
                className="text-base font-semibold"
                style={{ color: COLORS.text }}
              >
                Users by Role
              </h3>

              <p
                className="mt-1 text-xs"
                style={{ color: COLORS.textMuted }}
              >
                Distribution of registered accounts
              </p>
            </div>

            <div
              className="flex h-10 w-10 items-center justify-center rounded-xl"
              style={{
                backgroundColor: COLORS.primaryLight,
                color: COLORS.primary,
              }}
            >
              <ShieldCheck size={20} />
            </div>
          </div>

          {stats?.usersByRole?.length ? (
            <div className="space-y-5">
              {stats.usersByRole.map((item) => {
                const count = item._count._all;
                const percentage = stats.totalUsers
                  ? (count / stats.totalUsers) * 100
                  : 0;

                return (
                  <div key={item.role}>
                    <div className="mb-2 flex items-center justify-between">
                      <span
                        className="text-sm font-medium"
                        style={{ color: COLORS.textSecondary }}
                      >
                        {formatLabel(item.role)}
                      </span>

                      <span
                        className="text-sm font-semibold"
                        style={{ color: COLORS.text }}
                      >
                        {formatNumber(count)}
                      </span>
                    </div>

                    <div
                      className="h-2.5 overflow-hidden rounded-full"
                      style={{ backgroundColor: COLORS.background }}
                    >
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${percentage}%`,
                          backgroundColor:
                            item.role === "SUPER_ADMIN"
                              ? COLORS.secondary
                              : COLORS.primary,
                        }}
                      />
                    </div>

                    <p
                      className="mt-1.5 text-[11px]"
                      style={{ color: COLORS.textMuted }}
                    >
                      {percentage.toFixed(1)}% of total users
                    </p>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="py-8 text-center text-sm" style={{ color: COLORS.textMuted }}>
              No role statistics available.
            </p>
          )}
        </div>

        {/* Bite Status */}
        <div
          className="rounded-2xl border p-5 sm:p-6"
          style={{
            backgroundColor: COLORS.surface,
            borderColor: COLORS.border,
          }}
        >
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h3
                className="text-base font-semibold"
                style={{ color: COLORS.text }}
              >
                Bites by Status
              </h3>

              <p
                className="mt-1 text-xs"
                style={{ color: COLORS.textMuted }}
              >
                Current bite status distribution
              </p>
            </div>

            <div
              className="flex h-10 w-10 items-center justify-center rounded-xl"
              style={{
                backgroundColor: "#F9EAE3",
                color: COLORS.secondary,
              }}
            >
              <UtensilsCrossed size={20} />
            </div>
          </div>

          {stats?.bitesByStatus?.length ? (
            <div className="space-y-4">
              {stats.bitesByStatus.map((item) => (
                <div
                  key={item.status}
                  className="flex items-center justify-between rounded-xl p-3"
                  style={{ backgroundColor: COLORS.background }}
                >
                  <span
                    className="text-sm font-medium"
                    style={{ color: COLORS.textSecondary }}
                  >
                    {formatLabel(item.status)}
                  </span>

                  <span
                    className="rounded-lg px-3 py-1 text-sm font-semibold"
                    style={{
                      backgroundColor: COLORS.primaryLight,
                      color: COLORS.primary,
                    }}
                  >
                    {formatNumber(item._count._all)}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex min-h-[150px] flex-col items-center justify-center text-center">
              <UtensilsCrossed
                size={28}
                style={{ color: COLORS.textMuted }}
              />

              <p
                className="mt-3 text-sm font-medium"
                style={{ color: COLORS.textSecondary }}
              >
                No bites created yet
              </p>

              <p
                className="mt-1 text-xs"
                style={{ color: COLORS.textMuted }}
              >
                Bite activity will appear here.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Booking and Payment Status */}
      <section className="grid grid-cols-1 gap-5 xl:grid-cols-2">

        {[
          {
            title: "Bookings by Status",
            description: "Booking activity across the platform",
            icon: CalendarDays,
            items: stats?.bookingsByStatus ?? [],
          },
          {
            title: "Payments by Status",
            description: "Payment transaction distribution",
            icon: CreditCard,
            items: stats?.paymentsByStatus ?? [],
          },
        ].map((section) => {
          const Icon = section.icon;

          return (
            <div
              key={section.title}
              className="rounded-2xl border p-5 sm:p-6"
              style={{
                backgroundColor: COLORS.surface,
                borderColor: COLORS.border,
              }}
            >
              <div className="mb-5 flex items-center gap-3">
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-xl"
                  style={{
                    backgroundColor: COLORS.infoLight,
                    color: COLORS.info,
                  }}
                >
                  <Icon size={20} />
                </div>

                <div>
                  <h3
                    className="text-base font-semibold"
                    style={{ color: COLORS.text }}
                  >
                    {section.title}
                  </h3>

                  <p
                    className="mt-1 text-xs"
                    style={{ color: COLORS.textMuted }}
                  >
                    {section.description}
                  </p>
                </div>
              </div>

              {section.items.length ? (
                <div className="space-y-3">
                  {section.items.map((item) => (
                    <div
                      key={item.status}
                      className="flex items-center justify-between rounded-xl p-3"
                      style={{ backgroundColor: COLORS.background }}
                    >
                      <span
                        className="text-sm"
                        style={{ color: COLORS.textSecondary }}
                      >
                        {formatLabel(item.status)}
                      </span>

                      <span
                        className="text-sm font-semibold"
                        style={{ color: COLORS.text }}
                      >
                        {formatNumber(item._count._all)}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p
                  className="py-7 text-center text-sm"
                  style={{ color: COLORS.textMuted }}
                >
                  No records available yet.
                </p>
              )}
            </div>
          );
        })}
      </section>

      {/* Footer */}
      <footer
        className="border-t pt-5 text-center text-xs"
        style={{
          borderColor: COLORS.border,
          color: COLORS.textMuted,
        }}
      >
        BYOBite Admin Dashboard · Platform Overview
      </footer>
    </div>
  );
}
