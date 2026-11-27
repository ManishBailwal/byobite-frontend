
"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Activity,
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  FileText,
  RefreshCw,
  Search,
  X,
  XCircle,
} from "lucide-react";

import { COLORS } from "../../../lib/colors";
import { api, getCurrentUserRole } from "@/app/api/client";

type LogLevel = "DEBUG" | "INFO" | "WARN" | "ERROR" | "FATAL";

interface SystemLog {
  id: string;
  level: LogLevel;
  module: string;
  action: string;
  message: string;
  stack?: string | null;
  requestId?: string | null;
  method?: string | null;
  path?: string | null;
  statusCode?: number | null;
  durationMs?: number | null;
  userId?: string | null;
  userRole?: string | null;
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

interface LogsResponse {
  data: SystemLog[];
  pagination: Pagination;
}

interface LogStatistics {
  total: number;
  byLevel: Record<LogLevel, number>;
}

const LEVELS: LogLevel[] = [
  "DEBUG",
  "INFO",
  "WARN",
  "ERROR",
  "FATAL",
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

function LevelBadge({ level }: { level: LogLevel }) {
  const styles: Record<LogLevel, { bg: string; color: string }> = {
    DEBUG: {
      bg: COLORS.infoLight,
      color: COLORS.info,
    },
    INFO: {
      bg: COLORS.successLight,
      color: COLORS.success,
    },
    WARN: {
      bg: COLORS.warningLight,
      color: COLORS.warning,
    },
    ERROR: {
      bg: COLORS.errorLight,
      color: COLORS.error,
    },
    FATAL: {
      bg: "#FCE4EC",
      color: "#AD1457",
    },
  };

  const style = styles[level] || styles.INFO;

  return (
    <span
      className="inline-flex rounded-full px-2.5 py-1 text-[10px] font-bold"
      style={{
        backgroundColor: style.bg,
        color: style.color,
      }}
    >
      {level}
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

export default function SystemLogsPage() {
  const [logs, setLogs] = useState<SystemLog[]>([]);
  const [stats, setStats] = useState<LogStatistics | null>(null);
  const [pagination, setPagination] =
    useState<Pagination>(INITIAL_PAGINATION);

  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [level, setLevel] = useState("");
  const [module, setModule] = useState("");
  const [statusCode, setStatusCode] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [authorized, setAuthorized] = useState(false);
  const [selectedLog, setSelectedLog] = useState<SystemLog | null>(null);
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
        if (level) params.set("level", level);
        if (module.trim()) params.set("module", module.trim());
        if (statusCode.trim()) params.set("statusCode", statusCode.trim());
        if (from) params.set("from", new Date(from).toISOString());
        if (to) params.set("to", new Date(to).toISOString());

        const [listResponse, statsResponse] = await Promise.all([
          api.get<LogsResponse>(
            `/admin/system-logs?${params.toString()}`,
            token
          ),
          api.get<LogStatistics>(
            "/admin/system-logs/statistics",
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
            : "Unable to load system logs."
        );
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [page, search, level, module, statusCode, from, to]
  );

  useEffect(() => {
    if (!authorized) return;

    const timer = window.setTimeout(
      () => fetchLogs(),
      search ? 350 : 0
    );

    return () => window.clearTimeout(timer);
  }, [authorized, fetchLogs, search]);

  const openDetails = async (log: SystemLog) => {
    setSelectedLog(log);
    setDetailLoading(true);

    try {
      const token = getToken();
      if (!token) throw new Error("Session expired.");

      const response = await api.get<SystemLog>(
        `/admin/system-logs/${log.id}`,
        token
      );

      setSelectedLog(response);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to load log details."
      );
    } finally {
      setDetailLoading(false);
    }
  };

  const statCards = [
    {
      label: "Total Logs",
      value: stats?.total ?? 0,
      icon: FileText,
      color: COLORS.primary,
      background: COLORS.primaryLight,
    },
    {
      label: "Info",
      value: stats?.byLevel?.INFO ?? 0,
      icon: CheckCircle2,
      color: COLORS.success,
      background: COLORS.successLight,
    },
    {
      label: "Warnings",
      value: stats?.byLevel?.WARN ?? 0,
      icon: AlertTriangle,
      color: COLORS.warning,
      background: COLORS.warningLight,
    },
    {
      label: "Errors",
      value: (stats?.byLevel?.ERROR ?? 0) + (stats?.byLevel?.FATAL ?? 0),
      icon: XCircle,
      color: COLORS.error,
      background: COLORS.errorLight,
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
            Only Super Administrators can access system logs.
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
              System Logs
            </h2>
            <span
              className="rounded-full px-2.5 py-1 text-[10px] font-semibold"
              style={{
                backgroundColor: COLORS.errorLight,
                color: COLORS.error,
              }}
            >
              Super Admin
            </span>
          </div>
          <p
            className="mt-1 text-sm"
            style={{ color: COLORS.textSecondary }}
          >
            Monitor application errors, warnings and system events.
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

      {/* Level breakdown */}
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
          Log Level Breakdown
        </h3>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
          {LEVELS.map((item) => (
            <div
              key={item}
              className="rounded-xl p-3"
              style={{ backgroundColor: COLORS.background }}
            >
              <LevelBadge level={item} />
              <p
                className="mt-3 text-xl font-bold"
                style={{ color: COLORS.text }}
              >
                {formatNumber(stats?.byLevel?.[item] ?? 0)}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Logs table */}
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
              All System Logs
            </h3>
            <p
              className="mt-1 text-xs"
              style={{ color: COLORS.textMuted }}
            >
              {formatNumber(pagination.total)} records found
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
                placeholder="Search logs..."
                className="w-full rounded-xl border py-2.5 pl-9 pr-3 text-sm outline-none"
                style={{
                  backgroundColor: COLORS.background,
                  borderColor: COLORS.border,
                  color: COLORS.text,
                }}
              />
            </div>

            <select
              value={level}
              onChange={(e) => {
                setLevel(e.target.value);
                setPage(1);
              }}
              className="rounded-xl border px-3 py-2.5 text-sm outline-none"
              style={{
                backgroundColor: COLORS.background,
                borderColor: COLORS.border,
                color: COLORS.text,
              }}
            >
              <option value="">All levels</option>
              {LEVELS.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>

            <input
              value={module}
              onChange={(e) => {
                setModule(e.target.value);
                setPage(1);
              }}
              placeholder="Filter by module"
              className="rounded-xl border px-3 py-2.5 text-sm outline-none"
              style={{
                backgroundColor: COLORS.background,
                borderColor: COLORS.border,
                color: COLORS.text,
              }}
            />

            <input
              value={statusCode}
              onChange={(e) => {
                setStatusCode(e.target.value);
                setPage(1);
              }}
              placeholder="HTTP status code"
              inputMode="numeric"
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
              Loading system logs...
            </span>
          </div>
        ) : logs.length === 0 ? (
          <div className="flex min-h-[250px] flex-col items-center justify-center text-center">
            <Activity size={30} color={COLORS.textMuted} />
            <p
              className="mt-3 text-sm font-semibold"
              style={{ color: COLORS.text }}
            >
              No system logs found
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
            <table className="w-full min-w-[950px] text-left">
              <thead style={{ backgroundColor: COLORS.background }}>
                <tr>
                  {[
                    "Level",
                    "Module",
                    "Message",
                    "HTTP",
                    "Duration",
                    "Date",
                    "Action",
                  ].map((heading) => (
                    <th
                      key={heading}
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
                    <td className="px-5 py-4">
                      <LevelBadge level={log.level} />
                    </td>
                    <td
                      className="px-5 py-4 text-sm font-medium"
                      style={{ color: COLORS.text }}
                    >
                      {log.module}
                    </td>
                    <td
                      className="max-w-[360px] px-5 py-4 text-sm"
                      style={{ color: COLORS.textSecondary }}
                    >
                      <p className="truncate" title={log.message}>
                        {log.message}
                      </p>
                      <p
                        className="mt-1 text-[10px]"
                        style={{ color: COLORS.textMuted }}
                      >
                        {log.method} {log.path}
                      </p>
                    </td>
                    <td
                      className="px-5 py-4 text-sm"
                      style={{ color: COLORS.textSecondary }}
                    >
                      {log.statusCode ?? "—"}
                    </td>
                    <td
                      className="px-5 py-4 text-sm"
                      style={{ color: COLORS.textSecondary }}
                    >
                      {log.durationMs != null
                        ? `${log.durationMs} ms`
                        : "—"}
                    </td>
                    <td
                      className="whitespace-nowrap px-5 py-4 text-xs"
                      style={{ color: COLORS.textSecondary }}
                    >
                      {formatDate(log.createdAt)}
                    </td>
                    <td className="px-5 py-4">
                      <button
                        type="button"
                        onClick={() => openDetails(log)}
                        className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold"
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
                <div className="flex items-center gap-2">
                  <h3
                    className="text-lg font-semibold"
                    style={{ color: COLORS.text }}
                  >
                    System Log Details
                  </h3>
                  <LevelBadge level={selectedLog.level} />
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
                className="rounded-lg p-2"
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
                    MESSAGE
                  </p>
                  <p
                    className="mt-2 whitespace-pre-wrap text-sm"
                    style={{ color: COLORS.text }}
                  >
                    {selectedLog.message}
                  </p>
                </div>

                <DetailRow label="Level" value={selectedLog.level} />
                <DetailRow label="Module" value={selectedLog.module} />
                <DetailRow label="Action" value={selectedLog.action} />
                <DetailRow label="Method" value={selectedLog.method} />
                <DetailRow label="Path" value={selectedLog.path} />
                <DetailRow label="Status Code" value={selectedLog.statusCode} />
                <DetailRow label="Duration" value={
                  selectedLog.durationMs != null
                    ? `${selectedLog.durationMs} ms`
                    : null
                } />
                <DetailRow label="User ID" value={selectedLog.userId} />
                <DetailRow label="User Role" value={selectedLog.userRole} />
                <DetailRow label="IP Address" value={selectedLog.ip} />
                <DetailRow label="Request ID" value={selectedLog.requestId} />
                <DetailRow label="Created At" value={formatDate(selectedLog.createdAt)} />
                <DetailRow label="User Agent" value={selectedLog.userAgent} />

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

                {selectedLog.stack && (
                  <div className="mt-4">
                    <p
                      className="mb-2 text-xs font-semibold"
                      style={{ color: COLORS.error }}
                    >
                      STACK TRACE
                    </p>
                    <pre
                      className="max-h-64 overflow-auto rounded-xl p-4 text-xs"
                      style={{
                        backgroundColor: COLORS.background,
                        color: COLORS.error,
                      }}
                    >
                      {selectedLog.stack}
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
