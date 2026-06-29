// ─── API Layer ─────────────────────────────────────────────────────────────────
// Single Responsibility: centralised HTTP client.
// DRY: every service calls this rather than owning its own fetch logic.

import { API_BASE_URL, TOKEN_KEY } from './config';

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

interface RequestOptions extends RequestInit {
  skipAuth?: boolean;
}

/**
 * Core fetch wrapper.
 * - Attaches Bearer token when available
 * - Parses Laravel-style validation errors
 * - Throws `ApiError` so callers get typed errors
 */
export async function apiFetch<T = unknown>(
  endpoint: string,
  options: RequestOptions = {},
): Promise<T> {
  const { skipAuth, ...fetchOptions } = options;

  const token =
    typeof localStorage !== 'undefined'
      ? localStorage.getItem(TOKEN_KEY)
      : null;

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
    ...(fetchOptions.headers as Record<string, string>),
  };

  if (token && !skipAuth) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...fetchOptions,
    headers,
  });

  if (!response.ok) {
    // Only redirect to login when we actually sent a token (i.e., the session
    // expired). Public requests with no token should NOT redirect — they just
    // get an error thrown so the caller can handle it gracefully.
    if (response.status === 401 && token && typeof window !== 'undefined') {
      localStorage.removeItem(TOKEN_KEY);
      window.location.href = '/timetable/login';
    }

    const errorBody = await response
      .json()
      .catch(() => ({ message: 'Request failed' }));

    // Extract the first Laravel validation error if present
    let message: string = errorBody?.message ?? `HTTP ${response.status}`;
    if (errorBody?.errors && typeof errorBody.errors === 'object') {
      const firstKey = Object.keys(errorBody.errors)[0];
      const firstMessages = errorBody.errors[firstKey];
      if (Array.isArray(firstMessages) && firstMessages.length > 0) {
        message = firstMessages[0];
      }
    }

    throw new ApiError(message, response.status);
  }

  return response.json() as Promise<T>;
}

// ── Convenience methods ────────────────────────────────────────────────────────

export const apiGet = <T>(endpoint: string, opts?: RequestOptions) =>
  apiFetch<T>(endpoint, { ...opts, method: 'GET' });

export const apiPost = <T>(
  endpoint: string,
  data: unknown,
  opts?: RequestOptions,
) =>
  apiFetch<T>(endpoint, {
    ...opts,
    method: 'POST',
    body: JSON.stringify(data),
  });

export const apiPatch = <T>(
  endpoint: string,
  data: unknown,
  opts?: RequestOptions,
) =>
  apiFetch<T>(endpoint, {
    ...opts,
    method: 'PATCH',
    body: JSON.stringify(data),
  });

export const apiDelete = <T>(endpoint: string, opts?: RequestOptions) =>
  apiFetch<T>(endpoint, { ...opts, method: 'DELETE' });
