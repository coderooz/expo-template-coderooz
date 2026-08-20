import axios, { AxiosError } from "axios";

/**
 * Authentication extension point for the API client.
 *
 * This module deliberately implements NO authentication. It only provides
 * hooks so any auth provider (Clerk, Auth0, Firebase, Supabase, custom JWT,
 * OAuth) can be plugged in without touching the core client.
 */

/** Returns the current access token, or `null` when the user is signed out. */
export type AuthTokenProvider = () =>
  | string
  | null
  | undefined
  | Promise<string | null | undefined>;

/** Returns extra headers applied to every request (API keys, tenant ids, ...). */
export type AuthHeaderProvider = () =>
  | Record<string, string>
  | Promise<Record<string, string>>;

/** Called when the server responds `401 Unauthorized`. */
export type OnUnauthorized = (error: AxiosError) => void | Promise<void>;

let tokenProvider: AuthTokenProvider | null = null;
let headerProvider: AuthHeaderProvider | null = null;
let onUnauthorized: OnUnauthorized | null = null;

/** Register a token provider, e.g. from your auth SDK's session store. */
export function setAuthTokenProvider(provider: AuthTokenProvider | null): void {
  tokenProvider = provider;
}

/** Register a provider for extra per-request headers. */
export function setAuthHeaderProvider(provider: AuthHeaderProvider | null): void {
  headerProvider = provider;
}

/** Register a `401` handler (silent token refresh, sign-out, redirect, ...). */
export function setOnUnauthorized(handler: OnUnauthorized | null): void {
  onUnauthorized = handler;
}

export function getAuthTokenProvider(): AuthTokenProvider | null {
  return tokenProvider;
}

export function getAuthHeaderProvider(): AuthHeaderProvider | null {
  return headerProvider;
}

export function getOnUnauthorized(): OnUnauthorized | null {
  return onUnauthorized;
}

/**
 * Resolve the current bearer token (async-safe).
 * Used internally by the request interceptor.
 */
export async function resolveAuthToken(): Promise<string | null> {
  if (!tokenProvider) return null;
  const token = await tokenProvider();
  return typeof token === "string" && token.length > 0 ? token : null;
}

/**
 * Attach the resolved token as `Authorization: Bearer <token>`.
 * Skips empty tokens so public endpoints are never polluted.
 */
export async function applyAuthHeaders(
  headers: { set: (name: string, value: string) => unknown },
  skipAuth: boolean,
): Promise<void> {
  if (skipAuth) return;

  const token = await resolveAuthToken();
  if (token) headers.set("Authorization", `Bearer ${token}`);

  if (headerProvider) {
    const extra = await headerProvider();
    for (const [name, value] of Object.entries(extra)) {
      headers.set(name, value);
    }
  }
}

/** Convenience export: call this after signing out to clear the 401 handler state. */
export function clearAuthHooks(): void {
  tokenProvider = null;
  headerProvider = null;
  onUnauthorized = null;
}

/** Re-export so consumers can type their own handlers without importing axios. */
export type { AxiosError };
