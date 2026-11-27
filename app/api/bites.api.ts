
import { api } from "./client";

// =====================================================
// TYPES
// =====================================================

export type BiteStatus =
  | "DRAFT"
  | "PUBLISHED"
  | "FULL"
  | "CANCELLED"
  | "COMPLETED";

export type JoinRequestStatus =
  | "PENDING"
  | "APPROVED"
  | "REJECTED"
  | "WITHDRAWN"
  | "CANCELLED";

export type BookingStatus =
  | "CONFIRMED"
  | "CANCELLED"
  | "COMPLETED";

export type PaymentStatus =
  | "PENDING"
  | "SUCCESS"
  | "FAILED"
  | "REFUNDED"
  | "PARTIALLY_REFUNDED";

export type PaymentPurpose =
  | "JOIN_FEE"
  | "HOSTING_FEE";

// =====================================================
// HOST
// =====================================================

export interface BiteHost {
  id: string;
  fullName: string;
  email?: string;
  phone?: string;
  profileImage?: string | null;
  bio?: string | null;
  isActive?: boolean;
  isEmailVerified?: boolean;
  isPhoneVerified?: boolean;
}

// =====================================================
// BITE
// =====================================================

export interface BiteRecord {
  id: string;
  title: string;
  description: string;
  category: string;

  hostId: string;
  host: BiteHost;

  countryCode: string;
  country: string;
  city: string;
  capacity: number;
  address?: string | null;
  venueName?: string | null;

  latitude?: string | number | null;
  longitude?: string | number | null;

  startDate: string;
  endDate: string;

  maxParticipants: number;

  // Price per guest in the smallest currency unit.
  // Example: ₹499 = 49900 paise.
  price: number;
  currency: string;

  status: BiteStatus;

  coverImage?: string | null;
  requirements?: string | null;

  isPublic: boolean;

  createdAt: string;
  updatedAt: string;

  _count?: {
    joinRequests?: number;
    bookings?: number;
    payments?: number;
    reviews?: number;
    capacityReservations?: number;
  };
}

// =====================================================
// CREATE / UPDATE PAYLOADS
// =====================================================

export interface CreateBitePayload {
  title: string;
  description: string;
  category: string;

  countryCode: string;
  country: string;
  city: string;
  address?: string;
  venueName?: string;

  latitude?: number;
  longitude?: number;

  startDate: string;
  endDate: string;

  maxParticipants: number;

  // Price per guest in the smallest currency unit.
  // 0 means the Bite is free.
  price: number;

  coverImage?: string;
  requirements?: string;
}

export type UpdateBitePayload = Partial<CreateBitePayload> & {
  hostId?: string;
};

export interface UpdateBiteStatusPayload {
  status: BiteStatus;
}

// =====================================================
// QUERY PARAMETERS
// =====================================================

export interface GetBitesParams {
  page?: number;
  limit?: number;

  search?: string;
  status?: BiteStatus;

  city?: string;
  countryCode?: string;
  category?: string;

  startDate?: string;
  endDate?: string;

  sortBy?:
    | "createdAt"
    | "updatedAt"
    | "startDate"
    | "endDate"
    | "title";

  sortOrder?: "asc" | "desc";
}

// =====================================================
// PAGINATION
// =====================================================

export interface BitesPagination {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage?: boolean;
  hasPreviousPage?: boolean;
}

export interface BitesResponse {
  data: BiteRecord[];
  pagination: BitesPagination;
}

// =====================================================
// BITE STATISTICS
// =====================================================

export interface BiteStats {
  total: number;
  draft: number;
  published: number;
  full: number;
  cancelled: number;
  completed: number;
  upcoming: number;
  totalParticipants: number;
}

// =====================================================
// PARTICIPANTS
// =====================================================

export interface BiteParticipant {
  id: string;
  biteId: string;
  userId: string;
  guestCount: number;
  status: BookingStatus;
  createdAt: string;

  user: {
    id: string;
    fullName: string;
    email: string;
    phone: string;
    profileImage?: string | null;
  };

  joinRequest?: {
    id: string;
    status: JoinRequestStatus;
    introduction?: string | null;
  };

  payments?: BitePayment[];
}

// =====================================================
// JOIN REQUESTS
// =====================================================

export interface BiteJoinRequest {
  id: string;
  biteId: string;
  userId: string;
  introduction?: string | null;
  guestCount: number;
  status: JoinRequestStatus;
  createdAt: string;
  updatedAt: string;

  user: {
    id: string;
    fullName: string;
    email: string;
    phone: string;
    profileImage?: string | null;
  };

