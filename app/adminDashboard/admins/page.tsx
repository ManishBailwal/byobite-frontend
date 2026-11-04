
"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import {
  ShieldCheck,
  Users,
  UserCheck,
  UserX,
  Search,
  Plus,
  RefreshCw,
  MoreHorizontal,
  Mail,
  Phone,
  CalendarDays,
  X,
  Eye,
  EyeOff,
  AlertCircle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Trash2,
  LockKeyhole,
} from "lucide-react";

import { COLORS } from "../../../lib/colors";
import {
  adminsApi,
  AdminRecord,
  AdminRole,
  CreateAdminPayload,
} from "@/app/api/admin.api";

// ==============================
// Types
// ==============================

interface AdminForm {
  fullName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
}

const INITIAL_FORM: AdminForm = {
  fullName: "",
  email: "",
  phone: "",
  password: "",
  confirmPassword: "",
};

// ==============================
// Helpers
// ==============================

function getAuthDetails() {
  if (typeof window === "undefined") {
    return { token: null, role: null };
  }

  const storage = localStorage.getItem("accessToken")
    ? localStorage
    : sessionStorage.getItem("accessToken")
      ? sessionStorage
      : null;

  return {
    token: storage?.getItem("accessToken") ?? null,
    role: storage?.getItem("adminRole") as AdminRole | null,
  };
}

function formatDate(date?: string) {
  if (!date) return "—";

  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(date));
}

function getInitials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");
}

// ==============================
// Main Page
// ==============================

