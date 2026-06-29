// ─── TanStack Query Hooks ──────────────────────────────────────────────────────
// DRY: a factory function `makeResourceHooks` generates all CRUD hooks
// for a resource without copy-pasting useQuery/useMutation boilerplate.
//
// SOLID principles applied:
//   - Single Responsibility: each hook handles one resource operation
//   - Open/Closed: add a new resource by calling makeResourceHooks('newResource')
//   - Dependency Inversion: pages depend on hook interfaces, not API calls

import {
  useMutation,
  useQuery,
  useQueryClient,
  type UseQueryOptions,
} from '@tanstack/react-query';
import { apiDelete, apiGet, apiPatch, apiPost } from '../lib/api';

// ─── Shared pagination response shape ──────────────────────────────────────────

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  totalPages: number;
  perPage: number;
  current_page?: number;
}

// ─── Factory ───────────────────────────────────────────────────────────────────

/**
 * Generates useQuery + useMutation hooks for a REST resource.
 * @param resource  API path segment, e.g. "venues" → /venues
 * @param queryKey  TanStack Query cache key prefix
 */
export function makeResourceHooks<T extends { id: number | string }>(
  resource: string,
  queryKey: string,
) {
  // ── List (paginated) ────────────────────────────────────────────────────────

  function useList(
    page = 1,
    perPage = 10,
    extra?: Partial<UseQueryOptions<PaginatedResponse<T>>>,
  ) {
    return useQuery<PaginatedResponse<T>>({
      queryKey: [queryKey, page, perPage],
      queryFn: () =>
        apiGet<PaginatedResponse<T>>(
          `/${resource}?page=${page}&per_page=${perPage}`,
        ),
      ...extra,
    });
  }

  // ── List (all, no pagination) ────────────────────────────────────────────────

  function useAll(extra?: Partial<UseQueryOptions<PaginatedResponse<T>>>) {
    return useQuery<PaginatedResponse<T>>({
      queryKey: [queryKey, 'all'],
      queryFn: () =>
        apiGet<PaginatedResponse<T>>(`/${resource}?page=1&per_page=1000`),
      ...extra,
    });
  }

  // ── Create ──────────────────────────────────────────────────────────────────

  function useCreate() {
    const qc = useQueryClient();
    return useMutation({
      mutationFn: (data: Record<string, unknown>) =>
        apiPost<T>(`/${resource}`, data),
      onSuccess: () => qc.invalidateQueries({ queryKey: [queryKey] }),
    });
  }

  // ── Update ──────────────────────────────────────────────────────────────────

  function useUpdate() {
    const qc = useQueryClient();
    return useMutation({
      mutationFn: ({
        id,
        data,
      }: {
        id: number | string;
        data: Record<string, unknown>;
      }) => apiPatch<T>(`/${resource}/${id}`, data),
      onSuccess: () => qc.invalidateQueries({ queryKey: [queryKey] }),
    });
  }

  // ── Delete ──────────────────────────────────────────────────────────────────

  function useRemove() {
    const qc = useQueryClient();
    return useMutation({
      mutationFn: (id: number | string) => apiDelete(`/${resource}/${id}`),
      onSuccess: () => qc.invalidateQueries({ queryKey: [queryKey] }),
    });
  }

  return { useList, useAll, useCreate, useUpdate, useRemove };
}
