
"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import {
  ArrowRight,
  CalendarDays,
  CalendarPlus,
  Clock3,
  MapPin,
  Users,
  Utensils,
  Plus,
  Compass,
  Sparkles,
  Heart,
  UtensilsCrossed,
  RefreshCw,
  AlertCircle,
} from "lucide-react";

import { COLORS } from "@/lib/colors";
import Header from "@/components/Header";
import {
  getUserDashboard,
  type UserDashboardResponse,
  type DashboardBite,
} from "@/app/api/userDashboard.api";

// =====================================================
// TYPES
// =====================================================

type ActivityTab = "joined" | "hosted";

interface Bite {
  id: string;
  title: string;
  location: string;
  date: string;
  time: string;
  image?: string;
  category?: string;
  status?: string;
  activityType?: "HOSTED" | "JOINED";
  guestCount?: number;
  maxParticipants?: number;
}

// =====================================================
// HELPERS
// =====================================================

function formatBiteDate(value: string) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "Date unavailable";

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function formatBiteTime(start: string, end: string) {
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

  const startTime = startDate.toLocaleTimeString("en-IN", options);
  const endTime = endDate.toLocaleTimeString("en-IN", options);

  return `${startTime} - ${endTime}`;
}

function mapDashboardBite(bite: DashboardBite): Bite {
  return {
    id: bite.id,
    title: bite.title,
    location: [
      bite.venueName,
      bite.city,
      bite.country,
    ]
      .filter(Boolean)
      .join(", "),
    date: formatBiteDate(bite.startDate),
    time: formatBiteTime(bite.startDate, bite.endDate),
    image: bite.coverImage || undefined,
    category: bite.category,
    status: bite.status,
    activityType: bite.activityType,
    guestCount: bite.guestCount,
    maxParticipants: bite.maxParticipants,
  };
}

// =====================================================
// DASHBOARD PAGE
// =====================================================

