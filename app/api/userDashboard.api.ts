
import { api } from "./client";

// ==============================
// Dashboard Types
// ==============================

export interface DashboardUser {
  id: string;
  fullName: string;
  email: string;
  profileImage: string | null;
  bio: string | null;
}

export interface DashboardBite {
  id: string;
  title: string;
  description?: string;
  category?: string;
  city: string;
  country: string;
  address?: string | null;
  venueName?: string | null;
  startDate: string;
  endDate: string;
  maxParticipants: number;
  status: "DRAFT" | "PUBLISHED" | "FULL" | "CANCELLED" | "COMPLETED";
  coverImage: string | null;

  // Present for joined Bites
  bookingId?: string;
  guestCount?: number;
  bookingStatus?: "CONFIRMED" | "CANCELLED" | "COMPLETED";

  // Present in upcomingBites
  activityType?: "HOSTED" | "JOINED";
}

export interface DashboardStats {
  upcoming: number;
  joined: number;
  hosted: number;
  total: number;
}

export interface UserDashboardResponse {
  user: DashboardUser;
  stats: DashboardStats;
  upcomingBites: DashboardBite[];
  joinedBites: DashboardBite[];
  hostedBites: DashboardBite[];
}

// ==============================
// Dashboard API
// ==============================

/**
 * Fetch the authenticated user's dashboard.
 * Authentication token is automatically attached
 * by the shared API client.
 */
export const getUserDashboard = async (): Promise<UserDashboardResponse> => {
  return api.get<UserDashboardResponse>("/users/me/dashboard");
};
