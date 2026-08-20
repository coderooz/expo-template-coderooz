import { useCallback, useEffect, useRef, useState } from "react";
import { ApiError, Paginated } from "@/lib/api";

const DEFAULT_PAGE_SIZE = 20;

export interface UsePaginatedQueryOptions<TItem> {
  pageSize?: number;
  enabled?: boolean;
  /** Map a raw server response into a {@link Paginated} slice. */
  select?: (response: unknown) => Paginated<TItem>;
}

export interface UsePaginatedQueryResult<TItem> {
  items: TItem[];
  page: number;
  hasNextPage: boolean;
  isLoading: boolean;
  isRefreshing: boolean;
  isLoadingMore: boolean;
  error: ApiError | null;
  nextPage: () => Promise<void>;
  refresh: () => Promise<void>;
  setItems: (items: TItem[]) => void;
}

/**
 * Paginated list fetching with infinite-scroll semantics.
 *
 * ```ts
 * const { items, hasNextPage, isLoadingMore, nextPage } = usePaginatedQuery(
 *   (page, pageSize) => fetchTodos({ page, pageSize }),
 * );
 * ```
 */
export function usePaginatedQuery<TItem>(
  request: (page: number, pageSize: number) => Promise<Paginated<TItem>>,
  options: UsePaginatedQueryOptions<TItem> = {},
): UsePaginatedQueryResult<TItem> {
  const { pageSize = DEFAULT_PAGE_SIZE, enabled = true } = options;
  const [items, setItems] = useState<TItem[]>([]);
  const [page, setPage] = useState(1);
  const [hasNextPage, setHasNextPage] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [error, setError] = useState<ApiError | null>(null);

  const requestRef = useRef(request);
  const cancelledRef = useRef(false);

  useEffect(() => {
    requestRef.current = request;
  }, [request]);

  const loadPage = useCallback(
    async (
      targetPage: number,
      mode: "initial" | "refresh" | "more",
    ): Promise<void> => {
      if (mode === "initial") setIsLoading(true);
      if (mode === "refresh") setIsRefreshing(true);
      if (mode === "more") setIsLoadingMore(true);
      setError(null);
      try {
        const result = await requestRef.current(targetPage, pageSize);
        if (!cancelledRef.current) {
          setItems((prev) =>
            mode === "more" ? [...prev, ...result.data] : result.data,
          );
          setPage(targetPage);
          setHasNextPage(result.hasNext);
        }
      } catch (caught) {
        if (!cancelledRef.current) {
          setError(caught as ApiError);
        }
      } finally {
        if (!cancelledRef.current) {
          if (mode === "initial") setIsLoading(false);
          if (mode === "refresh") setIsRefreshing(false);
          if (mode === "more") setIsLoadingMore(false);
        }
      }
    },
    [pageSize],
  );

  useEffect(() => {
    cancelledRef.current = false;
    if (enabled) {
      void loadPage(1, "initial");
    }
    return () => {
      cancelledRef.current = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled]);

  const nextPage = useCallback(() => {
    if (hasNextPage && !isLoadingMore) {
      return loadPage(page + 1, "more");
    }
    return Promise.resolve();
  }, [hasNextPage, isLoadingMore, page, loadPage]);

  const refresh = useCallback(() => loadPage(1, "refresh"), [loadPage]);

  return {
    items,
    page,
    hasNextPage,
    isLoading,
    isRefreshing,
    isLoadingMore,
    error,
    nextPage,
    refresh,
    setItems,
  };
}
