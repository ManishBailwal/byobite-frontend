
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  RefreshCw,
  Users,
  UserCheck,
  UserX,
  ChevronLeft,
  ChevronRight,
  Mail,
  Phone,
  ShieldCheck,
  Eye,
  Filter,
} from "lucide-react";

import {
  usersApi,
  type AdminUser,
  type UserRole,
} from "@/app/api/users.api";
import { COLORS } from "../../../lib/colors";

type StatusFilter = "ALL" | "ACTIVE" | "SUSPENDED";

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

const getInitials = (name: string) =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

const roleStyles: Record<UserRole, React.CSSProperties> = {
  USER: {
    backgroundColor: COLORS.infoLight,
    color: COLORS.info,
  },
  ADMIN: {
    backgroundColor: COLORS.warningLight,
    color: COLORS.warning,
  },
  SUPER_ADMIN: {
    backgroundColor: COLORS.primaryLight,
    color: COLORS.primary,
  },
};

export default function AdminUsersPage() {
  const [users, setUsers] = useState<AdminUser[]>([]);

  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: 50,
    totalPages: 1,
  });

  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("ALL");
  const [statusFilter, setStatusFilter] =
    useState<StatusFilter>("ALL");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingTestAccount, setUpdatingTestAccount] =
    useState<string | null>(null);

  // ==============================
  // Fetch Users
  // ==============================

  const fetchUsers = useCallback(async (page = 1) => {
    try {
      setLoading(true);
      setError("");

      const token =
        localStorage.getItem("accessToken") ||
        sessionStorage.getItem("accessToken");

      if (!token) {
        throw new Error(
          "Your session has expired. Please log in again."
        );
      }

      const response = await usersApi.getAll(token, page, 50);

      setUsers(response.users);
      setPagination(response.pagination);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load users. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  // ==============================
  // Toggle Test Account
  // ==============================

  const handleTestAccountToggle = async (user: AdminUser) => {
    const nextStatus = !user.isTestAccount;

    const token =
      localStorage.getItem("accessToken") ||
      sessionStorage.getItem("accessToken");

    if (!token) {
      alert("Your session has expired. Please log in again.");
      return;
    }

    try {
      setUpdatingTestAccount(user.id);

      await usersApi.toggleTestAccount(
        user.id,
        nextStatus,
        token,
      );

      setUsers((prev) =>
        prev.map((item) =>
          item.id === user.id
            ? { ...item, isTestAccount: nextStatus }
            : item,
        ),
      );
    } catch (err) {
      alert(
        err instanceof Error
          ? err.message
          : "Unable to update test account status.",
      );
    } finally {
      setUpdatingTestAccount(null);
    }
  };

  useEffect(() => {
    fetchUsers(1);
  }, [fetchUsers]);

  // ==============================
  // Search and Filters
  // ==============================

  const filteredUsers = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return users.filter((user) => {
      const matchesSearch =
        !normalizedSearch ||
        user.fullName.toLowerCase().includes(normalizedSearch) ||
        user.email.toLowerCase().includes(normalizedSearch) ||
        user.phone.toLowerCase().includes(normalizedSearch);

      const matchesRole =
        roleFilter === "ALL" || user.role === roleFilter;

      const matchesStatus =
        statusFilter === "ALL" ||
        (statusFilter === "ACTIVE" && user.isActive) ||
        (statusFilter === "SUSPENDED" && !user.isActive);

      return matchesSearch && matchesRole && matchesStatus;
    });
  }, [users, search, roleFilter, statusFilter]);

  const activeUsers = users.filter((user) => user.isActive).length;
  const suspendedUsers = users.filter((user) => !user.isActive).length;

  // ==============================
  // Statistics
  // ==============================

  const stats = [
    {
      label: "Total users",
      value: pagination.total,
      icon: Users,
      color: COLORS.primary,
      background: COLORS.primaryLight,
    },
    {
      label: "Loaded users",
      value: users.length,
      icon: UserCheck,
      color: COLORS.info,
      background: COLORS.infoLight,
    },
    {
      label: "Active users",
      value: activeUsers,
      icon: ShieldCheck,
      color: COLORS.success,
      background: COLORS.successLight,
    },
    {
      label: "Suspended users",
      value: suspendedUsers,
      icon: UserX,
      color: COLORS.error,
      background: COLORS.errorLight,
    },
  ];

  return (
    <div className="space-y-4">
     
      {/* Statistics */}
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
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
                    backgroundColor: stat.background,
                    color: stat.color,
                  }}
                >
                  <Icon size={21} />
                </div>

                <span
                  className="text-2xl font-semibold tabular-nums"
                  style={{ color: COLORS.text }}
                >
                  {stat.value}
                </span>
              </div>

              <p
                className="mt-4 text-sm"
                style={{ color: COLORS.textSecondary }}
              >
                {stat.label}
              </p>
            </div>
          );
        })}
      </div>

      {/* Users table */}
      <div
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
                All users
              </h3>

              <p
                className="mt-1 text-xs"
                style={{ color: COLORS.textMuted }}
              >
                {filteredUsers.length} users displayed on this page
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              {/* Search */}
              <div className="relative sm:w-72">
                <Search
                  size={17}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2"
                  style={{ color: COLORS.textMuted }}
                />

                <input
                  type="search"
                  placeholder="Search name, email or phone..."
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  className="w-full rounded-xl border py-2.5 pl-10 pr-4 text-sm outline-none focus:ring-2"
                  style={{
                    backgroundColor: COLORS.background,
                    borderColor: COLORS.border,
                    color: COLORS.text,
                    "--tw-ring-color": COLORS.focusRing,
                  } as React.CSSProperties}
                />
              </div>

              {/* Role filter */}
              <select
                value={roleFilter}
                onChange={(event) => setRoleFilter(event.target.value)}
                className="rounded-xl border px-3 py-2.5 text-sm outline-none"
                style={{
                  backgroundColor: COLORS.background,
                  borderColor: COLORS.border,
                  color: COLORS.text,
                }}
              >
                <option value="ALL">All roles</option>
                <option value="USER">Users</option>
                <option value="ADMIN">Admins</option>
                <option value="SUPER_ADMIN">Super Admins</option>
              </select>
            </div>
          </div>

          {/* Account status filters */}
          <div className="flex flex-wrap items-center gap-2">
            <Filter
              size={15}
              style={{ color: COLORS.textMuted }}
            />

            {(["ALL", "ACTIVE", "SUSPENDED"] as StatusFilter[]).map(
              (status) => {
                const active = statusFilter === status;

                return (
                  <button
                    key={status}
                    type="button"
                    onClick={() => setStatusFilter(status)}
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
                      ? "All accounts"
                      : status === "ACTIVE"
                        ? "Active"
                        : "Suspended"}
                  </button>
                );
              }
            )}
          </div>
        </div>

        {/* Error */}
        {error && (
          <div
            role="alert"
            className="m-5 rounded-xl border p-4 text-sm"
            style={{
              backgroundColor: COLORS.errorLight,
              borderColor: COLORS.border,
              color: COLORS.error,
            }}
          >
            <div className="flex items-center justify-between gap-3">
              <span>{error}</span>

              <button
                type="button"
                onClick={() => fetchUsers(pagination.page)}
                className="font-semibold underline"
              >
                Retry
              </button>
            </div>
          </div>
        )}

        {/* Loading / Empty / Table */}
        {loading && users.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20">
            <RefreshCw
              size={25}
              className="animate-spin"
              style={{ color: COLORS.primary }}
            />

            <p
              className="mt-3 text-sm"
              style={{ color: COLORS.textSecondary }}
            >
              Loading users...
            </p>
          </div>
        ) : !loading && filteredUsers.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-4 py-20">
            <Users
              size={34}
              style={{ color: COLORS.textMuted }}
            />

            <h3
              className="mt-4 font-semibold"
              style={{ color: COLORS.text }}
            >
              No users found
            </h3>

            <p
              className="mt-1 text-sm"
              style={{ color: COLORS.textMuted }}
            >
              Try changing your search or filters.
            </p>
          </div>
        ) : (
          <>
            {/* Table */}
           <div className="max-h-[600px] overflow-auto">
              <table className="w-full min-w-[950px] text-left">
                <thead
                 className="sticky top-0 z-20"
                  style={{ backgroundColor: COLORS.background }}
                >
                  <tr>
                    {[
                      "User",
                      "Contact",
                      "Role",
                      "Account status",
                      "Test Account",
                      "Joined",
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
                  {filteredUsers.map((user) => (
                    <tr
                      key={user.id}
                      className="border-t transition hover:bg-black/[0.02]"
                      style={{ borderColor: COLORS.borderLight }}
                    >
                      {/* User */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          {user.profileImage ? (
                            <img
                              src={user.profileImage}
                              alt={user.fullName}
                              className="h-10 w-10 rounded-full object-cover"
                            />
                          ) : (
                            <div
                              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold"
                              style={{
                                backgroundColor: COLORS.primaryLight,
                                color: COLORS.primary,
                              }}
                            >
                              {getInitials(user.fullName)}
                            </div>
                          )}

                          <div className="min-w-0">
                            <p
                              className="max-w-[190px] truncate text-sm font-semibold"
                              style={{ color: COLORS.text }}
                            >
                              {user.fullName}
                            </p>

                            {user.isTestAccount && (
                              <span
                                className="mt-1 inline-block rounded-md px-1.5 py-0.5 text-[10px] font-medium"
                                style={{
                                  backgroundColor: COLORS.warningLight,
                                  color: COLORS.warning,
                                }}
                              >
                                Test account
                              </span>
                            )}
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
                            {user.email}
                          </div>

                          <div
                            className="flex items-center gap-2 text-xs"
                            style={{ color: COLORS.textMuted }}
                          >
                            <Phone size={13} />
                            {user.phone}
                          </div>
                        </div>
                      </td>

                      {/* Role */}
                      <td className="px-5 py-4">
                        <span
                          className="inline-flex rounded-lg px-2.5 py-1 text-[11px] font-semibold"
                          style={roleStyles[user.role]}
                        >
                          {user.role.replace("_", " ")}
                        </span>
                      </td>

                      {/* Account status */}
                      <td className="px-5 py-4">
                        <span
                          className="inline-flex items-center gap-1.5 text-xs font-medium"
                          style={{
                            color: user.isActive
                              ? COLORS.success
                              : COLORS.error,
                          }}
                        >
                          <span
                            className="h-2 w-2 rounded-full"
                            style={{
                              backgroundColor: user.isActive
                                ? COLORS.success
                                : COLORS.error,
                            }}
                          />
                          {user.isActive ? "Active" : "Suspended"}
                        </span>
                      </td>

                      {/* Test Account */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            role="switch"
                            aria-checked={user.isTestAccount}
                            aria-label={`Mark ${user.fullName} as ${
                              user.isTestAccount
                                ? "regular account"
                                : "test account"
                            }`}
                            disabled={updatingTestAccount === user.id}
                            onClick={() => handleTestAccountToggle(user)}
                            className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors disabled:cursor-wait disabled:opacity-50 ${
                              user.isTestAccount
                                ? "bg-[#244638]"
                                : "bg-gray-300"
                            }`}
                          >
                            <span
                              className={`inline-block h-4 w-4 rounded-full bg-white shadow transition-transform ${
                                user.isTestAccount
                                  ? "translate-x-6"
                                  : "translate-x-1"
                              }`}
                            />
                          </button>

                          <span
                            className="whitespace-nowrap text-xs font-medium"
                            style={{
                              color: user.isTestAccount
                                ? COLORS.success
                                : COLORS.textMuted,
                            }}
                          >
                            {updatingTestAccount === user.id
                              ? "Updating..."
                              : user.isTestAccount
                                ? "Test Account"
                                : "Regular Account"}
                          </span>
                        </div>
                      </td>

                      {/* Joined */}
                      <td
                        className="whitespace-nowrap px-5 py-4 text-xs"
                        style={{ color: COLORS.textSecondary }}
                      >
                        {formatDate(user.createdAt)}
                      </td>

                      {/* Action */}
                      <td className="px-5 py-4">
                        <Link
                          href={`/adminDashboard/users/${user.id}`}
                          title="View user details"
                          aria-label={`View ${user.fullName}`}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-lg transition hover:bg-black/5"
                          style={{ color: COLORS.primary }}
                        >
                          <Eye size={17} />
                        </Link>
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
                Page {pagination.page} of {pagination.totalPages}
                {" · "}
                {pagination.total} total users
              </p>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={pagination.page <= 1 || loading}
                  onClick={() => fetchUsers(pagination.page - 1)}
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
                  onClick={() => fetchUsers(pagination.page + 1)}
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
      </div>
    </div>
  );
}