export default function UserDashboardPage() {
  const [activeTab, setActiveTab] = useState<ActivityTab>("joined");

  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");

  const [dashboard, setDashboard] =
    useState<UserDashboardResponse | null>(null);

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  // =====================================================
  // FETCH DASHBOARD
  // =====================================================

  const fetchDashboard = useCallback(async (isRefresh = false) => {
    try {
      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      setError("");

      const dashboardData = await getUserDashboard();

      if (!dashboardData?.user) {
        throw new Error("Invalid dashboard response.");
      }

      setDashboard(dashboardData);

      setUserName(dashboardData.user.fullName);
      setUserEmail(dashboardData.user.email);

      // Keep locally stored user information synchronized.
      const storage = localStorage.getItem("accessToken")
        ? localStorage
        : sessionStorage;

      storage.setItem("userName", dashboardData.user.fullName);
      storage.setItem("userEmail", dashboardData.user.email);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load your dashboard. Please try again.",
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchDashboard();
  }, [fetchDashboard]);

  // =====================================================
  // DASHBOARD DATA
  // =====================================================

  const activity = dashboard?.stats ?? {
    upcoming: 0,
    joined: 0,
    hosted: 0,
    total: 0,
  };

 const upcomingBites: Bite[] =
  dashboard?.upcomingBites.map((bite: DashboardBite) =>
    mapDashboardBite(bite)
  ) ?? [];

const joinedBites: Bite[] =
  dashboard?.joinedBites.map((bite: DashboardBite) => ({
    ...mapDashboardBite(bite),
    activityType: "JOINED",
  })) ?? [];

const hostedBites: Bite[] =
  dashboard?.hostedBites.map((bite: DashboardBite) => ({
    ...mapDashboardBite(bite),
    activityType: "HOSTED",
  })) ?? [];

const displayedBites =
  activeTab === "joined" ? joinedBites : hostedBites;

  // =====================================================
  // STAT CARDS
  // =====================================================

  const stats = [
    {
      title: "Upcoming Bites",
      value: activity.upcoming,
      description: "Your next gatherings",
      icon: CalendarDays,
      color: COLORS.info,
      background: COLORS.infoLight,
    },
    {
      title: "Joined Bites",
      value: activity.joined,
      description: "Bites you've joined",
      icon: Users,
      color: COLORS.primary,
      background: COLORS.primaryLight,
    },
    {
      title: "Hosted Bites",
      value: activity.hosted,
      description: "Bites you've created",
      icon: CalendarPlus,
      color: COLORS.success,
      background: COLORS.successLight,
    },
    {
      title: "Total Bites",
      value: activity.total,
      description: "Your overall activity",
      icon: Utensils,
      color: COLORS.secondary,
      background: COLORS.warningLight,
    },
  ];

  // =====================================================
  // RENDER
  // =====================================================

  return (
    <main
      className="min-h-screen pb-8 px-4 sm:px-6 lg:px-8"
      style={{ backgroundColor: COLORS.background }}
    >
      <Header />

      <div className="mx-auto mt-4 max-w-7xl space-y-8">
        {/* Loading State */}

        {loading && (
          <div
            className="flex items-center justify-center gap-3 rounded-2xl border p-10"
            style={{
              backgroundColor: COLORS.surface,
              borderColor: COLORS.border,
              color: COLORS.textSecondary,
            }}
          >
            <RefreshCw size={20} className="animate-spin" />
            <span className="text-sm font-medium">
              Loading your BYOBite dashboard...
            </span>
          </div>
        )}

        {/* Error State */}

        {!loading && error && (
          <div
            className="rounded-2xl border p-8 text-center"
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
              className="mt-4 text-lg font-semibold"
              style={{ color: COLORS.text }}
            >
              Unable to load your dashboard
            </h2>

            <p
              className="mt-2 text-sm"
              style={{ color: COLORS.textSecondary }}
            >
              {error}
            </p>

            <button
              type="button"
              onClick={() => fetchDashboard()}
              className="mt-5 inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition hover:opacity-90"
              style={{
                backgroundColor: COLORS.primary,
                color: COLORS.textInverse,
              }}
            >
              <RefreshCw size={16} />
              Try again
            </button>
          </div>
        )}

        {/* Dashboard Content */}

        {!loading && !error && dashboard && (
          <>
            {/* Welcome Section */}

            <section
              className="relative isolate hidden overflow-hidden rounded-3xl p-6 shadow-xl sm:block sm:p-9 lg:p-10"
              style={{
                background: `linear-gradient(120deg, ${COLORS.primary} 0%, ${COLORS.secondary} 100%)`,
                color: COLORS.textInverse,
              }}
            >
              <div
                className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full opacity-15 blur-3xl"
                style={{ backgroundColor: COLORS.textInverse }}
              />

              <div
                className="pointer-events-none absolute -bottom-32 left-1/3 h-64 w-64 rounded-full opacity-10 blur-3xl"
                style={{ backgroundColor: COLORS.textInverse }}
              />

              <div className="pointer-events-none absolute right-8 top-8 hidden opacity-10 sm:block">
                <UtensilsCrossed size={110} strokeWidth={1} />
              </div>

              <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
                <div className="max-w-xl">
                  <div
                    className="mb-5 inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold backdrop-blur-md"
                    style={{
                      backgroundColor: "rgba(255,255,255,0.13)",
                      borderColor: "rgba(255,255,255,0.22)",
                      color: COLORS.textInverse,
                    }}
                  >
                    <Sparkles size={14} />
                    Your BYOBite space
                    <span className="ml-1 h-1.5 w-1.5 rounded-full bg-green-300" />
                  </div>

                  <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                    Welcome back{userName ? "," : ""}
                    <span className="block">
                      {userName || "Food Explorer"}!
                    </span>
                  </h1>

                  <p
                    className="mt-2 text-sm font-medium sm:text-base"
                    style={{ color: "rgba(255,255,255,0.78)" }}
                  >
                    {userEmail}
                  </p>

                  <p
                    className="mt-4 max-w-lg text-sm leading-7 sm:text-base"
                    style={{ color: "rgba(255,255,255,0.88)" }}
                  >
                    Your next great conversation could start over a bite.
                    Discover gatherings, meet new people, or bring everyone
                    together by hosting your own.
                  </p>
                </div>

                <div className="relative flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
                  <Link
                    href="/join-a-bite"
                    className="group inline-flex items-center justify-center gap-3 rounded-2xl px-6 py-4 text-sm font-bold shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                    style={{
                      backgroundColor: COLORS.textInverse,
                      color: COLORS.primary,
                    }}
                  >
                    <span
                      className="flex h-9 w-9 items-center justify-center rounded-xl"
                      style={{
                        backgroundColor: `${COLORS.primary}12`,
                      }}
                    >
                      <Compass size={19} />
                    </span>

                    <span>Find a Bite</span>

                    <ArrowRight
                      size={17}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </Link>

                  <Link
                    href="/host-a-bite"
                    className="group inline-flex items-center justify-center gap-3 rounded-2xl border px-6 py-4 text-sm font-bold backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:bg-white/10"
                    style={{
                      borderColor: "rgba(255,255,255,0.35)",
                      color: COLORS.textInverse,
                    }}
                  >
                    <span
                      className="flex h-9 w-9 items-center justify-center rounded-xl"
                      style={{
                        backgroundColor: "rgba(255,255,255,0.13)",
                      }}
                    >
                      <Plus size={20} />
                    </span>

                    <span>Host a Bite</span>

                    <ArrowRight
                      size={17}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </Link>
                </div>
              </div>

              <div
                className="relative z-10 mt-8 flex items-center gap-2 border-t pt-5 text-xs font-medium sm:mt-10"
                style={{
                  borderColor: "rgba(255,255,255,0.18)",
                  color: "rgba(255,255,255,0.75)",
                }}
              >
                <Heart size={14} />
                Discover places. Meet people. Share a bite.
              </div>
            </section>

            {/* Mobile Welcome */}

            <section
              className="rounded-2xl p-5 shadow-sm sm:hidden"
              style={{
                background: `linear-gradient(120deg, ${COLORS.primary} 0%, ${COLORS.secondary} 100%)`,
                color: COLORS.textInverse,
              }}
            >
              <div className="flex items-center gap-2 text-xs font-semibold">
                <Sparkles size={14} />
                Your BYOBite space
              </div>

              <h1 className="mt-3 text-2xl font-bold">
                Welcome back{userName ? "," : ""}
                <span className="block">
                  {userName || "Food Explorer"}!
                </span>
              </h1>

              <p className="mt-2 text-sm opacity-80">
                {userEmail}
              </p>

              <p className="mt-3 text-sm leading-6 opacity-90">
                Your next great conversation could start over a bite.
                Discover gatherings, meet new people, or host your own.
              </p>

              <div className="mt-5 flex flex-col gap-3">
                <Link
                  href="/join-a-bite"
                  className="flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold"
                  style={{
                    backgroundColor: COLORS.textInverse,
                    color: COLORS.primary,
                  }}
                >
                  <Compass size={17} />
                  Find a Bite
                  <ArrowRight size={16} />
                </Link>

                <Link
                  href="/host-a-bite"
                  className="flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-bold"
                  style={{
                    borderColor: "rgba(255,255,255,0.35)",
                    color: COLORS.textInverse,
                  }}
                >
                  <Plus size={18} />
                  Host a Bite
                  <ArrowRight size={16} />
                </Link>
              </div>
            </section>

            {/* My Activity */}

            <section>
              <div className="mb-5">
                <h2
                  className="text-xl font-bold sm:text-2xl"
                  style={{ color: COLORS.text }}
                >
                  My Activity
                </h2>

                <p
                  className="mt-1 text-sm"
                  style={{ color: COLORS.textSecondary }}
                >
                  Your BYOBite journey at a glance.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((stat) => {
                  const Icon = stat.icon;

                  return (
                    <div
                      key={stat.title}
                      className="rounded-2xl border p-5 transition-all duration-200 hover:-translate-y-1"
                      style={{
                        backgroundColor: COLORS.surface,
                        borderColor: COLORS.border,
                        boxShadow: `0 4px 16px ${COLORS.shadow}`,
                      }}
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className="text-sm font-medium"
                          style={{ color: COLORS.textSecondary }}
                        >
                          {stat.title}
                        </span>

                        <div
                          className="flex h-10 w-10 items-center justify-center rounded-xl"
                          style={{
                            backgroundColor: stat.background,
                            color: stat.color,
                          }}
                        >
                          <Icon size={19} />
                        </div>
                      </div>

                      <div className="mt-5 flex items-end justify-between">
                        <span
                          className="text-3xl font-bold tracking-tight"
                          style={{ color: COLORS.text }}
                        >
                          {stat.value}
                        </span>
                      </div>

                      <p
                        className="mt-1 text-xs"
                        style={{ color: COLORS.textMuted }}
                      >
                        {stat.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Upcoming Bites */}

            <section>
              <div className="mb-5 flex items-center justify-between gap-3">
                <div>
                  <h2
                    className="text-xl font-bold sm:text-2xl"
                    style={{ color: COLORS.text }}
                  >
                    Upcoming Bites
                  </h2>

                  <p
                    className="mt-1 text-sm"
                    style={{ color: COLORS.textSecondary }}
                  >
                    Gatherings coming up next.
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => fetchDashboard(true)}
                    disabled={refreshing}
                    title="Refresh dashboard"
                    className="flex h-9 w-9 items-center justify-center rounded-xl border transition hover:opacity-70 disabled:opacity-50"
                    style={{
                      backgroundColor: COLORS.surface,
                      borderColor: COLORS.border,
                      color: COLORS.textSecondary,
                    }}
                  >
                    <RefreshCw
                      size={16}
                      className={refreshing ? "animate-spin" : ""}
                    />
                  </button>

                  <Link
                    href="/join-a-bite"
                    className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold transition hover:opacity-70"
                    style={{ color: COLORS.primary }}
                  >
                    Explore Bites
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </div>

              {upcomingBites.length === 0 ? (
                <div
                  className="rounded-2xl border px-5 py-10 text-center sm:py-12"
                  style={{
                    backgroundColor: COLORS.surface,
                    borderColor: COLORS.border,
                  }}
                >
                  <div
                    className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl"
                    style={{
                      backgroundColor: COLORS.primaryLight,
                      color: COLORS.primary,
                    }}
                  >
                    <CalendarDays size={25} />
                  </div>

                  <h3
                    className="mt-4 font-semibold"
                    style={{ color: COLORS.text }}
                  >
                    No upcoming Bites yet
                  </h3>

                  <p
                    className="mx-auto mt-2 max-w-sm text-sm leading-6"
                    style={{ color: COLORS.textSecondary }}
                  >
                    Your next great gathering could be just around the corner.
                    Find a Bite and make some new connections.
                  </p>

                  <Link
                    href="/join-a-bite"
                    className="mt-5 inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition hover:opacity-90"
                    style={{
                      backgroundColor: COLORS.primary,
                      color: COLORS.textInverse,
                    }}
                  >
                    Find a Bite
                    <ArrowRight size={16} />
                  </Link>
                </div>
              ) : (
                <BiteList bites={upcomingBites} />
              )}
            </section>

            {/* Joined and Hosted Bites */}

            <section>
              <div className="mb-5">
                <h2
                  className="text-xl font-bold sm:text-2xl"
                  style={{ color: COLORS.text }}
                >
                  Your Bites
                </h2>

                <p
                  className="mt-1 text-sm"
                  style={{ color: COLORS.textSecondary }}
                >
                  Keep track of the gatherings you're part of.
                </p>
              </div>

              {/* Tabs */}

              <div
                className="mb-5 inline-flex rounded-xl border p-1"
                style={{
                  backgroundColor: COLORS.surface,
                  borderColor: COLORS.border,
                }}
              >
                <button
                  type="button"
                  onClick={() => setActiveTab("joined")}
                  className="rounded-lg px-5 py-2.5 text-sm cursor-pointer font-semibold transition"
                  style={{
                    backgroundColor:
                      activeTab === "joined"
                        ? COLORS.primary
                        : "transparent",
                    color:
                      activeTab === "joined"
                        ? COLORS.textInverse
                        : COLORS.textSecondary,
                  }}
                >
                  Joined Bites ({activity.joined})
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab("hosted")}
                  className="rounded-lg px-5 py-2.5 text-sm cursor-pointer font-semibold transition"
                  style={{
                    backgroundColor:
                      activeTab === "hosted"
                        ? COLORS.primary
                        : "transparent",
                    color:
                      activeTab === "hosted"
                        ? COLORS.textInverse
                        : COLORS.textSecondary,
                  }}
                >
                  Hosted Bites ({activity.hosted})
                </button>
              </div>

              {displayedBites.length === 0 ? (
                <div
                  className="rounded-2xl border px-5 py-10 text-center"
                  style={{
                    backgroundColor: COLORS.surface,
                    borderColor: COLORS.border,
                  }}
                >
                  <div
                    className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl"
                    style={{
                      backgroundColor: COLORS.background,
                      color: COLORS.textMuted,
                    }}
                  >
                    {activeTab === "joined" ? (
                      <Users size={22} />
                    ) : (
                      <CalendarPlus size={22} />
                    )}
                  </div>

                  <h3
                    className="mt-4 font-semibold"
                    style={{ color: COLORS.text }}
                  >
                    {activeTab === "joined"
                      ? "You haven't joined any Bites"
                      : "You haven't hosted any Bites"}
                  </h3>

                  <p
                    className="mt-2 text-sm"
                    style={{ color: COLORS.textSecondary }}
                  >
                    {activeTab === "joined"
                      ? "Explore gatherings and find people to share a meal with."
                      : "Create your first gathering and bring people together."}
                  </p>

                  <Link
                    href={
                      activeTab === "joined"
                        ? "/join-a-bite"
                        : "/host-a-bite"
                    }
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold"
                    style={{ color: COLORS.primary }}
                  >
                    {activeTab === "joined"
                      ? "Explore Bites"
                      : "Host your first Bite"}
                    <ArrowRight size={16} />
                  </Link>
                </div>
              ) : (
                <BiteList bites={displayedBites} />
              )}
            </section>
          </>
        )}
      </div>
    </main>
  );
}

