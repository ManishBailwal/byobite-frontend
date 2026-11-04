
import { api } from "./client";

// ==============================
// User Types
// ==============================

export type UserRole = "USER" | "ADMIN" | "SUPER_ADMIN";

export interface AdminUser {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  profileImage: string | null;
  role: UserRole;
  isActive: boolean;
  isEmailVerified: boolean;
  isPhoneVerified: boolean;
  isTestAccount: boolean;
  suspendedAt: string | null;
  suspensionReason: string | null;
  createdAt: string;
}

// ==============================
// Response Types
// ==============================

export interface UsersResponse {
  users: AdminUser[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

// ==============================
// Admin User APIs
// ==============================

export const usersApi = {
  getAll: (token: string, page = 1, limit = 20) =>
    api.get<UsersResponse>(
      `/admin/users?page=${page}&limit=${limit}`,
      token
    ),

    toggleTestAccount: (
  userId: string,
  isTestAccount: boolean,
  token: string,
) =>
  api.patch(
    `/admin/users/${userId}/test-account`,
    { isTestAccount },
    token,
  ),
};


