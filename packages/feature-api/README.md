# @coderooz/feature-api

Online API / server connection foundation for Coderooz Expo projects. Provides a unified Axios client, environment-driven configuration, normalized error handling, connectivity detection, request utilities, data-fetching hooks, and a reference demo screen.

## What's Included

- **API configuration** (`src/config/api.ts`) driven by `EXPO_PUBLIC_*` env vars
- **Unified API client** (`src/lib/api/client.ts`) — GET/POST/PUT/PATCH/DELETE, query params, cancellation, raw-response access
- **Auth extension point** (`src/lib/api/auth.ts`) — plug in any token provider (Clerk, JWT, OAuth, ...) via `setAuthTokenProvider`; ships no auth logic
- **Normalized errors** (`src/lib/api/errors.ts`) — consistent `ApiError` shape for timeouts, network failures, HTTP statuses, cancellation, and parse errors
- **Connectivity detection** (`src/hooks/useNetworkStatus.ts`) — NetInfo-backed, shared subscription, no provider needed
- **Request utilities** — query builder, URL builder, client-side pagination, `multipart/form-data` upload, file download
- **Data-fetching hooks** — `useApiRequest` (with refetch) and `usePaginatedQuery` (infinite scroll)
- **Example services + demo screen** — JSONPlaceholder-backed `todoService`/`userService` and `ApiDemoScreen`

## Install

```sh
npx @coderooz/cli add api
```

Set your server URL in `.env`:

```env
EXPO_PUBLIC_API_URL=https://api.example.com/api
```

## Usage

```ts
import { api } from '@/lib/api';
import { useApiRequest, useNetworkStatus } from '@/lib/api';

// Fetch
const todos = await api.get<Todo[]>('/todos', { params: { page: 1 } });

// Auth (plug in your auth SDK)
import { setAuthTokenProvider } from '@/lib/api';
setAuthTokenProvider(() => getSessionToken());

// Hooks
const { data, error, isLoading, refetch } = useApiRequest(() => fetchTodos());
const { isOffline } = useNetworkStatus();
```

See `docs/api-integration.md` for the full guide.