// =====================================================
// BITE LIST — ADMIN DASHBOARD-INSPIRED TABLE
// =====================================================

function BiteList({ bites }: { bites: Bite[] }) {
  return (
    <div
      className="overflow-hidden rounded-2xl border"
      style={{
        backgroundColor: COLORS.surface,
        borderColor: COLORS.border,
        boxShadow: `0 4px 16px ${COLORS.shadow}`,
      }}
    >
      {/* Desktop column headings */}

      <div
        className="hidden grid-cols-[minmax(220px,1.6fr)_minmax(150px,1fr)_minmax(150px,1fr)_minmax(110px,0.8fr)_minmax(105px,0.7fr)] gap-4 border-b px-5 py-4 text-[11px] font-bold uppercase tracking-wider lg:grid"
        style={{
          backgroundColor: COLORS.background,
          borderColor: COLORS.border,
          color: COLORS.textMuted,
        }}
      >
        <span>Bite</span>
        <span>Location</span>
        <span>Date & time</span>
        <span>Capacity</span>
        <span>Status</span>
      </div>

      <div>
        {bites.map((bite, index) => (
          <BiteCard
            key={bite.id}
            bite={bite}
            isLast={index === bites.length - 1}
          />
        ))}
      </div>
    </div>
  );
}

// =====================================================
// BITE CARD
// =====================================================


