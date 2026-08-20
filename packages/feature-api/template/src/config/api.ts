/**
 * Centralized API configuration — the single source of truth for networking.
 *
 * All values are read from Expo public environment variables (prefixed
 * `EXPO_PUBLIC_` so they are inlined at build time). Update `.env` to change
 * the server without touching any source code.
 */
export interface ApiConfig {
  /** Base URL for every request. Example: `https://api.example.com/api` */
  baseURL: string;
  /** Request timeout in milliseconds (0 disables the timeout). */
  timeout: number;
  /** Number of retries for idempotent (GET) requests on transient failures. */
  retryAttempts: number;
  /** Log request/response summaries to the console when enabled. */
  enableLogging: boolean;
}

function readInt(value: string | undefined, fallback: number): number {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : fallback;
}

export const apiConfig: ApiConfig = {
  baseURL: process.env.EXPO_PUBLIC_API_URL ?? "",
  timeout: readInt(process.env.EXPO_PUBLIC_API_TIMEOUT, 30000),
  retryAttempts: readInt(process.env.EXPO_PUBLIC_API_RETRY_ATTEMPTS, 2),
  enableLogging:
    process.env.EXPO_PUBLIC_API_ENABLE_LOGGING === "true" || __DEV__,
};

export function assertApiConfig(): void {
  if (!apiConfig.baseURL) {
    throw new Error(
      "EXPO_PUBLIC_API_URL is not set. Copy `.env.example` to `.env` and set EXPO_PUBLIC_API_URL to your server URL.",
    );
  }
}