export default function AdminManagementPage() {
  const [admins, setAdmins] = useState<AdminRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const [token, setToken] = useState<string | null>(null);
  const [currentRole, setCurrentRole] = useState<AdminRole | null>(null);

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: 10,
    totalPages: 0,
  });

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showDeactivateModal, setShowDeactivateModal] =
    useState(false);

  const [selectedAdmin, setSelectedAdmin] =
    useState<AdminRecord | null>(null);

  const [form, setForm] = useState<AdminForm>(INITIAL_FORM);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [creating, setCreating] = useState(false);
  const [deactivating, setDeactivating] = useState(false);

  const [error, setError] = useState("");
  const [toast, setToast] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const isSuperAdmin = currentRole === "SUPER_ADMIN";

  // ==============================
  // Authentication
  // ==============================

  useEffect(() => {
    const auth = getAuthDetails();

    setToken(auth.token);
    setCurrentRole(auth.role);
  }, []);

  // ==============================
  // Fetch Administrators
  // ==============================

  const fetchAdmins = useCallback(
    async (requestedPage = page, requestedSearch = search) => {
      if (!token) {
        setLoading(false);
        setError("Your session has expired. Please log in again.");
        return;
      }

      try {
        setError("");

        const response = await adminsApi.getAll(
          token,
          requestedPage,
          10,
          requestedSearch,
        );

        setAdmins(response.admins);
        setPagination(response.pagination);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Unable to load administrators.",
        );
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [token, page, search],
  );

  // Initial fetch and search debounce.
  useEffect(() => {
    if (!token) return;

    const timer = window.setTimeout(
      () => fetchAdmins(page, search),
      search ? 350 : 0,
    );

    return () => window.clearTimeout(timer);
  }, [token, page, search, fetchAdmins]);

  // ==============================
  // Notifications
  // ==============================

  useEffect(() => {
    if (!toast) return;

    const timer = window.setTimeout(() => {
      setToast(null);
    }, 3500);

    return () => window.clearTimeout(timer);
  }, [toast]);

  // ==============================
  // Statistics
  // ==============================

  const activeOnPage = admins.filter(
    (admin) => admin.isActive,
  ).length;

  const inactiveOnPage = admins.filter(
    (admin) => !admin.isActive,
  ).length;

  // ==============================
  // Refresh
  // ==============================

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchAdmins(page, search);
  };

  // ==============================
  // Create Admin
  // ==============================

  const handleCreateAdmin = async (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    if (!isSuperAdmin || !token) {
      setToast({
        type: "error",
        message: "You don't have permission to create administrators.",
      });
      return;
    }

    const fullName = form.fullName.trim();
    const email = form.email.trim().toLowerCase();
    const phone = form.phone.trim();

    if (!fullName || !email || !phone || !form.password) {
      setToast({
        type: "error",
        message: "Please complete all required fields.",
      });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setToast({
        type: "error",
        message: "Please enter a valid email address.",
      });
      return;
    }

    if (form.password.length < 8) {
      setToast({
        type: "error",
        message: "Password must contain at least 8 characters.",
      });
      return;
    }

    if (new TextEncoder().encode(form.password).length > 72) {
      setToast({
        type: "error",
        message: "Password must not exceed 72 bytes.",
      });
      return;
    }

    if (form.password !== form.confirmPassword) {
      setToast({
        type: "error",
        message: "Passwords do not match.",
      });
      return;
    }

    const payload: CreateAdminPayload = {
      fullName,
      email,
      phone,
      password: form.password,
    };

    try {
      setCreating(true);

      const response = await adminsApi.create(payload, token);

      setShowCreateModal(false);
      setForm(INITIAL_FORM);
      setPage(1);

      setToast({
        type: "success",
        message:
          response.message || "Administrator created successfully.",
      });

      await fetchAdmins(1, search);
    } catch (err) {
      setToast({
        type: "error",
        message:
          err instanceof Error
            ? err.message
            : "Unable to create administrator.",
      });
    } finally {
      setCreating(false);
    }
  };

  // ==============================
  // Deactivate Admin
  // ==============================

  const handleDeactivate = async () => {
    if (!selectedAdmin || !token || !isSuperAdmin) return;

    try {
      setDeactivating(true);

      const response = await adminsApi.deactivate(
        selectedAdmin.id,
        token,
      );

      setShowDeactivateModal(false);
      setSelectedAdmin(null);

      setToast({
        type: "success",
        message:
          response.message || "Administrator deactivated successfully.",
      });

      await fetchAdmins(page, search);
    } catch (err) {
      setToast({
        type: "error",
        message:
          err instanceof Error
            ? err.message
            : "Unable to deactivate administrator.",
      });
    } finally {
      setDeactivating(false);
    }
  };

  // ==============================
  // Input Handler
  // ==============================

  const updateForm = (field: keyof AdminForm, value: string) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  // ==============================
  // Reusable Components
  // ==============================

  const statCards = [
    {
      label: "Total Administrators",
      value: pagination.total,
      description: "Registered administrator accounts",
      icon: Users,
      color: COLORS.primary,
      background: COLORS.primaryLight,
    },
    {
      label: "Active on This Page",
      value: activeOnPage,
      description: "Currently active accounts",
      icon: UserCheck,
      color: COLORS.success,
      background: COLORS.successLight,
    },
    {
      label: "Inactive on This Page",
      value: inactiveOnPage,
      description: "Deactivated accounts",
      icon: UserX,
      color: COLORS.warning,
      background: COLORS.warningLight,
    },
  ];

  // ==============================
  // Render
  // ==============================

  return (
    <div className="space-y-7">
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
            <CheckCircle2 size={19} color={COLORS.success} />
          ) : (
            <AlertCircle size={19} color={COLORS.error} />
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
              Administrator Management
            </h2>

            <span
              className="rounded-full px-2.5 py-1 text-[10px] font-semibold"
              style={{
                backgroundColor: COLORS.primaryLight,
                color: COLORS.primary,
              }}
            >
              <ShieldCheck
                size={12}
                className="mr-1 inline"
              />
              {currentRole === "SUPER_ADMIN"
                ? "Super Admin"
                : "Admin Access"}
            </span>
          </div>

          <p
            className="mt-1 text-sm"
            style={{ color: COLORS.textSecondary }}
          >
            Manage administrator accounts and access permissions.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleRefresh}
            disabled={refreshing || loading}
            className="inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition hover:bg-white disabled:opacity-60"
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

          {isSuperAdmin && (
            <button
              type="button"
              onClick={() => {
                setForm(INITIAL_FORM);
                setShowCreateModal(true);
              }}
              className="inline-flex items-center justify-center gap-2 rounded-xl cursor-pointer px-4 py-2.5 text-sm font-semibold transition hover:opacity-90"
              style={{
                backgroundColor: COLORS.primary,
                color: COLORS.textInverse,
              }}
            >
              <Plus size={17} />
              Add Administrator
            </button>
          )}
        </div>
      </section>

      {/* Error */}
      {error && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border px-4 py-3 text-sm"
          style={{
            backgroundColor: COLORS.errorLight,
            borderColor: "#F2C9C5",
            color: COLORS.error,
          }}
        >
          <AlertCircle size={18} className="mt-0.5 shrink-0" />
          <div className="flex-1">{error}</div>

          <button
            type="button"
            onClick={() => fetchAdmins(page, search)}
            className="font-semibold underline"
          >
            Retry
          </button>
        </div>
      )}

      {/* Statistics */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {statCards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.label}
              className="rounded-2xl border p-5 transition hover:-translate-y-1 hover:shadow-lg"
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
                    {card.label}
                  </p>

                  <h3
                    className="mt-3 text-3xl font-bold"
                    style={{ color: COLORS.text }}
                  >
                    {card.value.toLocaleString("en-IN")}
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

              <p
                className="mt-5 text-xs"
                style={{ color: COLORS.textMuted }}
              >
                {card.description}
              </p>
            </div>
          );
        })}
      </section>

      {/* Administrator Table */}
      <section
        className="overflow-hidden rounded-2xl border"
        style={{
          backgroundColor: COLORS.surface,
          borderColor: COLORS.border,
        }}
      >
        {/* Table Header */}
        <div className="flex flex-col justify-between gap-4 border-b p-5 sm:flex-row sm:items-center sm:px-6">
          <div>
            <h3
              className="text-base font-semibold"
              style={{ color: COLORS.text }}
            >
              All Administrators
            </h3>

            <p
              className="mt-1 text-xs"
              style={{ color: COLORS.textMuted }}
            >
              {pagination.total} administrator
              {pagination.total === 1 ? "" : "s"} registered
            </p>
          </div>

          <div className="relative w-full sm:max-w-[320px]">
            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2"
              color={COLORS.textMuted}
            />

            <input
              type="search"
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setPage(1);
              }}
              placeholder="Search name, email or phone..."
              className="w-full rounded-xl border py-2.5 pl-10 pr-4 text-sm outline-none transition focus:ring-2"
              style={{
                backgroundColor: COLORS.background,
                borderColor: COLORS.border,
                color: COLORS.text,
              }}
            />
          </div>
        </div>

        {/* Loading */}
        {loading ? (
          <div className="flex min-h-[300px] flex-col items-center justify-center gap-3">
            <RefreshCw
              size={28}
              className="animate-spin"
              color={COLORS.primary}
            />

            <p
              className="text-sm"
              style={{ color: COLORS.textSecondary }}
            >
              Loading administrators...
            </p>
          </div>
        ) : admins.length === 0 ? (
          <div className="flex min-h-[300px] flex-col items-center justify-center px-5 text-center">
            <div
              className="flex h-14 w-14 items-center justify-center rounded-2xl"
              style={{
                backgroundColor: COLORS.primaryLight,
                color: COLORS.primary,
              }}
            >
              <ShieldCheck size={27} />
            </div>

            <h3
              className="mt-4 text-base font-semibold"
              style={{ color: COLORS.text }}
            >
              {search
                ? "No administrators found"
                : "No administrators yet"}
            </h3>

            <p
              className="mt-1 max-w-sm text-sm"
              style={{ color: COLORS.textMuted }}
            >
              {search
                ? "Try searching with a different name, email or phone number."
                : "Administrator accounts will appear here once created."}
            </p>

            {isSuperAdmin && !search && (
              <button
                type="button"
                onClick={() => setShowCreateModal(true)}
                className="mt-5 inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold"
                style={{
                  backgroundColor: COLORS.primary,
                  color: COLORS.textInverse,
                }}
              >
                <Plus size={16} />
                Add Administrator
              </button>
            )}
          </div>
        ) : (
          <>
            {/* Desktop Table */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full min-w-[850px] text-left">
                <thead>
                  <tr
                    style={{
                      backgroundColor: COLORS.background,
                    }}
                  >
                    {[
                      "Administrator",
                      "Contact",
                      "Role",
                      "Status",
                      "Created",
                      "Actions",
                    ].map((heading) => (
                      <th
                        key={heading}
                        className="px-5 py-4 text-[11px] font-bold uppercase tracking-wider"
                        style={{ color: COLORS.textMuted }}
                      >
                        {heading}
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody>
                  {admins.map((admin) => (
                    <tr
                      key={admin.id}
                      className="border-t transition hover:bg-black/[0.015]"
                      style={{ borderColor: COLORS.borderLight }}
                    >
                      {/* Name */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div
                            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-xs font-bold"
                            style={{
                              backgroundColor: COLORS.primaryLight,
                              color: COLORS.primary,
                            }}
                          >
                            {getInitials(admin.fullName)}
                          </div>

                          <div>
                            <p
                              className="text-sm font-semibold"
                              style={{ color: COLORS.text }}
                            >
                              {admin.fullName}
                            </p>

                            <p
                              className="mt-0.5 text-xs"
                              style={{ color: COLORS.textMuted }}
                            >
                              ID: {admin.id.slice(0, 8)}...
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Contact */}
                      <td className="px-5 py-4">
                        <div className="space-y-1.5">
                          <div
                            className="flex items-center gap-2 text-xs"
                            style={{ color: COLORS.textSecondary }}
                          >
                            <Mail size={13} />
                            {admin.email}
                          </div>

                          <div
                            className="flex items-center gap-2 text-xs"
                            style={{ color: COLORS.textMuted }}
                          >
                            <Phone size={13} />
                            {admin.phone || "Not provided"}
                          </div>
                        </div>
                      </td>

                      {/* Role */}
                      <td className="px-5 py-4">
                        <span
                          className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold"
                          style={{
                            backgroundColor:
                              admin.role === "SUPER_ADMIN"
                                ? "#F3E8FF"
                                : COLORS.primaryLight,
                            color:
                              admin.role === "SUPER_ADMIN"
                                ? "#7E22CE"
                                : COLORS.primary,
                          }}
                        >
                          <ShieldCheck size={12} />
                          {admin.role === "SUPER_ADMIN"
                            ? "Super Admin"
                            : "Admin"}
                        </span>
                      </td>

                      {/* Status */}
                      <td className="px-5 py-4">
                        <StatusBadge isActive={admin.isActive} />
                      </td>

                      {/* Created */}
                      <td
                        className="px-5 py-4 text-xs"
                        style={{ color: COLORS.textSecondary }}
                      >
                        {formatDate(admin.createdAt)}
                      </td>

                      {/* Actions */}
                      <td className="px-5 py-4">
                        {isSuperAdmin &&
                        admin.role === "ADMIN" &&
                        admin.isActive ? (
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedAdmin(admin);
                              setShowDeactivateModal(true);
                            }}
                            title="Deactivate administrator"
                            className="rounded-lg p-2 transition hover:bg-red-50"
                            style={{ color: COLORS.error }}
                          >
                            <Trash2 size={17} />
                          </button>
                        ) : (
                          <span
                            className="text-xs"
                            style={{ color: COLORS.textMuted }}
                          >
                            —
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards */}
            <div className="divide-y md:hidden">
              {admins.map((admin) => (
                <div key={admin.id} className="space-y-3 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <div
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-xs font-bold"
                        style={{
                          backgroundColor: COLORS.primaryLight,
                          color: COLORS.primary,
                        }}
                      >
                        {getInitials(admin.fullName)}
                      </div>

                      <div className="min-w-0">
                        <p
                          className="truncate text-sm font-semibold"
                          style={{ color: COLORS.text }}
                        >
                          {admin.fullName}
                        </p>

                        <p
                          className="truncate text-xs"
                          style={{ color: COLORS.textMuted }}
                        >
                          {admin.email}
                        </p>
                      </div>
                    </div>

                    <StatusBadge isActive={admin.isActive} />
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className="rounded-full px-2.5 py-1 text-[10px] font-bold"
                      style={{
                        backgroundColor:
                          admin.role === "SUPER_ADMIN"
                            ? "#F3E8FF"
                            : COLORS.primaryLight,
                        color:
                          admin.role === "SUPER_ADMIN"
                            ? "#7E22CE"
                            : COLORS.primary,
                      }}
                    >
                      {admin.role === "SUPER_ADMIN"
                        ? "Super Admin"
                        : "Admin"}
                    </span>

                    <span
                      className="text-xs"
                      style={{ color: COLORS.textMuted }}
                    >
                      {admin.phone || "No phone"}
                    </span>

                    <span
                      className="text-xs"
                      style={{ color: COLORS.textMuted }}
                    >
                      · {formatDate(admin.createdAt)}
                    </span>
                  </div>

                  {isSuperAdmin &&
                    admin.role === "ADMIN" &&
                    admin.isActive && (
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedAdmin(admin);
                          setShowDeactivateModal(true);
                        }}
                        className="inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-semibold"
                        style={{
                          borderColor: COLORS.errorLight,
                          color: COLORS.error,
                        }}
                      >
                        <Trash2 size={14} />
                        Deactivate
                      </button>
                    )}
                </div>
              ))}
            </div>
          </>
        )}

        {/* Pagination */}
        {!loading && pagination.total > 0 && (
          <div
            className="flex flex-col justify-between gap-3 border-t px-5 py-4 sm:flex-row sm:items-center"
            style={{ borderColor: COLORS.border }}
          >
            <p
              className="text-xs"
              style={{ color: COLORS.textMuted }}
            >
              Showing{" "}
              {(pagination.page - 1) * pagination.limit + 1}–
              {Math.min(
                pagination.page * pagination.limit,
                pagination.total,
              )}{" "}
              of {pagination.total} administrators
            </p>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => setPage((previous) => previous - 1)}
                className="flex h-9 w-9 items-center justify-center rounded-lg border disabled:opacity-40"
                style={{
                  borderColor: COLORS.border,
                  color: COLORS.text,
                }}
                aria-label="Previous page"
              >
                <ChevronLeft size={17} />
              </button>

              <span
                className="px-2 text-xs font-medium"
                style={{ color: COLORS.textSecondary }}
              >
                Page {pagination.page} of{" "}
                {Math.max(pagination.totalPages, 1)}
              </span>

              <button
                type="button"
                disabled={
                  page >= pagination.totalPages ||
                  pagination.totalPages === 0
                }
                onClick={() => setPage((previous) => previous + 1)}
                className="flex h-9 w-9 items-center justify-center rounded-lg border disabled:opacity-40"
                style={{
                  borderColor: COLORS.border,
                  color: COLORS.text,
                }}
                aria-label="Next page"
              >
                <ChevronRight size={17} />
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Permission Notice */}
      {!isSuperAdmin && currentRole === "ADMIN" && (
        <div
          className="flex items-start gap-3 rounded-xl border p-4"
          style={{
            backgroundColor: COLORS.background,
            borderColor: COLORS.border,
          }}
        >
          <LockKeyhole
            size={18}
            className="mt-0.5 shrink-0"
            color={COLORS.textMuted}
          />

          <div>
            <p
              className="text-sm font-semibold"
              style={{ color: COLORS.text }}
            >
              Read-only administrator access
            </p>

            <p
              className="mt-1 text-xs"
              style={{ color: COLORS.textSecondary }}
            >
              You can view and search administrator accounts.
              Only Super Admins can create or deactivate administrators.
            </p>
          </div>
        </div>
      )}

      {/* ==============================
          CREATE ADMIN MODAL
      ============================== */}

      {showCreateModal && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center overflow-y-auto bg-black/50 p-4 backdrop-blur-[2px]"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget && !creating) {
              setShowCreateModal(false);
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="create-admin-title"
            className="my-auto w-full max-w-lg rounded-2xl border p-5 shadow-2xl sm:p-7"
            style={{
              backgroundColor: COLORS.surface,
              borderColor: COLORS.border,
            }}
          >
            <div className="mb-6 flex items-start justify-between">
              <div>
                <div
                  className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl"
                  style={{
                    backgroundColor: COLORS.primaryLight,
                    color: COLORS.primary,
                  }}
                >
                  <UserCheck size={22} />
                </div>

                <h3
                  id="create-admin-title"
                  className="text-lg font-bold"
                  style={{ color: COLORS.text }}
                >
                  Add Administrator
                </h3>

                <p
                  className="mt-1 text-xs"
                  style={{ color: COLORS.textMuted }}
                >
                  Create a new administrator account for BYOBite.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowCreateModal(false)}
                disabled={creating}
                className="rounded-lg p-2 transition hover:bg-black/5 disabled:opacity-50"
                aria-label="Close modal"
              >
                <X size={19} color={COLORS.textSecondary} />
              </button>
            </div>

            <form onSubmit={handleCreateAdmin} className="space-y-4">
              <FormField label="Full Name">
                <input
                  type="text"
                  value={form.fullName}
                  onChange={(event) =>
                    updateForm("fullName", event.target.value)
                  }
                  placeholder="Enter full name"
                  maxLength={100}
                  required
                  autoComplete="name"
                  className={inputClass}
                  style={inputStyle}
                />
              </FormField>

              <FormField label="Email Address">
                <input
                  type="email"
                  value={form.email}
                  onChange={(event) =>
                    updateForm("email", event.target.value)
                  }
                  placeholder="admin@example.com"
                  required
                  autoComplete="email"
                  className={inputClass}
                  style={inputStyle}
                />
              </FormField>

              <FormField label="Phone Number">
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(event) =>
                    updateForm("phone", event.target.value)
                  }
                  placeholder="Enter phone number"
                  required
                  autoComplete="tel"
                  className={inputClass}
                  style={inputStyle}
                />
              </FormField>

              <FormField label="Password">
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={form.password}
                    onChange={(event) =>
                      updateForm("password", event.target.value)
                    }
                    placeholder="Minimum 8 characters"
                    required
                    autoComplete="new-password"
                    className={`${inputClass} pr-11`}
                    style={inputStyle}
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? (
                      <EyeOff size={17} color={COLORS.textMuted} />
                    ) : (
                      <Eye size={17} color={COLORS.textMuted} />
                    )}
                  </button>
                </div>
              </FormField>

              <FormField label="Confirm Password">
                <div className="relative">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    value={form.confirmPassword}
                    onChange={(event) =>
                      updateForm("confirmPassword", event.target.value)
                    }
                    placeholder="Re-enter password"
                    required
                    autoComplete="new-password"
                    className={`${inputClass} pr-11`}
                    style={inputStyle}
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowConfirmPassword(!showConfirmPassword)
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2"
                    aria-label={
                      showConfirmPassword
                        ? "Hide password"
                        : "Show password"
                    }
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={17} color={COLORS.textMuted} />
                    ) : (
                      <Eye size={17} color={COLORS.textMuted} />
                    )}
                  </button>
                </div>
              </FormField>

              <div
                className="flex items-start gap-2 rounded-xl p-3"
                style={{ backgroundColor: COLORS.background }}
              >
                <ShieldCheck
                  size={17}
                  className="mt-0.5 shrink-0"
                  color={COLORS.primary}
                />

                <p
                  className="text-xs leading-relaxed"
                  style={{ color: COLORS.textSecondary }}
                >
                  This account will be created with the{" "}
                  <strong>ADMIN</strong> role. Only a Super Admin
                  can create administrator accounts.
                </p>
              </div>

              <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  disabled={creating}
                  onClick={() => setShowCreateModal(false)}
                  className="rounded-xl border px-5 py-2.5 text-sm cursor-pointer font-semibold disabled:opacity-50"
                  style={{
                    borderColor: COLORS.border,
                    color: COLORS.textSecondary,
                  }}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={creating}
                  className="inline-flex items-center justify-center gap-2 rounded-xl cursor-pointer px-5 py-2.5 text-sm font-semibold disabled:opacity-60"
                  style={{
                    backgroundColor: COLORS.primary,
                    color: COLORS.textInverse,
                  }}
                >
                  {creating && (
                    <RefreshCw size={15} className="animate-spin" />
                  )}
                  {creating ? "Creating..." : "Create Administrator"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==============================
          DEACTIVATE CONFIRMATION
      ============================== */}

      {showDeactivateModal && selectedAdmin && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="deactivate-title"
            className="w-full max-w-md rounded-2xl border p-6 shadow-2xl"
            style={{
              backgroundColor: COLORS.surface,
              borderColor: COLORS.border,
            }}
          >
            <div
              className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl"
              style={{
                backgroundColor: COLORS.errorLight,
                color: COLORS.error,
              }}
            >
              <AlertCircle size={24} />
            </div>

            <h3
              id="deactivate-title"
              className="text-lg font-bold"
              style={{ color: COLORS.text }}
            >
              Deactivate Administrator?
            </h3>

            <p
              className="mt-2 text-sm leading-relaxed"
              style={{ color: COLORS.textSecondary }}
            >
              Are you sure you want to deactivate{" "}
              <strong>{selectedAdmin.fullName}</strong>?
              This will revoke their active refresh tokens and
              prevent them from accessing protected admin resources.
            </p>

            <div
              className="mt-4 rounded-xl p-3"
              style={{ backgroundColor: COLORS.background }}
            >
              <p
                className="text-sm font-semibold"
                style={{ color: COLORS.text }}
              >
                {selectedAdmin.fullName}
              </p>

              <p
                className="mt-1 text-xs"
                style={{ color: COLORS.textMuted }}
              >
                {selectedAdmin.email}
              </p>
            </div>

            <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <button
                type="button"
                disabled={deactivating}
                onClick={() => {
                  setShowDeactivateModal(false);
                  setSelectedAdmin(null);
                }}
                className="rounded-xl border px-4 py-2.5 text-sm cursor-pointer font-semibold disabled:opacity-50"
                style={{
                  borderColor: COLORS.border,
                  color: COLORS.textSecondary,
                }}
              >
                Cancel
              </button>

              <button
                type="button"
                disabled={deactivating}
                onClick={handleDeactivate}
                className="inline-flex items-center justify-center gap-2 rounded-xl cursor-pointer px-4 py-2.5 text-sm font-semibold disabled:opacity-60"
                style={{
                  backgroundColor: COLORS.error,
                  color: "#FFFFFF",
                }}
              >
                {deactivating && (
                  <RefreshCw size={15} className="animate-spin" />
                )}
                {deactivating
                  ? "Deactivating..."
                  : "Yes, Deactivate"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer
        className="border-t pt-5 text-center text-xs"
        style={{
          borderColor: COLORS.border,
          color: COLORS.textMuted,
        }}
      >
        BYOBite Admin Dashboard · Administrator Management
      </footer>
    </div>
  );
}

// ==============================
// Small Components
// ==============================

const inputClass =
  "w-full rounded-xl border px-3.5 py-3 text-sm outline-none transition focus:ring-2";

const inputStyle = {
  backgroundColor: COLORS.background,
  borderColor: COLORS.border,
  color: COLORS.text,
};

function FormField({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block space-y-1.5">
      <span
        className="block text-xs font-semibold"
        style={{ color: COLORS.textSecondary }}
      >
        {label}
      </span>

      {children}
    </label>
  );
}

function StatusBadge({ isActive }: { isActive: boolean }) {
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold"
      style={{
        backgroundColor: isActive
          ? COLORS.successLight
          : COLORS.errorLight,
        color: isActive ? COLORS.success : COLORS.error,
      }}
    >
      <span
        className="h-1.5 w-1.5 rounded-full"
        style={{
          backgroundColor: isActive
            ? COLORS.success
            : COLORS.error,
        }}
      />

      {isActive ? "Active" : "Inactive"}
    </span>
  );
}
