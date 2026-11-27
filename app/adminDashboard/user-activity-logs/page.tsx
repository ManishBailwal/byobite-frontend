
"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Activity,
  AlertCircle,
  CalendarDays,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  Filter,
  LogIn,
  LogOut,
  RefreshCw,
  Search,
  ShieldCheck,
  User,
  X,
} from "lucide-react";

import { COLORS } from "../../../lib/colors";
import { api, getCurrentUserRole } from "@/app/api/client";

type ActivityAction =
  | "LOGIN"
  | "LOGOUT"
  | "CREATE"
  | "UPDATE"
  | "DELETE"
  | "VIEW"
  | "APPROVE"
  | "REJECT"
  | "SUSPEND"
  | "ACTIVATE"
  | "DEACTIVATE"
  | "PAYMENT"
  | "OTHER";

interface UserActivityLog {
  id: string;
  actorId?: string | null;
    actor?: {
    id: string;
    fullName: string;
    email: string;
  } | null;
  actorRole?: string | null;
  action: ActivityAction;
  entityType?: string | null;
  entityId?: string | null;
  description?: string | null;
  oldValues?: unknown;
  newValues?: unknown;
  requestId?: string | null;
  ip?: string | null;
  userAgent?: string | null;
  metadata?: Record<string, unknown> | null;
  createdAt: string;
}

interface Pagination {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

interface ActivityResponse {
  data: UserActivityLog[];
  pagination: Pagination;
}

interface ActivityStatistics {
  total: number;
  byAction: Record<ActivityAction, number>;
}

const ACTIONS: ActivityAction[] = [
  "LOGIN",
  "LOGOUT",
  "CREATE",
  "UPDATE",
  "DELETE",
  "VIEW",
  "APPROVE",
  "REJECT",
  "SUSPEND",
  "ACTIVATE",
  "DEACTIVATE",
  "PAYMENT",
  "OTHER",
];

const INITIAL_PAGINATION: Pagination = {
  total: 0,
  page: 1,
  limit: 20,
  totalPages: 1,
};

function getToken() {
  if (typeof window === "undefined") return null;

  return (
    localStorage.getItem("accessToken") ||
    sessionStorage.getItem("accessToken")
  );
}

function formatDate(value?: string | null) {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "—";

  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).format(date);
}

function formatNumber(value: number) {
  return Number(value || 0).toLocaleString("en-IN");
}

