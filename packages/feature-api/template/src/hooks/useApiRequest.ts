import { useCallback, useEffect, useRef, useState } from "react";
import { ApiError } from "@/lib/api";

/**
 * Result of a data-fetching hook. `data` is `null` until the first success;
 * `error` holds the normalized {@link ApiError} when a request fails.
 */
export interface UseApiRequestResult<TData> {
  data: TData | null;
  error: ApiError | null;
  isLoading: boolean;
  isRefreshing: boolean;
  refetch: () => Promise<void>;
  setData: (data: TData | null) => void;
}

/**
 * Declarative data fetching.
 *
 * ```ts
 * const { data, error, isLoading, refetch } = useApiRequest(
 *   () => fetchTodos(),
 *   [page],
 * );
 * ```
 *
 * Runs the request when mounted and whenever `deps` change. `refetch()`
 * re-runs without toggling `isLoading` (use `isRefreshing` instead).
 */
export function useApiRequest<TData>(
  request: () => Promise<TData>,
  deps: ReadonlyArray<unknown> = [],
): UseApiRequestResult<TData> {
  const [data, setData] = useState<TData | null>(null);
  const [error, setError] = useState<ApiError | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const requestRef = useRef(request);
  const cancelledRef = useRef(false);

  useEffect(() => {
    requestRef.current = request;
  }, [request]);

  const run = useCallback(async (mode: "initial" | "refresh") => {
    if (mode === "initial") {
      setIsLoading(true);
    } else {
      setIsRefreshing(true);
    }
    setError(null);
    try {
      const result = await requestRef.current();
      if (!cancelledRef.current) {
        setData(result);
      }
    } catch (caught) {
      if (!cancelledRef.current) {
        setError(caught as ApiError);
      }
    } finally {
      if (!cancelledRef.current) {
        if (mode === "initial") {
          setIsLoading(false);
        } else {
          setIsRefreshing(false);
        }
      }
    }
  }, []);

  useEffect(() => {
    cancelledRef.current = false;
    void run("initial");
    return () => {
      cancelledRef.current = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps]);

  const refetch = useCallback(() => run("refresh"), [run]);

  return { data, error, isLoading, isRefreshing, refetch, setData };
}
