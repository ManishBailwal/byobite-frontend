
"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";

import AdminHeader from "./components/AdminHeader";
import AdminSidebar from "./components/AdminSidebar";

import { COLORS } from "../../lib/colors";

const pageTitles: Record<string, string> = {
  "/adminDashboard": "Dashboard",
  "/adminDashboard/users": "User Management",
  "/adminDashboard/bites": "Bite Management",
  "/adminDashboard/admins": "Admin Management",
  "/adminDashboard/settings": "Settings",
};

export default function AdminLayoutContent({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();

  const title =
    pageTitles[pathname] ||
    (pathname.startsWith("/adminDashboard/users/")
      ? "User Details"
      : pathname.startsWith("/adminDashboard/bites/")
        ? "Bite Details"
        : "Admin Dashboard");

  return (
    <div
      className="flex min-h-screen"
      style={{
        backgroundColor: COLORS.background,
        color: COLORS.text,
      }}
    >
      <AdminSidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <AdminHeader
          title={title}
          onMenuClick={() => setSidebarOpen(true)}
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-4">
          <div className="mx-auto w-full max-w-[1600px]">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
