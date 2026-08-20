import axios from "axios";
import { ApiError, ApiErrorCode } from "./types";

const STATUS_TO_CODE: Record<number, ApiErrorCode> = {
  400: "validation",
  401: "unauthorized",
  403: "forbidden",
  404: "not_found",
  422: "validation",
  429: "rate_limited",
};

const STATUS_MESSAGES: Record<number, string> = {
  400: "The request was invalid. Check the submitted data.",
  401: "Your session has expired. Please sign in again.",
  403: "You do not have permission to perform this action.",
  404: "The requested resource could not be found.",
  422: "The submitted data could not be processed.",
  429: "Too many requests. Please try again shortly.",
};

/**
 * Convert any thrown value into a consistent {@link ApiError}.
 *
 * Handles axios errors (timeout, network failure, HTTP status), request
 * cancellation, malformed JSON, and unknown errors — so callers always
 * catch the same shape.
 */
export function normalizeError<TData = unknown>(
  error: unknown,
  fallbackMessage = "Something went wrong. Please try again.",
): ApiError<TData> {
  if (axios.isCancel(error)) {
    return {
      message: "Request was cancelled.",
      code: "canceled",
      isCanceled: true,
    };
  }

  if (axios.isAxiosError<TData>(error)) {
    const { response } = error;

    if (response) {
      const status = response.status;
      const code = STATUS_TO_CODE[status] ?? (status >= 500 ? "server_error" : "unknown");
      const body = response.data;

      return {
        message: extractMessage(body, STATUS_MESSAGES[status]),
        status,
        code,
        data: body,
      };
    }

    if (
      error.code === "ECONNABORTED" ||
      (typeof error.message === "string" && /timeout/i.test(error.message))
    ) {
      return {
        message: "The request timed out. Please check your connection and try again.",
        code: "timeout",
      };
    }

    return {
      message: "Unable to reach the server. Check your internet connection.",
      code: "network",
    };
  }

  if (error instanceof SyntaxError) {
    return {
      message: "The server returned an unexpected response.",
      code: "parse",
    };
  }

  if (error instanceof Error) {
    return {
      message: error.message || fallbackMessage,
      code: "unknown",
    };
  }

  return {
    message: fallbackMessage,
    code: "unknown",
  };
}

/** Shortcut for converting a raw fetch/axios catch into a throwable ApiError. */
export function toApiError(error: unknown): ApiError {
  return normalizeError(error);
}

function extractMessage(body: unknown, fallback: string | undefined): string {
  if (typeof body === "string") {
    return body || (fallback ?? "Request failed.");
  }
  if (body && typeof body === "object") {
    const record = body as Record<string, unknown>;
    const candidate =
      record.message ?? record.error ?? record.detail ?? record.error_description;
    if (typeof candidate === "string" && candidate.length > 0) return candidate;
  }
  return fallback ?? "Request failed.";
}
