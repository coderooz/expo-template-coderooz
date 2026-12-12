# Features

## Base Template Features

| Category | Details |
|----------|---------|
| Framework | Expo (Managed Workflow) |
| Language | TypeScript (strict) |
| Styling | NativeWind v4 (Tailwind CSS) |
| Navigation | Stack + Drawer + Bottom Tabs |
| State | React Context providers (Alert, App, Theme, Toast, User) |
| Storage | Async Storage helpers |
| Auth | Auth context structure |
| Notifications | Expo Notifications utilities |
| Updates | Expo OTA Updates |
| Dev Experience | ESLint + Prettier + Metro configured |

## Feature Packages

Feature packages are composable modules that can be added to any Coderooz project. Each is a `coderooz.json` manifest + `template/` directory. Dependencies declared in `requires` are pulled in automatically.

> ⏳ **Availability:** The feature packages and the CLI that weaves them
> (`npx @coderooz/cli add ...`) are **not yet published to npm**. Today they are
> available inside this repository's monorepo (`packages/feature-*`).

### Auth (`@coderooz/feature-auth`)

- Provider-agnostic authentication service
- Token management and session persistence
- Pluggable auth providers

### API (`@coderooz/feature-api`)

- Unified Axios client with GET/POST/PUT/PATCH/DELETE, query params, and cancellation
- Environment-driven configuration (`EXPO_PUBLIC_API_URL`, timeout, retries, logging)
- Normalized error handling (`ApiError`) for timeouts, network failures, HTTP statuses, and cancellation
- Auth extension point — plug in any token provider via `setAuthTokenProvider`
- Connectivity detection (`useNetworkStatus`) backed by NetInfo
- Request utilities: query builder, client-side pagination, multipart upload, file download
- Data-fetching hooks: `useApiRequest`, `usePaginatedQuery`
- JSONPlaceholder-backed example services and a demo screen

### Biometrics (`@coderooz/feature-biometrics`)

- Biometric authentication (fingerprint, Face ID)
- Secure credential storage
- Permission handling

### Camera (`@coderooz/feature-camera`)

- Camera capture via `expo-camera`
- Image picker from gallery via `expo-image-picker`
- Image manipulation via `expo-image-manipulator`
- Unified permission handling
- React hook (`useCamera`) with flash and camera type toggling
- `expo-image-picker` plugin auto-registered

### Clerk (`@coderooz/feature-clerk`)

- Clerk authentication integration
- Sign-in, sign-up, and OAuth flows
- User profile and session management

### Components (`@coderooz/feature-components`)

- Reusable UI components: buttons, inputs, dialogs, sheets, snackbars
- Component states and screen layouts
- **Requires:** `design-system`

### Design System (`@coderooz/feature-design-system`)

- Design tokens (spacing, typography, radius, shadows)
- Color schemes with semantic scales
- Theme engine (light / dark / high-contrast)
- Primitive components

### Dynamic Pages (`@coderooz/feature-dynamic-pages`)

- Config-driven runtime page resolution
- Template / component / action registries
- SQLite-backed config caching with network fallback
- Hot-reload of page configs
- **Requires:** `design-system`, `components`, `sqlite`

### Icons (`@coderooz/feature-icons`)

- Typed icon system
- Vector icons with SVG registry
- Icon button components

### Messages (`@coderooz/feature-message`)

- SMS sending
- OTP auto-read from clipboard
- Phone number validation and messaging utilities

### Notifications (`@coderooz/feature-notifs`)

- Push notification registration with Expo push token
- Local notification scheduling and sending
- Notification response listener
- Android channel management (default, alerts, updates)
- Permission handling

### Pages (`@coderooz/feature-pages`)

- App identity env vars: `EXPO_PUBLIC_APP_NAME`, `EXPO_PUBLIC_APP_VERSION`

> The standard info screens — **About**, **Licenses** and **Policies** — ship
> with the base template (`src/screens/pages/`), so every scaffolded app
> includes them. They are auto-registered in the App stack and linked from the
> built-in **Settings** screen (see [Navigation](navigation.md)).

### SQLite (`@coderooz/feature-sqlite`)

- Database initialization with configurable name
- Version-tracked migration system
- Typed query execution (`executeQuery`, `executeRun`)
- Seed data support for empty tables
- `expo-sqlite` plugin auto-registered

### PDF (`@coderooz/feature-pdf`)

- PDF document generation from HTML / templates via `expo-print`
- View-shot screen / component capture to PDF
- Native file sharing flow with `expo-sharing`
- Configurable environment flag (`EXPO_PUBLIC_PDF_ENABLED`)

## Feature Hook System

Each feature package includes a `coderooz.json` manifest that defines:

```json
{
  "name": "feature-name",
  "version": "1.0.4",
  "requires": ["design-system"],
  "provides": ["ui", "states"],
  "hooks": {
    "providers": [{ "import": "Provider", "path": "./Provider" }],
    "env": { "KEY": "value" },
    "config": [{ "file": "app.json", "path": "...", "value": "...", "type": "plugin" }],
    "app-json": ["expo-plugin"],
    "navigation": [{ "type": "add-screens", "group": "...", "screens": [] }],
    "services": [{ "import": "...", "path": "...", "initCall": "..." }],
    "post-install": [{ "command": "...", "cwd": "..." }]
  },
  "dependencies": {
    "expo-package": "~1.0.0"
  }
}
```

> **Screens auto-register.** Any `src/screens/**/<Name>Screen.tsx` a feature copies is
> picked up by `npm run nav:sync` automatically, so features rarely need the
> `navigation` hook. It is reserved for advanced cases and is not applied by the weaver
> today. See [Navigation](navigation.md).
