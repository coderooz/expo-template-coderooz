import { Paginated, QueryParams } from "./types";

/** Serialize query params into a URL query string. Skips `null`/`undefined`. */
export function buildQueryString(params?: QueryParams): string {
  if (!params) return "";
  const parts: string[] = [];
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null) continue;
    parts.push(`${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`);
  }
  return parts.length > 0 ? `?${parts.join("&")}` : "";
}

/** Build an absolute URL from a base and path, appending any query params. */
export function buildUrl(
  baseUrl: string,
  path: string,
  params?: QueryParams,
): string {
  const trimmedBase = baseUrl.replace(/\/+$/, "");
  const trimmedPath = path.startsWith("/") ? path : `/${path}`;
  return `${trimmedBase}${trimmedPath}${buildQueryString(params)}`;
}

/**
 * Convert a flat array into a client-side {@link Paginated} slice.
 * Useful for APIs that return plain arrays (e.g. JSONPlaceholder) and for
 * demonstrating the pagination hook without a paginated backend.
 */
export function paginate<TItem>(
  items: TItem[],
  page: number,
  pageSize: number,
): Paginated<TItem> {
  const total = items.length;
  const start = (page - 1) * pageSize;
  const data = items.slice(start, start + pageSize);
  return {
    data,
    page,
    pageSize,
    total,
    hasNext: start + pageSize < total,
    nextPage: start + pageSize < total ? page + 1 : null,
  };
}

/** Common pagination query params for server-side pagination. */
export function createPageParams(
  page: number,
  pageSize: number,
): QueryParams {
  return { page, pageSize };
}