function BiteCard({
  bite,
  isLast,
}: {
  bite: Bite;
  isLast: boolean;
}) {
  const statusStyles =
    bite.status === "CANCELLED"
      ? { background: COLORS.errorLight, color: COLORS.error }
      : bite.status === "FULL"
        ? { background: COLORS.warningLight, color: COLORS.warning }
        : bite.status === "COMPLETED"
          ? { background: COLORS.infoLight, color: COLORS.info }
          : bite.status === "DRAFT"
            ? { background: COLORS.warningLight, color: COLORS.warning }
            : { background: COLORS.successLight, color: COLORS.success };

  const activityLabel =
    bite.activityType === "JOINED"
      ? "Joined"
      : bite.activityType === "HOSTED"
        ? "Hosted"
        : null;

  return (
    <Link
      href={`/userDashboard/bites/${bite.id}`}
      className="block cursor-pointer transition-colors hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset"
      aria-label={`View details for ${bite.title}`}
    >
      <div
        className={`grid gap-3 px-4 py-4 transition-colors sm:px-5 lg:grid-cols-[minmax(220px,1.6fr)_minmax(150px,1fr)_minmax(150px,1fr)_minmax(110px,0.8fr)_minmax(105px,0.7fr)] lg:items-center lg:gap-4 ${
          isLast ? "" : "border-b"
        }`}
        style={{
          borderColor: COLORS.border,
        }}
      >
        {/* Bite title and category */}

        <div className="flex min-w-0 items-center gap-3">
          <div
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
            style={{
              backgroundColor: COLORS.primaryLight,
              color: COLORS.primary,
            }}
          >
            <UtensilsCrossed size={19} strokeWidth={1.8} />
          </div>

          <div className="min-w-0">
            <p
              className="truncate text-sm font-semibold"
              style={{ color: COLORS.text }}
              title={bite.title}
            >
              {bite.title}
            </p>

            <div className="mt-1 flex flex-wrap items-center gap-2">
              <span
                className="text-[11px] font-medium uppercase tracking-wide"
                style={{ color: COLORS.textMuted }}
              >
                {bite.category || "Gathering"}
              </span>

              {activityLabel && (
                <>
                  <span style={{ color: COLORS.border }}>•</span>
                  <span
                    className="text-[11px] font-semibold"
                    style={{
                      color:
                        bite.activityType === "JOINED"
                          ? COLORS.primary
                          : COLORS.info,
                    }}
                  >
                    {activityLabel}
                  </span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Location */}

        <div className="flex min-w-0 items-center gap-2 pl-14 text-sm lg:pl-0">
          <MapPin
            size={15}
            className="shrink-0"
            style={{ color: COLORS.textMuted }}
          />

          <span
            className="truncate"
            style={{ color: COLORS.textSecondary }}
            title={bite.location}
          >
            {bite.location || "Location not specified"}
          </span>
        </div>

        {/* Date and time */}

        <div className="flex items-center gap-2 pl-14 text-sm lg:pl-0">
          <CalendarDays
            size={15}
            className="shrink-0"
            style={{ color: COLORS.textMuted }}
          />

          <div className="min-w-0">
            <p style={{ color: COLORS.textSecondary }}>
              {bite.date}
            </p>

            <p
              className="mt-0.5 text-xs"
              style={{ color: COLORS.textMuted }}
            >
              {bite.time}
            </p>
          </div>
        </div>

        {/* Capacity */}

        <div className="flex items-center gap-2 pl-14 text-sm lg:pl-0">
          <Users
            size={15}
            className="shrink-0"
            style={{ color: COLORS.textMuted }}
          />

          <span style={{ color: COLORS.textSecondary }}>
            {typeof bite.guestCount === "number"
              ? bite.guestCount
              : "—"}

            {typeof bite.maxParticipants === "number"
              ? ` / ${bite.maxParticipants}`
              : ""}
          </span>
        </div>

        {/* Status */}

        <div className="flex items-center gap-2 pl-14 lg:pl-0">
          <span
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold"
            style={{
              backgroundColor: statusStyles.background,
              color: statusStyles.color,
            }}
          >
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: statusStyles.color }}
            />

            {bite.status
              ? bite.status.charAt(0) +
                bite.status.slice(1).toLowerCase()
              : "Upcoming"}
          </span>
        </div>
      </div>
    </Link>
  );
}

