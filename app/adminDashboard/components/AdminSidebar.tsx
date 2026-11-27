
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  UtensilsCrossed,
  ShieldCheck,
  Settings,
  Heart,
  X,
  LogOut,
  FileText,
  Activity,
  type LucideIcon,
} from "lucide-react";

import { COLORS } from "../../../lib/colors";
import { authApi } from "@/app/api/auth.api";
import {
  clearAuthSession,
  getCurrentUserRole,
} from "@/app/api/client";

interface AdminSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

type NavigationItem = {
  name: string;
  href: string;
  icon: LucideIcon;
  superAdminOnly?: boolean;
};

type NavigationSection = {
  label: string;
  items: NavigationItem[];
};

const navigation: NavigationSection[] = [
  {
    label: "Overview",
    items: [
      {
        name: "Dashboard",
        href: "/adminDashboard",
        icon: LayoutDashboard,
      },
    ],
  },
  {
    label: "Management",
    items: [
      {
        name: "Users",
        href: "/adminDashboard/users",
        icon: Users,
      },
      {
        name: "Bites",
        href: "/adminDashboard/bites",
        icon: UtensilsCrossed,
      },
      {
        name: "Administrators",
        href: "/adminDashboard/admins",
        icon: ShieldCheck,
      },
    ],
  },
  {
    label: "Monitoring",
    items: [
      {
        name: "System Logs",
        href: "/adminDashboard/system-logs",
        icon: FileText,
        superAdminOnly: true,
      },
      {
        name: "User Activity Logs",
        href: "/adminDashboard/user-activity-logs",
        icon: Activity,
        superAdminOnly: true,
      },
    ],
  },
  {
    label: "Preferences",
    items: [
      {
        name: "Settings",
        href: "/adminDashboard/settings",
        icon: Settings,
      },
    ],
  },
];

export default function AdminSidebar({
  isOpen,
  onClose,
}: AdminSidebarProps) {
  const pathname = usePathname();
  const router = useRouter();

  const [loggingOut, setLoggingOut] = useState(false);
  const [userRole, setUserRole] = useState<
    "USER" | "ADMIN" | "SUPER_ADMIN" | null
  >(null);

  // Read role after component mounts to avoid hydration mismatch.
  useEffect(() => {
    setUserRole(getCurrentUserRole());
  }, []);

  // ==============================
  // Logout Handler
  // ==============================

  const handleLogout = async () => {
    if (loggingOut) return;

    const confirmed = window.confirm(
      "Are you sure you want to log out?"
    );

    if (!confirmed) return;

    setLoggingOut(true);

    try {
      const refreshToken =
        localStorage.getItem("refreshToken") ||
        sessionStorage.getItem("refreshToken");

      if (refreshToken) {
        await authApi.logout({ refreshToken });
      }
    } catch (error) {
      console.error("Logout API request failed:", error);
    } finally {
      clearAuthSession();
      onClose();

      router.replace("/login");
      router.refresh();
    }
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px] lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[260px] flex-col border-r transition-transform duration-300 lg:static lg:z-auto lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        style={{
          backgroundColor: COLORS.surface,
          borderColor: COLORS.border,
        }}
      >
        {/* Brand */}
        <div
          className="flex h-[76px] shrink-0 items-center justify-between border-b px-6"
          style={{ borderColor: COLORS.borderLight }}
        >
          <Link
            href="/"
            onClick={onClose}
            className="flex items-center gap-3"
          >
            <div
              className="flex h-10 w-10 items-center justify-center rounded-xl"
              style={{
                backgroundColor: COLORS.primary,
                color: COLORS.textInverse,
              }}
            >
              <Heart size={21} />
            </div>

            <div>
              <p
                className="text-lg font-bold tracking-tight"
                style={{ color: COLORS.primary }}
              >
                BYOBite
              </p>

              <p
                className="text-[10px] font-semibold uppercase tracking-[0.16em]"
                style={{ color: COLORS.textMuted }}
              >
                Administration
              </p>
            </div>
          </Link>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 transition hover:bg-black/5 lg:hidden"
            aria-label="Close menu"
          >
            <X size={19} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="shrink-0 space-y-8 overflow-y-auto px-4 py-7">
          {navigation.map((section) => {
            const visibleItems = section.items.filter(
              (item) =>
                !item.superAdminOnly ||
                userRole === "SUPER_ADMIN"
            );

            if (visibleItems.length === 0) return null;

            return (
              <div key={section.label}>
                <p
                  className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.16em]"
                  style={{ color: COLORS.textMuted }}
                >
                  {section.label}
                </p>

                <div className="space-y-1">
                  {visibleItems.map((item) => {
                    const Icon = item.icon;

                    const isActive =
                      item.href === "/adminDashboard"
                        ? pathname === item.href
                        : pathname === item.href ||
                          pathname.startsWith(`${item.href}/`);

                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={onClose}
                        className="group flex items-center gap-3 rounded-xl px-3.5 py-3 text-[13px] font-medium transition-all"
                        style={{
                          backgroundColor: isActive
                            ? COLORS.primaryLight
                            : "transparent",
                          color: isActive
                            ? COLORS.primary
                            : COLORS.textSecondary,
                        }}
                      >
                        <Icon
                          size={19}
                          strokeWidth={isActive ? 2.3 : 1.8}
                        />

                        <span>{item.name}</span>

                        {isActive && (
                          <span
                            className="ml-auto h-1.5 w-1.5 rounded-full"
                            style={{
                              backgroundColor: COLORS.primary,
                            }}
                          />
                        )}
                      </Link>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </nav>

        {/* Sidebar Footer */}
        <div className="shrink-0 px-4 pb-4">
          {/* Admin Portal Card */}
          <div
            className="rounded-xl p-3"
            style={{ backgroundColor: COLORS.background }}
          >
            <div className="flex items-center gap-2">
              <div
                className="flex h-8 w-8 items-center justify-center rounded-lg"
                style={{
                  backgroundColor: COLORS.primaryLight,
                  color: COLORS.primary,
                }}
              >
                <ShieldCheck size={17} />
              </div>

              <div>
                <p
                  className="text-xs font-semibold"
                  style={{ color: COLORS.text }}
                >
                  Admin Portal
                </p>

                <p
                  className="text-[10px]"
                  style={{ color: COLORS.textMuted }}
                >
                  BYOBite Management
                </p>
              </div>
            </div>
          </div>

          {/* Logout Button */}
          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            className="mt-3 flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-all hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60"
            style={{ color: COLORS.error }}
          >
            <LogOut size={18} />

            <span>
              {loggingOut ? "Logging out..." : "Logout"}
            </span>
          </button>
        </div>
      </aside>
    </>
  );
}
