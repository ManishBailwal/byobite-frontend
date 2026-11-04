
import { api } from './client';

// ==============================
// Request Types
// ==============================

export interface SignupPayload {
  fullName: string;
  email: string;
  phone: string;
  password: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RefreshTokenPayload {
  refreshToken: string;
}

export interface ForgotPasswordPayload {
  email: string;
}

export interface VerifyResetOtpPayload {
  email: string;
  otp: string;
}

export interface ResetPasswordPayload {
  resetToken: string;
  newPassword: string;
}

// ==============================
// Response Types
// ==============================

export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  user: {
    id: string;
    fullName: string;
    email: string;
    phone: string;
    profileImage: string | null;
    bio: string | null;
    role: 'USER' | 'ADMIN' | 'SUPER_ADMIN';
    isEmailVerified: boolean;
    isPhoneVerified: boolean;
    ageVerifiedAt: string | null;
    createdAt: string;
  };
}

// ==============================
// Authentication APIs
// ==============================

export const authApi = {
  signup: (payload: SignupPayload) =>
    api.post<LoginResponse>('/auth/signup', payload),

  login: (payload: LoginPayload) =>
    api.post<LoginResponse>('/auth/login', payload),

  refresh: (payload: RefreshTokenPayload) =>
    api.post('/auth/refresh', payload),

  logout: (payload: RefreshTokenPayload) =>
    api.post('/auth/logout', payload),

  forgotPassword: (payload: ForgotPasswordPayload) =>
    api.post('/auth/forgot-password', payload),

  verifyResetOtp: (payload: VerifyResetOtpPayload) =>
    api.post('/auth/verify-reset-otp', payload),

  resetPassword: (payload: ResetPasswordPayload) =>
    api.post('/auth/reset-password', payload),
};