  reservation?: {
    id: string;
    guestCount: number;
    status: string;
    expiresAt: string;
  } | null;

  booking?: {
    id: string;
    status: BookingStatus;
    guestCount: number;
  } | null;
}

// =====================================================
// PAYMENTS
// =====================================================

export interface BitePayment {
  id: string;
  userId: string;
  biteId?: string | null;
  joinRequestId?: string | null;
  bookingId?: string | null;

  purpose: PaymentPurpose;
  provider: "RAZORPAY";
  status: PaymentStatus;

  amount: number;
  currency: string;

  paidAt?: string | null;
  createdAt: string;

  user?: {
    id: string;
    fullName: string;
    email: string;
  };
}

// =====================================================
// API RESPONSE TYPES
// =====================================================

export interface BiteDetailsResponse extends BiteRecord {}

export interface BiteParticipantsResponse {
  data: BiteParticipant[];
}

export interface BiteJoinRequestsResponse {
  data: BiteJoinRequest[];
}

export interface BitePaymentsResponse {
  data: BitePayment[];
}

// =====================================================
// HELPERS
// =====================================================

function buildBiteQuery(params: GetBitesParams = {}) {
  const searchParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (
      value !== undefined &&
      value !== null &&
      value !== ""
    ) {
      searchParams.set(key, String(value));
    }
  });

  const query = searchParams.toString();

  return query ? `?${query}` : "";
}

// =====================================================
// ADMIN BITES APIs
// =====================================================

export const bitesApi = {
  // Get all Bites for admin
  getAll: (
    token: string,
    params: GetBitesParams = {},
  ) =>
    api.get<BitesResponse>(
      `/admin/bites${buildBiteQuery(params)}`,
      token,
    ),

  // Get Bite statistics
  getStats: (token: string) =>
    api.get<BiteStats>(
      "/admin/bites/stats",
      token,
    ),

  // Get single Bite details
  getById: (
    biteId: string,
    token: string,
  ) =>
    api.get<BiteDetailsResponse>(
      `/admin/bites/${biteId}`,
      token,
    ),

  // Create Bite as admin
  create: (
    payload: CreateBitePayload,
    token: string,
  ) =>
    api.post<BiteRecord>(
      "/admin/bites",
      payload,
      token,
    ),

  // Update Bite
  update: (
    biteId: string,
    payload: UpdateBitePayload,
    token: string,
  ) =>
    api.patch<BiteRecord>(
      `/admin/bites/${biteId}`,
      payload,
      token,
    ),

  // Update Bite status
  updateStatus: (
    biteId: string,
    status: BiteStatus,
    token: string,
  ) =>
    api.patch<BiteRecord>(
      `/admin/bites/${biteId}/status`,
      { status },
      token,
    ),


    // Delete Bite (Super Admin only)
delete: (
  biteId: string,
  token: string,
) =>
  api.delete<{
    success: boolean;
    message: string;
    biteId: string;
  }>(
    `/admin/bites/${biteId}`,
    token,
  ),
  // Get Bite participants
  getParticipants: (
    biteId: string,
    token: string,
  ) =>
    api.get<BiteParticipant[]>(
      `/admin/bites/${biteId}/participants`,
      token,
    ),

  // Get Bite join requests
  getJoinRequests: (
    biteId: string,
    token: string,
  ) =>
    api.get<BiteJoinRequest[]>(
      `/admin/bites/${biteId}/requests`,
      token,
    ),

  // Get Bite payments
  getPayments: (
    biteId: string,
    token: string,
  ) =>
    api.get<BitePayment[]>(
      `/admin/bites/${biteId}/payments`,
      token,
    ),
};

// =====================================================
// PUBLIC BITES APIs
// =====================================================

export const publicBitesApi = {
  // Browse public Bites
  getAll: (params: GetBitesParams = {}) =>
    api.get<BitesResponse>(
      `/bites${buildBiteQuery(params)}`,
    ),

  // Get public Bite details
  getById: (biteId: string) =>
    api.get<BiteDetailsResponse>(
      `/bites/${biteId}`,
    ),

  // Create Bite as a regular user
  create: (
    payload: CreateBitePayload,
    token: string,
  ) =>
    api.post<BiteRecord>(
      "/bites",
      payload,
      token,
    ),

  // Book a public Bite using the authenticated user's account
  book: (
    biteId: string,
    guestCount: number,
    token: string,
  ) =>
    api.post<unknown>(
      `/bites/${biteId}/bookings`,
      { guestCount },
      token,
    ),
};
