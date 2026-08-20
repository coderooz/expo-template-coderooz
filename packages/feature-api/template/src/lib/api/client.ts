import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from "axios";
import { apiConfig } from "@/config/api";
import { applyAuthHeaders, getOnUnauthorized } from "./auth";
import { normalizeError } from "./errors";
import { ApiError, ApiRequestOptions, QueryParams } from "./types";

/**
 * Internal config: regular axios config plus our `skipAuth` flag.
 * Read by the request interceptor; never required by callers.
 */
interface InternalRequestConfig extends AxiosRequestConfig {
  skipAuth?: boolean;
}

function toConfig(options?: ApiRequestOptions): InternalRequestConfig {
  return {
    signal: options?.signal,
    headers: options?.headers,
    params: options?.params,
    skipAuth: options?.skipAuth,
  };
}

function buildQueryString(params?: QueryParams): string {
  if (!params) return "";
  const parts: string[] = [];
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null) continue;
    parts.push(`${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`);
  }
  return parts.length > 0 ? `?${parts.join("&")}` : "";
}

function logRequest(config: InternalRequestConfig): void {
  const method = (config.method ?? "GET").toUpperCase();
  console.log(`[api] → ${method} ${config.url}${buildQueryString(config.params)}`);
}

function logResponse(response: AxiosResponse): void {
  console.log(`[api] ← ${response.status} ${response.config.url}`);
}

const instance: AxiosInstance = axios.create({
  baseURL: apiConfig.baseURL,
  timeout: apiConfig.timeout,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

instance.interceptors.request.use(async (config) => {
  const internal = config as InternalRequestConfig;
  await applyAuthHeaders(config.headers, internal.skipAuth === true);
  if (apiConfig.enableLogging) logRequest(internal);
  return config;
});

instance.interceptors.response.use(
  (response) => {
    if (apiConfig.enableLogging) logResponse(response);
    return response;
  },
  (error: unknown) => {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      const handler = getOnUnauthorized();
      if (handler) void handler(error);
    }
    return Promise.reject(normalizeError<unknown>(error));
  },
);

async function dispatch<T>(config: InternalRequestConfig): Promise<T> {
  const response = await instance.request<T>(config);
  return response.data;
}

async function dispatchFull<T>(config: InternalRequestConfig): Promise<AxiosResponse<T>> {
  return instance.request<T>(config);
}

const RETRYABLE_CODES = new Set(["timeout", "network", "server_error"]);

function isRetryable(error: ApiError): boolean {
  if (error.isCanceled) return false;
  if (error.code === "rate_limited") return false;
  return RETRYABLE_CODES.has(error.code) || (error.status ?? 0) >= 500;
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Retry idempotent requests (GET) on transient failures with exponential
 * backoff. Respects `apiConfig.retryAttempts`. Never retries 4xx responses.
 */
async function withRetry<T>(request: () => Promise<T>): Promise<T> {
  let attempt = 0;
  for (;;) {
    try {
      return await request();
    } catch (error) {
      if (!isRetryable(error as ApiError) || attempt >= apiConfig.retryAttempts) {
        throw error;
      }
      attempt += 1;
      await delay(Math.min(1000 * 2 ** attempt, 8000));
    }
  }
}

/**
 * Shared API client. Use these methods from your services — never repeat
 * networking boilerplate.
 *
 * ```ts
 * const todos = await api.get<Todo[]>("/todos", { params: { page: 1 } });
 * const todo = await api.post<Todo>("/todos", { title: "Buy milk" });
 * ```
 */
export const api = {
  get<T>(url: string, options?: ApiRequestOptions): Promise<T> {
    return withRetry(() => dispatch<T>({ method: "GET", url, ...toConfig(options) }));
  },

  post<T>(url: string, data?: unknown, options?: ApiRequestOptions): Promise<T> {
    return dispatch<T>({ method: "POST", url, data, ...toConfig(options) });
  },

  put<T>(url: string, data?: unknown, options?: ApiRequestOptions): Promise<T> {
    return dispatch<T>({ method: "PUT", url, data, ...toConfig(options) });
  },

  patch<T>(url: string, data?: unknown, options?: ApiRequestOptions): Promise<T> {
    return dispatch<T>({ method: "PATCH", url, data, ...toConfig(options) });
  },

  delete<T>(url: string, options?: ApiRequestOptions): Promise<T> {
    return dispatch<T>({ method: "DELETE", url, ...toConfig(options) });
  },

  /** Send `multipart/form-data` (used by {@link uploadFile}). */
  postForm<T>(url: string, formData: FormData, options?: ApiRequestOptions): Promise<T> {
    return dispatch<T>({
      method: "POST",
      url,
      data: formData,
      ...toConfig(options),
      headers: { "Content-Type": "multipart/form-data", ...options?.headers },
    });
  },

  /** Access the raw axios response (headers, status) instead of just data. */
  getFull<T>(url: string, options?: ApiRequestOptions): Promise<AxiosResponse<T>> {
    return withRetry(() => dispatchFull<T>({ method: "GET", url, ...toConfig(options) }));
  },

  /** Escape hatch for advanced use — custom interceptors, adapters, ... */
  instance,
};

/** The underlying axios instance, exported for advanced customization. */
export { instance as axiosInstance };
