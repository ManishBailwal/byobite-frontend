
"use client";

import { useEffect, useState } from "react";

import {
  Menu,
  Bell,
  ChevronDown,
  Search,
} from "lucide-react";

import { COLORS } from "../../../lib/colors";

interface AdminHeaderProps {
  onMenuClick: () => void;
  title: string;
}

export default function AdminHeader({
  onMenuClick,
  title,
}: AdminHeaderProps) {
  const [adminName, setAdminName] = useState("Admin");
  const [adminRole, setAdminRole] = useState("ADMIN");

  useEffect(() => {
    const storage = localStorage.getItem("accessToken")
      ? localStorage
      : sessionStorage;

    const name = storage.getItem("adminName");
    const role = storage.getItem("adminRole");

    if (name) setAdminName(name);
    if (role) setAdminRole(role);
  }, []);

  const adminInitial = adminName.trim().charAt(0).toUpperCase() || "A";

  const formattedRole =
    adminRole === "SUPER_ADMIN" ? "Super Admin" : "Admin";

  return (
    <header
      className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b px-4 sm:px-6 lg:px-8"
      style={{
        backgroundColor: COLORS.surface,
        borderColor: COLORS.border,
      }}
    >
      {/* Left section */}
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation"
          className="rounded-xl p-2 transition hover:bg-black/5 lg:hidden"
          style={{ color: COLORS.textSecondary }}
        >
          <Menu size={22} />
        </button>

        <div className="min-w-0">
          <h1
            className="truncate text-lg font-semibold sm:text-xl"
            style={{ color: COLORS.text }}
          >
            {title}
          </h1>

          <p
            className="hidden text-xs sm:block"
            style={{ color: COLORS.textMuted }}
          >
            Welcome to your BYOBite workspace
          </p>
        </div>
      </div>

      {/* Right section */}
      <div className="flex shrink-0 items-center gap-2 sm:gap-4">
        {/* Search */}
        <button
          type="button"
          aria-label="Search"
          className="hidden rounded-xl p-2.5 transition hover:bg-black/5 sm:block"
          style={{ color: COLORS.textSecondary }}
        >
          <Search size={19} />
        </button>

        {/* Notifications */}
        <button
          type="button"
          aria-label="Notifications"
          className="relative rounded-xl p-2.5 transition hover:bg-black/5"
          style={{ color: COLORS.textSecondary }}
        >
          <Bell size={19} />

          <span
            className="absolute right-2 top-2 h-2 w-2 rounded-full border-2"
            style={{
              backgroundColor: COLORS.secondary,
              borderColor: COLORS.surface,
            }}
          />
        </button>

        <div
          className="hidden h-8 w-px sm:block"
          style={{ backgroundColor: COLORS.border }}
        />

        {/* Admin Profile */}
        <button
          type="button"
          aria-label="Admin profile"
          className="flex items-center gap-2 rounded-xl p-1.5 transition hover:bg-black/5"
        >
          {/* Avatar */}
          <div
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold"
            style={{
              backgroundColor: COLORS.primaryLight,
              color: COLORS.primary,
            }}
          >
            {adminInitial}
          </div>

          {/* Name and Role */}
          <div className="hidden min-w-0 text-left sm:block">
            <p
              className="max-w-[130px] truncate text-xs font-semibold"
              style={{ color: COLORS.text }}
            >
              {adminName}
            </p>

            <p
              className="text-[10px]"
              style={{ color: COLORS.textMuted }}
            >
              {formattedRole}
            </p>
          </div>

          <ChevronDown
            size={15}
            className="hidden sm:block"
            style={{ color: COLORS.textMuted }}
          />
        </button>
      </div>
    </header>
  );
}
