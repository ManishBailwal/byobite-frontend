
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

// ==============================
// Bite Details Types
// ==============================

export interface BiteHost {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  profileImage: string | null;
  bio?: string | null;
}

export interface BitePayment {
  id: string;
  purpose: string;
  provider: string;
  status: string;
  amount: number;
  currency: string;
  paidAt: string | null;
  createdAt: string;
}

export interface BiteParticipant {
  id: string;
  userId: string;
  guestCount: number;
  status: string;
  createdAt: string;
  user: {
    id: string;
    fullName: string;
    email: string;
    phone: string;
    profileImage: string | null;
  };
  payments: BitePayment[];
}

export interface BiteBooking {
  id: string;
  guestCount: number;
  status: string;
  createdAt: string;
  payments: BitePayment[];
}

export interface BiteDetailsResponse {
  role: "HOST" | "GUEST";
  bite: DashboardBite & {
    host: BiteHost;
  };
  participants?: BiteParticipant[];
  booking?: BiteBooking;
}

// ==============================
// Bite Details API
// ==============================

/**
 * Fetch detailed information for a Bite.
 * Available to the host and confirmed guests.
 */
export const getBiteDetails = async (
  biteId: string,
): Promise<BiteDetailsResponse> => {
  return api.get<BiteDetailsResponse>(
    `/users/me/bites/${biteId}/details`,
  );
};
