# API Integration Guide

The `api` feature package provides a production-ready networking foundation: a unified
client, normalized errors, connectivity detection, request utilities, and
data-fetching hooks. Add it to your project with (⏳ CLI not yet published to npm):

```sh
npx @coderooz/cli add api
```

## Configuration

Set the API base URL and behavior in your `.env` file. All values are read at app
startup by `src/config/api.ts`:

```env
# .env (gitignored) — real values
EXPO_PUBLIC_API_URL=https://api.example.com/api
EXPO_PUBLIC_API_TIMEOUT=30000
EXPO_PUBLIC_API_RETRY_ATTEMPTS=2
EXPO_PUBLIC_API_ENABLE_LOGGING=false
```

| Variable | Default | Purpose |
|----------|---------|---------|
| `EXPO_PUBLIC_API_URL` | `http://localhost:3000/api` | Base URL for all requests |
| `EXPO_PUBLIC_API_TIMEOUT` | `30000` | Request timeout in ms |
| `EXPO_PUBLIC_API_RETRY_ATTEMPTS` | `2` | Automatic retries for idempotent GETs on transient failures |
| `EXPO_PUBLIC_API_ENABLE_LOGGING` | `false` | Console request/response logging in dev |

## The API Client

Import from the single entry point `@/lib/api`:

```ts
import { api } from "@/lib/api";

// GET with query params
const todos = await api.get<Todo[]>("/todos", { params: { page: 1 } });

// POST / PUT / PATCH / DELETE
const created = await api.post<Todo>("/todos", { title: "Buy milk" });

// Access raw response (headers, status)
const { data, headers } = await api.getFull<Todo>("/todos/1");

// Skip the auth header for public endpoints
const config = await api.get<Config>("/config", { skipAuth: true });
```

### Base URL composition

`baseURL` comes from `EXPO_PUBLIC_API_URL`. Paths are relative to it — `/todos`
resolves to `https://api.example.com/api/todos`.

## Error Handling

Every failure is normalized into a consistent `ApiError`:

```ts
import { ApiError } from "@/lib/api";

try {
  await api.get<Todo[]>("/todos");
} catch (error) {
  const apiError = error as ApiError;
  if (apiError.isCanceled) return;
  if (apiError.code === "timeout") {
    // show "connection timed out"
  } else if (apiError.code === "network") {
    // show offline state
  } else if (apiError.status === 401) {
    // route to sign-in
  }
}
```

| Code | Meaning |
|------|---------|
| `timeout` | Request exceeded `EXPO_PUBLIC_API_TIMEOUT` |
| `network` | No connectivity / DNS / server unreachable |
| `validation` | 400 / 422 |
| `unauthorized` | 401 |
| `forbidden` | 403 |
| `not_found` | 404 |
| `rate_limited` | 429 |
| `server_error` | 5xx |
| `parse` | Invalid JSON response |
| `canceled` | Request aborted via `AbortSignal` |
| `unknown` | Anything else |

## Connectivity Detection

`useNetworkStatus` provides live connectivity state backed by `@react-native-community/netinfo`.
It uses a single shared subscription, so no provider is needed:

```tsx
import { useNetworkStatus } from "@/lib/api";

function OfflineBanner() {
  const { isOffline, isConnected } = useNetworkStatus();
  if (!isOffline) return null;
  return <Text>You're offline. Check your connection.</Text>;
}
```

Use `checkConnectivity()` for a one-shot guard before a critical request, or
`getNetworkStatus()` to read the latest value synchronously.

## Authentication

The client ships a **no-op auth extension point** — wire it to your auth provider:

```ts
import { setAuthTokenProvider, setOnUnauthorized } from "@/lib/api";

// Called on every request; return the current token (sync or async).
setAuthTokenProvider(() => getSessionToken());

// Optional: handle 401s centrally (silent refresh, sign-out, ...).
setOnUnauthorized(() => {
  // e.g. refresh token, then re-fire; or clear session and redirect.
});

// Optional: extra headers per request (API keys, tenant ids, ...).
setAuthHeaderProvider(() => ({ "X-Tenant": "acme" }));
```

