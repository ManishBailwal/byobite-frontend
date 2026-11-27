
// const API_URL =
//   process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

const API_URL = "http://localhost:3000";

type ApiOptions = RequestInit & {
  token?: string;
};

interface RefreshResponse {
  accessToken: string;
  refreshToken: string;
  user: {
    id: string;
    fullName: string;
    email: string;
    role: "USER" | "ADMIN" | "SUPER_ADMIN";
  };
}

// ==============================
// Authentication Storage
// ==============================

function getAuthStorage(): Storage | null {
  if (typeof window === "undefined") return null;

  if (
    localStorage.getItem("refreshToken") ||
    localStorage.getItem("accessToken")
  ) {
    return localStorage;
  }

  if (
    sessionStorage.getItem("refreshToken") ||
    sessionStorage.getItem("accessToken")
  ) {
    return sessionStorage;
  }

  return null;
}

// Get the currently stored access token.
export function getAccessToken(): string | null {
  return getAuthStorage()?.getItem("accessToken") ?? null;
}

// Get the currently stored user ID.
export function getCurrentUserId(): string | null {
  return getAuthStorage()?.getItem("userId") ?? null;
}


export function getCurrentUserRole():
  | "USER"
  | "ADMIN"
  | "SUPER_ADMIN"
  | null {
  const role = getAuthStorage()?.getItem("userRole");

  if (
    role === "USER" ||
    role === "ADMIN" ||
    role === "SUPER_ADMIN"
  ) {
    return role;
  }

  return null;
}


// Clear authentication data from both storage locations.
export function clearAuthSession() {
  if (typeof window === "undefined") return;

  const keys = [
    "accessToken",
    "refreshToken",
    "userId",
    "userName",
    "userEmail",
    "userRole",
    "adminName",
    "adminEmail",
    "adminRole",
  ];

  [localStorage, sessionStorage].forEach((storage) => {
    keys.forEach((key) => storage.removeItem(key));
  });
}

// ==============================
// Token Refresh
// ==============================

// Prevent multiple simultaneous refresh requests.
let refreshPromise: Promise<string | null> | null = null;

async function refreshAccessToken(): Promise<string | null> {
  const storage = getAuthStorage();

  if (!storage) return null;

  const refreshToken = storage.getItem("refreshToken");

  if (!refreshToken) return null;

  if (!refreshPromise) {
    refreshPromise = (async () => {
      try {
        const response = await fetch(`${API_URL}/auth/refresh`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ refreshToken }),
        });

        const data = await response.json().catch(() => null);

        if (!response.ok || !data?.accessToken || !data?.refreshToken) {
          throw new Error(
            data?.message || "Session refresh failed.",
          );
        }

        const result = data as RefreshResponse;

        // Save both rotated tokens in the original storage.
        storage.setItem("accessToken", result.accessToken);
        storage.setItem("refreshToken", result.refreshToken);

        return result.accessToken;
      } catch (error) {
        console.error("Token refresh failed:", error);

        // Clear invalid authentication data.
        clearAuthSession();

        return null;
      } finally {
        refreshPromise = null;
      }
    })();
  }

  return refreshPromise;
}

// ==============================
// API Request Handler
// ==============================

async function apiRequest<T>(
  endpoint: string,
  options: ApiOptions = {},
): Promise<T> {
  const { token, headers, ...requestOptions } = options;

  // Use the explicitly supplied token, or fall back to stored token.
  const accessToken = token ?? getAccessToken();

  const makeRequest = (currentToken?: string) =>
    fetch(`${API_URL}${endpoint}`, {
      ...requestOptions,
      headers: {
        "Content-Type": "application/json",
        ...(currentToken
          ? { Authorization: `Bearer ${currentToken}` }
          : {}),
        ...headers,
      },
    });

  let response = await makeRequest(accessToken ?? undefined);

  // Attempt token refresh only when an authenticated request fails.
  if (
    response.status === 401 &&
    accessToken &&
    endpoint !== "/auth/refresh"
  ) {
    const newAccessToken = await refreshAccessToken();

    if (newAccessToken) {
      // Retry the original request exactly once.
      response = await makeRequest(newAccessToken);
    }
  }

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(
      data?.message || `Request failed: ${response.status}`,
    );
  }

  return data as T;
}

// ==============================
// API Methods
// ==============================

export const api = {
  get: <T>(endpoint: string, token?: string) =>
    apiRequest<T>(endpoint, {
      method: "GET",
      token,
    }),

  post: <T>(
    endpoint: string,
    body?: unknown,
    token?: string,
  ) =>
    apiRequest<T>(endpoint, {
      method: "POST",
      body: body === undefined ? undefined : JSON.stringify(body),
      token,
    }),

  patch: <T>(
    endpoint: string,
    body?: unknown,
    token?: string,
  ) =>
    apiRequest<T>(endpoint, {
      method: "PATCH",
      body: body === undefined ? undefined : JSON.stringify(body),
      token,
    }),

  put: <T>(
    endpoint: string,
    body?: unknown,
    token?: string,
  ) =>
    apiRequest<T>(endpoint, {
      method: "PUT",
      body: body === undefined ? undefined : JSON.stringify(body),
      token,
    }),

  delete: <T>(endpoint: string, token?: string) =>
    apiRequest<T>(endpoint, {
      method: "DELETE",
      token,
    }),
};