function formatLabel(value?: string | null) {
  if (!value) return "—";

  return value
    .replace(/_/g, " ")
    .toLowerCase()
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

function ActionBadge({ action }: { action: ActivityAction }) {
  const styles: Record<string, { bg: string; color: string }> = {
    LOGIN: {
      bg: COLORS.successLight,
      color: COLORS.success,
    },
    LOGOUT: {
      bg: COLORS.infoLight,
      color: COLORS.info,
    },
    CREATE: {
      bg: COLORS.primaryLight,
      color: COLORS.primary,
    },
    UPDATE: {
      bg: COLORS.warningLight,
      color: COLORS.warning,
    },
    DELETE: {
      bg: COLORS.errorLight,
      color: COLORS.error,
    },
    VIEW: {
      bg: COLORS.infoLight,
      color: COLORS.info,
    },
    APPROVE: {
      bg: COLORS.successLight,
      color: COLORS.success,
    },
    REJECT: {
      bg: COLORS.errorLight,
      color: COLORS.error,
    },
    PAYMENT: {
      bg: COLORS.successLight,
      color: COLORS.success,
    },
  };

  const style = styles[action] || {
    bg: COLORS.background,
    color: COLORS.textSecondary,
  };

  return (
    <span
      className="inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-bold"
      style={{
        backgroundColor: style.bg,
        color: style.color,
      }}
    >
      {formatLabel(action)}
    </span>
  );
}

function DetailRow({
  label,
  value,
}: {
  label: string;
  value: unknown;
}) {
  return (
    <div className="grid grid-cols-1 gap-1 border-b py-3 last:border-0 sm:grid-cols-[150px_1fr]">
      <p
        className="text-xs font-semibold"
        style={{ color: COLORS.textMuted }}
      >
        {label}
      </p>

      <p
        className="break-all text-sm"
        style={{ color: COLORS.text }}
      >
        {value === null || value === undefined || value === ""
          ? "—"
          : String(value)}
      </p>
    </div>
  );
}

export default function UserActivityLogsPage() {
  const [logs, setLogs] = useState<UserActivityLog[]>([]);
  const [stats, setStats] = useState<ActivityStatistics | null>(null);
  const [pagination, setPagination] =
    useState<Pagination>(INITIAL_PAGINATION);

  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [action, setAction] = useState("");
  const [actorRole, setActorRole] = useState("");
  const [entityType, setEntityType] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [authorized, setAuthorized] = useState(false);

  const [selectedLog, setSelectedLog] =
    useState<UserActivityLog | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);

  useEffect(() => {
    setAuthorized(getCurrentUserRole() === "SUPER_ADMIN");
  }, []);

  const fetchLogs = useCallback(
    async (isRefresh = false) => {
      const token = getToken();

      if (!token) {
        setError("Your session has expired. Please log in again.");
        setLoading(false);
        setRefreshing(false);
        return;
      }

      try {
        if (isRefresh) setRefreshing(true);
        else setLoading(true);

        setError("");

        const params = new URLSearchParams({
          page: String(page),
          limit: "20",
          sortOrder: "desc",
        });

        if (search.trim()) params.set("search", search.trim());
        if (action) params.set("action", action);
        if (actorRole) params.set("actorRole", actorRole);
        if (entityType.trim()) params.set("entityType", entityType.trim());
        if (from) params.set("from", new Date(from).toISOString());
        if (to) params.set("to", new Date(to).toISOString());

        const [listResponse, statsResponse] = await Promise.all([
          api.get<ActivityResponse>(
            `/admin/user-activity-logs?${params.toString()}`,
            token
          ),
          api.get<ActivityStatistics>(
            "/admin/user-activity-logs/statistics",
            token
          ),
        ]);

        setLogs(listResponse.data);
        setPagination(listResponse.pagination);
        setStats(statsResponse);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Unable to load user activity logs."
        );
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [page, search, action, actorRole, entityType, from, to]
  );

  useEffect(() => {
    if (!authorized) return;

    const timer = window.setTimeout(
      () => fetchLogs(),
      search ? 350 : 0
    );

    return () => window.clearTimeout(timer);
  }, [authorized, fetchLogs, search]);

  const openDetails = async (log: UserActivityLog) => {
    setSelectedLog(log);
    setDetailLoading(true);

    try {
      const token = getToken();
      if (!token) throw new Error("Session expired.");

      const response = await api.get<UserActivityLog>(
        `/admin/user-activity-logs/${log.id}`,
        token
      );

      setSelectedLog(response);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load activity details."
      );
    } finally {
      setDetailLoading(false);
    }
  };

  const statCards = [
    {
      label: "Total Activities",
      value: stats?.total ?? 0,
      icon: Activity,
      color: COLORS.primary,
      background: COLORS.primaryLight,
    },
    {
      label: "Logins",
      value: stats?.byAction?.LOGIN ?? 0,
      icon: LogIn,
      color: COLORS.success,
      background: COLORS.successLight,
    },
    {
      label: "Logouts",
      value: stats?.byAction?.LOGOUT ?? 0,
      icon: LogOut,
      color: COLORS.info,
      background: COLORS.infoLight,
    },
    {
      label: "Updates",
      value: stats?.byAction?.UPDATE ?? 0,
      icon: RefreshCw,
      color: COLORS.warning,
      background: COLORS.warningLight,
    },
  ];

  if (!authorized) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div
          className="rounded-2xl border p-8 text-center"
          style={{
            backgroundColor: COLORS.surface,
            borderColor: COLORS.border,
          }}
        >
          <AlertCircle
            size={32}
            className="mx-auto"
            color={COLORS.error}
          />
          <h2
            className="mt-4 text-lg font-semibold"
            style={{ color: COLORS.text }}
          >
            Access restricted
          </h2>
          <p
            className="mt-2 text-sm"
            style={{ color: COLORS.textSecondary }}
          >
            Only Super Administrators can access user activity logs.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <h2
              className="text-xl font-semibold sm:text-2xl"
              style={{ color: COLORS.text }}
            >
              User Activity Logs
            </h2>
            <span
              className="rounded-full px-2.5 py-1 text-[10px] font-semibold"
              style={{
                backgroundColor: COLORS.primaryLight,
                color: COLORS.primary,
              }}
            >
              Super Admin
            </span>
          </div>

          <p
            className="mt-1 text-sm"
            style={{ color: COLORS.textSecondary }}
          >
            Track user and administrator actions across BYOBite.
          </p>
        </div>

        <button
          type="button"
          onClick={() => fetchLogs(true)}
          disabled={refreshing || loading}
          className="inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium disabled:opacity-60"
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
      </section>

      {/* Error */}
      {error && (
        <div
          role="alert"
          className="flex items-center gap-2 rounded-xl border p-3 text-sm"
          style={{
            backgroundColor: COLORS.errorLight,
            borderColor: COLORS.border,
            color: COLORS.error,
          }}
        >
          <AlertCircle size={17} />
          {error}
        </div>
      )}

      {/* Statistics */}
      <section className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {statCards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.label}
              className="rounded-2xl border p-5"
              style={{
                backgroundColor: COLORS.surface,
                borderColor: COLORS.border,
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
                  className="text-2xl font-bold tabular-nums"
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

      {/* Action breakdown */}
      <section
        className="rounded-2xl border p-5"
        style={{
          backgroundColor: COLORS.surface,
          borderColor: COLORS.border,
        }}
      >
        <h3
          className="mb-4 text-sm font-semibold"
          style={{ color: COLORS.text }}
        >
          Activity Breakdown
        </h3>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 xl:grid-cols-5">
          {ACTIONS.map((item) => (
            <div
              key={item}
              className="rounded-xl p-3"
              style={{ backgroundColor: COLORS.background }}
            >
              <p
                className="text-[11px] font-semibold"
                style={{ color: COLORS.textSecondary }}
              >
                {formatLabel(item)}
              </p>

              <p
                className="mt-2 text-xl font-bold"
                style={{ color: COLORS.text }}
              >
                {formatNumber(stats?.byAction?.[item] ?? 0)}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Activity table */}
      <section
        className="overflow-hidden rounded-2xl border"
        style={{
          backgroundColor: COLORS.surface,
          borderColor: COLORS.border,
        }}
      >
        {/* Filters */}
        <div
          className="space-y-4 border-b p-4 sm:p-5"
          style={{ borderColor: COLORS.border }}
        >
          <div>
            <h3
              className="font-semibold"
              style={{ color: COLORS.text }}
            >
              All Activities
            </h3>
            <p
              className="mt-1 text-xs"
              style={{ color: COLORS.textMuted }}
            >
              {formatNumber(pagination.total)} activity records found
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
            <div className="relative">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2"
                color={COLORS.textMuted}
              />
              <input
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                placeholder="Search activity..."
                className="w-full rounded-xl border py-2.5 pl-9 pr-3 text-sm outline-none"
                style={{
                  backgroundColor: COLORS.background,
                  borderColor: COLORS.border,
                  color: COLORS.text,
                }}
              />
            </div>

            <select
              value={action}
              onChange={(e) => {
                setAction(e.target.value);
                setPage(1);
              }}
              className="rounded-xl border px-3 py-2.5 text-sm outline-none"
              style={{
                backgroundColor: COLORS.background,
                borderColor: COLORS.border,
                color: COLORS.text,
              }}
            >
              <option value="">All actions</option>
              {ACTIONS.map((item) => (
                <option key={item} value={item}>
                  {formatLabel(item)}
                </option>
              ))}
            </select>

            <select
              value={actorRole}
              onChange={(e) => {
                setActorRole(e.target.value);
                setPage(1);
              }}
              className="rounded-xl border px-3 py-2.5 text-sm outline-none"
              style={{
                backgroundColor: COLORS.background,
                borderColor: COLORS.border,
                color: COLORS.text,
              }}
            >
              <option value="">All roles</option>
              <option value="USER">User</option>
              <option value="ADMIN">Admin</option>
              <option value="SUPER_ADMIN">Super Admin</option>
            </select>

            <input
              value={entityType}
              onChange={(e) => {
                setEntityType(e.target.value);
                setPage(1);
              }}
              placeholder="Filter by entity type"
              className="rounded-xl border px-3 py-2.5 text-sm outline-none"
              style={{
                backgroundColor: COLORS.background,
                borderColor: COLORS.border,
                color: COLORS.text,
              }}
            />

            <input
              type="datetime-local"
              value={from}
              onChange={(e) => {
                setFrom(e.target.value);
                setPage(1);
              }}
              aria-label="From date"
              className="rounded-xl border px-3 py-2.5 text-sm outline-none"
              style={{
                backgroundColor: COLORS.background,
                borderColor: COLORS.border,
                color: COLORS.text,
              }}
            />

            <input
              type="datetime-local"
              value={to}
              onChange={(e) => {
                setTo(e.target.value);
                setPage(1);
              }}
              aria-label="To date"
              className="rounded-xl border px-3 py-2.5 text-sm outline-none"
              style={{
                backgroundColor: COLORS.background,
                borderColor: COLORS.border,
                color: COLORS.text,
              }}
            />
          </div>
        </div>

        {/* Table */}
        {loading ? (
          <div className="flex min-h-[250px] items-center justify-center gap-3">
            <RefreshCw
              size={20}
              className="animate-spin"
              color={COLORS.primary}
            />
            <span
              className="text-sm"
              style={{ color: COLORS.textSecondary }}
            >
              Loading activity logs...
            </span>
          </div>
        ) : logs.length === 0 ? (
          <div className="flex min-h-[250px] flex-col items-center justify-center text-center">
            <Activity size={30} color={COLORS.textMuted} />
            <p
              className="mt-3 text-sm font-semibold"
              style={{ color: COLORS.text }}
            >
              No activity logs found
            </p>
            <p
              className="mt-1 text-xs"
              style={{ color: COLORS.textMuted }}
            >
              Try changing your filters.
            </p>
          </div>
        ) : (
          
<div className="overflow-x-auto">
  <table className="w-full min-w-[1100px] text-left">
    <thead style={{ backgroundColor: COLORS.background }}>
      <tr>
        {[
          "Action",
          "Actor",
          "Role",
          "Entity",
          "Description",
          "IP Address",
          "Date",
          "Action",
        ].map((heading, index) => (
          <th
            key={`${heading}-${index}`}
            className="px-5 py-3 text-[10px] font-bold uppercase tracking-wider"
            style={{ color: COLORS.textMuted }}
          >
            {heading}
          </th>
        ))}
      </tr>
    </thead>

    <tbody>
      {logs.map((log) => (
        <tr
          key={log.id}
          className="border-t"
          style={{ borderColor: COLORS.border }}
        >
          {/* Activity Action */}
          <td className="px-5 py-4">
            <ActionBadge action={log.action} />
          </td>

          {/* Actor Information */}
          <td className="px-5 py-4">
            {log.actor ? (
              <div className="min-w-[170px]">
                <p
                  className="text-sm font-semibold"
                  style={{ color: COLORS.text }}
                >
                  {log.actor.fullName || "Unknown User"}
                </p>

                <p
                  className="mt-1 text-[11px]"
                  style={{ color: COLORS.textMuted }}
                >
                  {log.actor.email || "No email"}
                </p>

                <p
                  className="mt-1 max-w-[160px] truncate text-[10px]"
                  style={{ color: COLORS.textMuted }}
                  title={log.actor.id}
                >
                  ID: {log.actor.id}
                </p>
              </div>
            ) : (
              <div>
                <p
                  className="text-xs font-medium"
                  style={{ color: COLORS.textSecondary }}
                >
                  {log.actorId ? "User not found" : "System"}
                </p>

                {log.actorId && (
                  <p
                    className="mt-1 max-w-[150px] truncate text-[10px]"
                    style={{ color: COLORS.textMuted }}
                    title={log.actorId}
                  >
                    ID: {log.actorId}
                  </p>
                )}
              </div>
            )}
          </td>

          {/* Actor Role */}
          <td
            className="px-5 py-4 text-xs"
            style={{ color: COLORS.textSecondary }}
          >
            {formatLabel(log.actorRole)}
          </td>

          {/* Entity */}
          <td
            className="px-5 py-4 text-xs"
            style={{ color: COLORS.textSecondary }}
          >
            <p>{formatLabel(log.entityType)}</p>

            {log.entityId && (
              <p
                className="mt-1 max-w-[120px] truncate"
                style={{ color: COLORS.textMuted }}
                title={log.entityId}
              >
                {log.entityId}
              </p>
            )}
          </td>

          {/* Description */}
          <td
            className="max-w-[280px] px-5 py-4 text-sm"
            style={{ color: COLORS.textSecondary }}
          >
            <p
              className="truncate"
              title={log.description || ""}
            >
              {log.description || "—"}
            </p>
          </td>

          {/* IP Address */}
          <td
            className="px-5 py-4 text-xs"
            style={{ color: COLORS.textSecondary }}
          >
            {log.ip || "—"}
          </td>

          {/* Date */}
          <td
            className="whitespace-nowrap px-5 py-4 text-xs"
            style={{ color: COLORS.textSecondary }}
          >
            {formatDate(log.createdAt)}
          </td>

          {/* View Details */}
          <td className="px-5 py-4">
            <button
              type="button"
              onClick={() => openDetails(log)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold"
              style={{
                backgroundColor: COLORS.primaryLight,
                color: COLORS.primary,
              }}
            >
              <Eye size={14} />
              View
            </button>
          </td>
        </tr>
      ))}
    </tbody>
  </table>
</div>

        )}

        {/* Pagination */}
        <div
          className="flex flex-col justify-between gap-3 border-t px-4 py-4 sm:flex-row sm:items-center"
          style={{ borderColor: COLORS.border }}
        >
          <p
            className="text-xs"
            style={{ color: COLORS.textMuted }}
          >
            Page {pagination.page} of {Math.max(pagination.totalPages, 1)}
            {" · "}
            {formatNumber(pagination.total)} records
          </p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={page <= 1 || loading}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="rounded-lg border p-2 disabled:opacity-40"
              style={{
                borderColor: COLORS.border,
                color: COLORS.text,
              }}
            >
              <ChevronLeft size={17} />
            </button>

            <button
              type="button"
              disabled={
                page >= pagination.totalPages || loading
              }
              onClick={() => setPage((p) => p + 1)}
              className="rounded-lg border p-2 disabled:opacity-40"
              style={{
                borderColor: COLORS.border,
                color: COLORS.text,
              }}
            >
              <ChevronRight size={17} />
            </button>
          </div>
        </div>
      </section>

      {/* Detail modal */}
      {selectedLog && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          onClick={() => setSelectedLog(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border p-5 shadow-2xl sm:p-6"
            style={{
              backgroundColor: COLORS.surface,
              borderColor: COLORS.border,
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-5 flex items-start justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3
                    className="text-lg font-semibold"
                    style={{ color: COLORS.text }}
                  >
                    Activity Details
                  </h3>
                  <ActionBadge action={selectedLog.action} />
                </div>

                <p
                  className="mt-1 text-xs"
                  style={{ color: COLORS.textMuted }}
                >
                  {selectedLog.id}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedLog(null)}
                className="rounded-lg p-2 cursor-pointer"
                style={{ color: COLORS.textMuted }}
              >
                <X size={19} />
              </button>
            </div>

            {detailLoading ? (
              <div className="flex justify-center py-12">
                <RefreshCw
                  className="animate-spin"
                  color={COLORS.primary}
                />
              </div>
            ) : (
              <>
                <div
                  className="mb-4 rounded-xl p-4"
                  style={{ backgroundColor: COLORS.background }}
                >
                  <p
                    className="text-xs font-semibold"
                    style={{ color: COLORS.textMuted }}
                  >
                    DESCRIPTION
                  </p>
                  <p
                    className="mt-2 whitespace-pre-wrap text-sm"
                    style={{ color: COLORS.text }}
                  >
                    {selectedLog.description || "No description provided."}
                  </p>
                </div>

                <DetailRow label="Action" value={formatLabel(selectedLog.action)} />
                <DetailRow label="Actor ID" value={selectedLog.actorId} />
                <DetailRow label="Actor" value={selectedLog.actor?.fullName || "N/A"} />
                <DetailRow label="Actor Email" value={selectedLog.actor?.email || "N/A"} />
                <DetailRow label="Actor Role" value={formatLabel(selectedLog.actorRole)} />
                <DetailRow label="Entity Type" value={formatLabel(selectedLog.entityType)} />
                <DetailRow label="Entity ID" value={selectedLog.entityId} />
                <DetailRow label="IP Address" value={selectedLog.ip} />
                <DetailRow label="Request ID" value={selectedLog.requestId} />
                <DetailRow label="Created At" value={formatDate(selectedLog.createdAt)} />
                <DetailRow label="User Agent" value={selectedLog.userAgent} />

                {selectedLog.oldValues !== null &&
                  selectedLog.oldValues !== undefined && (
                    <div className="mt-4">
                      <p
                        className="mb-2 text-xs font-semibold"
                        style={{ color: COLORS.textMuted }}
                      >
                        OLD VALUES
                      </p>
                      <pre
                        className="overflow-x-auto rounded-xl p-4 text-xs"
                        style={{
                          backgroundColor: COLORS.background,
                          color: COLORS.text,
                        }}
                      >
                        {JSON.stringify(selectedLog.oldValues, null, 2)}
                      </pre>
                    </div>
                  )}

                {selectedLog.newValues !== null &&
                  selectedLog.newValues !== undefined && (
                    <div className="mt-4">
                      <p
                        className="mb-2 text-xs font-semibold"
                        style={{ color: COLORS.textMuted }}
                      >
                        NEW VALUES
                      </p>
                      <pre
                        className="overflow-x-auto rounded-xl p-4 text-xs"
                        style={{
                          backgroundColor: COLORS.background,
                          color: COLORS.text,
                        }}
                      >
                        {JSON.stringify(selectedLog.newValues, null, 2)}
                      </pre>
                    </div>
                  )}

                {selectedLog.metadata && (
                  <div className="mt-4">
                    <p
                      className="mb-2 text-xs font-semibold"
                      style={{ color: COLORS.textMuted }}
                    >
                      METADATA
                    </p>
                    <pre
                      className="overflow-x-auto rounded-xl p-4 text-xs"
                      style={{
                        backgroundColor: COLORS.background,
                        color: COLORS.text,
                      }}
                    >
                      {JSON.stringify(selectedLog.metadata, null, 2)}
                    </pre>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
