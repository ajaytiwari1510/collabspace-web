/**
 * Generic API response envelope types.
 *
 * Mirrors the contract defined in the API Specification document
 * (Section 1: Global Conventions). Every backend endpoint returns one
 * of these two shapes — this file is the frontend's side of that
 * contract. See Folder Structure Guide, Section 4.3 for the
 * frontend/backend type-sync strategy and its known limitations.
 */

export interface ApiSuccess<T> {
  success: true;
  data: T;
  meta?: PaginationMeta;
}

export interface ApiErrorDetail {
  field: string;
  message: string;
}

export interface ApiError {
  success: false;
  error: {
    code: string;
    message: string;
    details?: ApiErrorDetail[];
  };
}

export type ApiResponse<T> = ApiSuccess<T> | ApiError;

export interface PaginationMeta {
  total: number;
  nextCursor: string | null;
  hasMore: boolean;
}

export interface PaginatedResponse<T> {
  success: true;
  data: T[];
  meta: PaginationMeta;
}
