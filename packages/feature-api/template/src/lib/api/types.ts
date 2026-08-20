/** HTTP methods supported by the API client. */
export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

/** Simple string-compatible query parameters. `undefined`/`null` values are skipped. */
export type QueryParams = Record<
  string,
  string | number | boolean | undefined | null
>;

/** Machine-readable error codes returned by the unified error handler. */
export type ApiErrorCode =
  | "timeout"
  | "offline"
  | "network"
  | "unauthorized"
  | "forbidden"
  | "not_found"
  | "validation"
  | "rate_limited"
  | "server_error"
  | "parse"
  | "canceled"
  | "unknown";

/**
 * Consistent error shape thrown by every API call.
 * Catch this type in screens, hooks, and services instead of guessing.
 */
export interface ApiError<TData = unknown> {
  /** Human-readable message safe to display to users. */
  message: string;
  /** HTTP status code, when the server responded. */
  status?: number;
  /** Stable machine-readable category (see {@link ApiErrorCode}). */
  code: ApiErrorCode;
  /** Raw response body when the server responded (may hold field errors). */
  data?: TData;
  /** True when the request was aborted by the caller (cancellation). */
  isCanceled?: boolean;
}

/** Options accepted by every api method. */
export interface ApiRequestOptions {
  /** AbortController signal for request cancellation. */
  signal?: AbortSignal;
  /** Additional headers merged over the defaults. */
  headers?: Record<string, string>;
  /** Query parameters appended to the URL. */
  params?: QueryParams;
  /** Skip the Authorization token for this request (e.g. public endpoints). */
  skipAuth?: boolean;
}

/** Envelope for paginated responses. Backend-agnostic — map any API onto it. */
export interface Paginated<TItem> {
  data: TItem[];
  page: number;
  pageSize: number;
  total: number;
  hasNext: boolean;
  nextPage: number | null;
}

/** Describes a local file ready to upload (React Native asset object). */
export interface UploadOptions {
  /** Local URI of the file, e.g. `file:///...` or `content://...`. */
  uri: string;
  /** File name sent to the server. Defaults to the last URI segment. */
  name?: string;
  /** MIME type, e.g. `image/jpeg`. Defaults to `application/octet-stream`. */
  mimeType?: string;
}
