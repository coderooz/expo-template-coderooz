/**
 * Networking API — the official networking layer for Coderooz Expo apps.
 *
 * Import from a single entry point:
 *
 * ```ts
 * import { api } from "@/lib/api";
 * import { useApiRequest, useNetworkStatus } from "@/lib/api";
 * ```
 */
export { api, axiosInstance } from "./client";
export {
  setAuthTokenProvider,
  setAuthHeaderProvider,
  setOnUnauthorized,
  clearAuthHooks,
  getAuthTokenProvider,
  getAuthHeaderProvider,
  getOnUnauthorized,
} from "./auth";
export { normalizeError, toApiError } from "./errors";
export {
  buildQueryString,
  buildUrl,
  paginate,
  createPageParams,
} from "./utils";
export { uploadFile, downloadFile } from "./files";
export type {
  ApiError,
  ApiErrorCode,
  ApiRequestOptions,
  HttpMethod,
  Paginated,
  QueryParams,
  UploadOptions,
} from "./types";
export type { AuthTokenProvider, AuthHeaderProvider, OnUnauthorized } from "./auth";