There is no default auth logic. `skipAuth: true` bypasses the auth header per request.

## Request Utilities

```ts
import { buildQueryString, buildUrl, paginate, uploadFile, downloadFile } from "@/lib/api";

// Query strings & URLs
buildQueryString({ page: 1, q: "milk" });           // "?page=1&q=milk"
buildUrl("https://api.example.com/api", "/todos");  // "https://api.example.com/api/todos"

// Client-side pagination (for APIs returning plain arrays)
const page2 = paginate(allTodos, 2, 20);

// Multipart upload
const result = await uploadFile<{ url: string }>("/upload", {
  uri: "file:///.../photo.jpg",
  name: "photo.jpg",
  mimeType: "image/jpeg",
});

// Download into the app cache
const { uri } = await downloadFile("https://example.com/report.pdf");
```

## Data-Fetching Hooks

### `useApiRequest`

Declarative fetching with loading, error, and refetch states:

```ts
import { useApiRequest } from "@/lib/api";
import { todoService } from "@/services/example/todoService";

function TodoList() {
  const { data, error, isLoading, isRefreshing, refetch } = useApiRequest(
    () => todoService.list({ completed: false }),
  );

  if (isLoading) return <ActivityIndicator />;
  if (error) return <Text>{error.message}</Text>;
  return <FlatList data={data} ... onRefresh={refetch} refreshing={isRefreshing} />;
}
```

### `usePaginatedQuery`

Infinite-scroll pagination. Pass a request that returns a `Paginated<T>` slice:

```ts
import { usePaginatedQuery } from "@/lib/api";

const { items, hasNextPage, isLoadingMore, nextPage, refresh } =
  usePaginatedQuery((page, pageSize) => fetchPosts({ page, pageSize }), {
    pageSize: 20,
  });

// onEndReached={nextPage} in a FlatList; show a footer spinner when isLoadingMore.
```

If your backend returns a plain array, wrap it with `paginate()`.

## Service Pattern

Keep entities and endpoints in a service module. This keeps screens free of URL
handling and makes every call type-safe:

```ts
// src/services/todoService.ts
import { api, Paginated, QueryParams } from "@/lib/api";

export interface Todo { id: number; userId: number; title: string; completed: boolean; }

export const todoService = {
  list(filters: { completed?: boolean } = {}): Promise<Todo[]> {
    const params: QueryParams = {};
    if (filters.completed !== undefined) params.completed = String(filters.completed);
    return api.get<Todo[]>("/todos", { params });
  },
  get(id: number): Promise<Todo> {
    return api.get<Todo>(`/todos/${id}`);
  },
};
```

The feature ships working examples in `src/services/example/` (`todoService`,
`userService`) and a reference screen at `src/screens/ApiDemoScreen.tsx`. Screens in
`src/screens/` are auto-registered in the App stack, so run `npm run nav:sync` (or
`npm start`) and the route `ApiDemo` is available — no navigation edits needed
(see [Navigation](navigation.md)).

## Environment Variables

| Variable | Default | Purpose |
|----------|---------|---------|
| `EXPO_PUBLIC_API_URL` | `http://localhost:3000/api` | Base URL for all requests |
| `EXPO_PUBLIC_API_TIMEOUT` | `30000` | Request timeout in ms |
| `EXPO_PUBLIC_API_RETRY_ATTEMPTS` | `2` | Automatic retries for idempotent GETs on transient failures |
| `EXPO_PUBLIC_API_ENABLE_LOGGING` | `false` | Console request/response logging in dev |

## Related Feature Packages

- `@coderooz/feature-auth` — token management, session persistence, request auth
- `@coderooz/feature-sqlite` — offline data layer with typed queries
- `@coderooz/feature-message` — SMS / OTP / phone validation
- `@coderooz/feature-api` — this guide's subject: client, errors, connectivity, hooks
