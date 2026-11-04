
import { api } from "./client";

// ==============================
// Types
// ==============================

export type AdminRole = "ADMIN" | "SUPER_ADMIN";

export interface AdminRecord {
  id: string;
  fullName: string;
  email: string;
  phone?: string;
  role: AdminRole;
  isActive: boolean;
  isEmailVerified?: boolean;
  createdAt?: string;
  suspendedAt?: string | null;
  suspensionReason?: string | null;
}

export interface CreateAdminPayload {
  fullName: string;
  email: string;
  phone: string;
  password: string;
}

export interface AdminsResponse {
  admins: AdminRecord[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface CreateAdminResponse {
  message: string;
  data: AdminRecord;
}

export interface DeactivateAdminResponse {
  message: string;
  data: AdminRecord;
}

// ==============================
// Admin Management APIs
// ==============================

export const adminsApi = {
  getAll: (
    token: string,
    page = 1,
    limit = 10,
    search = "",
  ) => {
    const params = new URLSearchParams({
      page: String(page),
      limit: String(limit),
    });

    if (search.trim()) {
      params.set("search", search.trim());
    }

    return api.get<AdminsResponse>(
      `/admin/admins?${params.toString()}`,
      token,
    );
  },

  create: (
    payload: CreateAdminPayload,
    token: string,
  ) =>
    api.post<CreateAdminResponse>(
      "/admin/admins",
      payload,
      token,
    ),

  deactivate: (
    adminId: string,
    token: string,
  ) =>
    api.delete<DeactivateAdminResponse>(
      `/admin/admins/${adminId}`,
      token,
    ),
};
