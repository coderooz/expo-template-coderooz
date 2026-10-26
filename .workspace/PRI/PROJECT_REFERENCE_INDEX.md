# Project Reference Index (PRI) — expo-template-coderooz

**Reference system:** PRI (structural map)
**Companion:** `.workspace/LFI/` (behavioral map)

---

## 1. Reference Metadata

| Field | Value |
|-------|-------|
| Project | `expo-template-coderooz` |
| Repository root | `C:\Code_Works\HTML_CSS_JS\workProjects\application\expo-template-coderooz` |
| PRI version | `1.0.0` |
| Created | 2026-10-24 |
| Last verified | 2026-10-24 |
| Verified against | `main` @ `18d0a985` + uncommitted working tree (v1.8.0 modernization) |
| Verification method | Filesystem listing, `package.json` / `coderooz.json` reads, source reads, `git ls-files` |
| Maintainer | Coderooz (Ranit Saha) |
| Scope | Repository structure only. Runtime data, secrets, and generated bundles are out of scope. |

**Status legend used below**

| Tag | Meaning |
|-----|---------|
| `SOURCE` | Hand-maintained source of truth |
| `GENERATED` | Produced by a script/CI — never edit by hand |
| `PLACEHOLDER` | Empty or stub file kept for structure |
| `LEGACY` | Historical location/artifact, retained but not used for new work |
| `UNVERIFIED` | Present but not exercised in this verification pass |

---

## 2. Project Identity

**What this repository is:** a production-ready **Expo starter template** plus a
**composable feature-package ecosystem** and a **CLI** that weaves those features into
scaffolded apps.

Three distribution layers:

| Layer | Artifact | Registry | Status |
|-------|----------|----------|--------|
| Base template | `expo-template-coderooz` | npmjs.org | Published `1.0.3` (SDK 54). Repo is `1.2.0` (SDK 57), **not yet republished** |
| Feature packages | `@coderooz/feature-*` (13) | GitHub Packages (`npm.pkg.github.com`) | Not yet published |
| Tooling | `@coderooz/core`, `@coderooz/create-app`, `@coderooz/cli` | GitHub Packages | Not yet published |

Three consumption modes:

| Mode | Command | Result |
|------|---------|--------|
| Template only | `npx create-expo-app my-app --template expo-template-coderooz` | Standalone app, no feature packages |
| CLI + features | `npx @coderooz/cli create my-app --with sqlite,camera,notifs,api` | Standalone app with woven features (CLI not yet published) |
| Add to existing app | `npx @coderooz/cli add camera,notifs` | Weaves features into an existing project (not yet published) |

A scaffolded project is a **standalone Expo app** — not a monorepo. Feature packages
contribute files, dependencies, hooks, and env vars; they do not remain as dependencies.

---

## 3. Technology Stack

### Runtime (root template)

| Technology | Version | Notes |
|------------|---------|-------|
| Expo SDK | `~57.0.27` | Managed workflow |
| React | `19.2.3` | |
| React Native | `0.86.3` | New Architecture enabled |
| TypeScript | `~6.0.3` | `strict: true` |
| NativeWind | `^4.2.7` | Tailwind CSS for React Native |
| Tailwind CSS | `^3.4.18` | |
| React Navigation | `@react-navigation/native ^7.1.21`, `stack ^7.6.7`, `native-stack ^7.7.0`, `bottom-tabs ^7.8.6`, `drawer ^7.7.4` | |
| Reanimated | `4.5.1` | + `react-native-worklets 0.10.1` |
| AsyncStorage | `2.2.0` | |
| Expo modules | `expo-sqlite ~57.0.4`, `expo-notifications ~57.0.22`, `expo-updates ~57.0.25`, `expo-splash-screen ~57.0.9`, `expo-auth-session ~57.0.14`, `expo-crypto ~57.0.3`, `expo-dev-client ~57.0.19` | |

### Tooling (monorepo)

| Technology | Version | Notes |
|------------|---------|-------|
| Node | 24 (`.nvmrc`) | CI runs Node 20 |
| npm workspaces | `packages/*` | 16 packages |
| Commander | `@coderooz/cli` dependency | CLI framework |
| Zod | `@coderooz/core` dependency | Manifest validation |
| Vitest | `^4.1.10` | 115 tests across 3 packages |
| ESLint | `^9.0.0` + `eslint-config-expo ~57.0.2` | |
| Prettier | `.prettierrc` + `prettier-plugin-tailwindcss` | |

---

## 4. Root Structure

```
expo-template-coderooz/
├── .github/            CI/CD, issue templates, community files
├── .opencode/          OpenCode agents + historical session notes (11 tracked files)
├── .vscode/            local editor settings (gitignored)
├── .workspace/         development artifacts + committed PRI/LFI
│   ├── PRI/            PROJECT_REFERENCE_INDEX.md (this file, committed)
│   ├── LFI/            LOGIC_FLOW_INDEX.md, DIAGRAMS.md, COMPONENT_INTERACTIONS.md, ERROR_PATHS.md (committed)
│   ├── reports/        generated reports (gitignored)
│   └── TODO.md         scratch backlog (gitignored)
├── android/            local prebuild output (gitignored — managed template)
├── assets/             app icons and splash images
├── docs/               Jekyll documentation site (GitHub Pages)
├── examples/           generated example apps (gitignored)
├── packages/           16 workspace packages (core, create-app, cli, 13 features)
├── Reports/            LEGACY report location (7 files, tracked)
├── scripts/            build, bundling, navigation, validation tooling
├── src/                base template application source
├── App.tsx             app entry component
├── index.ts            Expo entry point
└── …                   root configuration + governance docs
```

### Root files

| File | Purpose |
|------|---------|
| `package.json` | Monorepo manifest, workspaces, scripts, SDK 57 dependencies |
| `package-lock.json` | npm lockfile (only lockfile) |
| `app.json` | Expo config: name, slug, version `1.2.0`, plugins (`expo-sqlite`), new arch |
| `tsconfig.json` | Strict TS, `@/*` path aliases, excludes generated dirs |
| `babel.config.js` | `babel-preset-expo` + NativeWind |
| `metro.config.js` | NativeWind + Metro config |
| `tailwind.config.js`, `postcss.config.js`, `global.css` | NativeWind/Tailwind pipeline |
| `eslint.config.js` | Flat ESLint config (`eslint-config-expo`) |
| `nativewind-env.d.ts` | `*.css` module declaration for NativeWind |
| `template.json` | `create-expo-app` template metadata (`displayName`, `projectType: expo`) |
| `eas.json` | EAS build profiles (development / preview / production) |
| `.env.example` | Documented environment variables (placeholders only) |
| `.npmrc` | `@coderooz:registry=https://npm.pkg.github.com` |
| `.npmignore` | npm publish exclusions |
| `.nvmrc` | Node `24` |
| `.editorconfig`, `.prettierrc` | Formatting conventions |
| `opencode.jsonc` | OpenCode config — loads `AGENTS.md`, `GOVERNANCE.md`, `LLM.txt` as instructions |
| `AGENTS.md` | AI agent guide (identity, structure, features, conventions) |
| `GOVERNANCE.md` | Enforceable governance rulebook |
| `LLM.txt` | Single-context entry point for building with the template |
| `README.md`, `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `SECURITY.md`, `LICENSE` | Community/legal |
| `CHANGELOG.md` | Release history |
| `RELEASING.md` | npm publish order + verification checklist |
| `REPORT_INDEX.md` | Index of generated reports |
| `docs-repo.project-mcp.json`, `expo-template-coderooz.project-mcp.json` | MCP project descriptors |
| `App.tsx`, `index.ts` | App bootstrap |

---

## 5. Directory Reference

| Directory | Contains | Status |
|-----------|----------|--------|
| `src/` | Base template app (components, context, hooks, lib, navigation, screens) | `SOURCE` |
| `src/navigation/` | Stack containers + generated screen registry | `SOURCE` + `GENERATED` |
| `src/screens/` | Screens; auto-discovered by route generator | `SOURCE` |
| `src/screens/pages/` | Standard info screens: About, Licenses, Policies | `SOURCE` |
| `src/components/` | Header, Loading, auth forms, Button | `SOURCE` |
| `src/context/` | App/Theme/User/Alert/Toast providers | `SOURCE` (2 placeholders) |
| `src/hooks/` | `UserHook`, `useStorage` | `SOURCE` |
| `src/lib/` | `storage`, `utils`, `connectDb`, `fetchData` | `SOURCE` (2 placeholders) |
| `src/services/` | Empty in base template; features add service modules | `PLACEHOLDER` (`.gitkeep`) |
| `packages/core/` | Manifest schema, merge, file copy, deps, hooks, reconcile | `SOURCE` |
| `packages/create-app/` | Scaffold, weave, install, update, template resolution | `SOURCE` |
| `packages/create-app/public/` | Bundled template + feature packages | `GENERATED` |
| `packages/cli/` | Commander CLI (`create`, `add`, `list`, `update`) | `SOURCE` |
| `packages/feature-*/` | 13 feature packages (`coderooz.json` + `template/` + `tests/`) | `SOURCE` |
| `scripts/` | `generate-navigation.js`, `bundle-assets.js`, `validate-features.js`, `build-example.js`, `template-scripts.cjs` | `SOURCE` |
| `docs/` | Jekyll site (12 content pages + `_config.yml`, `_sidebar.md`) | `SOURCE` |
| `examples/showcase/` | Generated runnable demo app | `GENERATED` |
| `assets/` | `icon.png`, `adaptive-icon.png`, `splash-icon.png`, `favicon.png`, `logo.svg` | `SOURCE` |
| `.github/workflows/` | 9 workflows (CI, release, publish, security, docs/examples sync, automation) | `SOURCE` |
| `.github/ISSUE_TEMPLATE/`, `.github/assets/` | Issue templates, documentation images | `SOURCE` |
| `.opencode/agents/` | 10 agent definitions | `SOURCE` |
| `.opencode/memory/`, `.opencode/OPENCODE_STATE.md` | Historical session notes | `LEGACY` |
| `Reports/Governance/` | 7 legacy reports | `LEGACY` |
| `.workspace/reports/` | New report location (gitignored) | `GENERATED` |
| `android/` | Local prebuild output | `GENERATED`, gitignored |

---

## 6. File Reference

### Application entry & navigation

| File | Role |
|------|------|
| `index.ts` | Expo entry — registers root component |
| `App.tsx` | Requests notification permission, renders `<AppProvider><OnBoardingContainer /></AppProvider>` |
| `src/context/AppProvider.tsx` | Composes `ThemeProvider` → `UserProvider` → `NavigationContainer` + `StatusBar` inside `Suspense` |
| `src/navigation/OnBoardingNavigation.tsx` | First-launch gate → Splash / Auth stack |
| `src/navigation/AuthNavigation.tsx` | `isAuthenticated` switch → `AuthScreen` or `AppContainer` |
| `src/navigation/AppNavigation.tsx` | Main stack; maps `appScreens` from generated registry; shared `HeaderComponent` |
| `src/navigation/screens.generated.tsx` | `GENERATED` — imports every `*Screen.tsx`, exports `appScreens` |
| `src/navigation/SplashNavigation.tsx` | `PLACEHOLDER` — empty file (unused) |
| `src/components/Header.tsx` | Stack header with Settings action |
| `src/components/Loading.tsx` | Suspense fallback |

### State & storage

| File | Role |
|------|------|
| `src/context/UserProvider.tsx` | User data, `isFirstLaunch`, `isAuthenticated`, launch/auth updates |
| `src/context/ThemeProvider.tsx` | Theme state (`light`/`dark`/`system`); `toggleTheme` is a no-op |
| `src/context/AlertProvider.tsx` | `PLACEHOLDER` (empty) |
| `src/context/ToastProvider.tsx` | `PLACEHOLDER` (empty) |
| `src/hooks/UserHook.ts` | `useUserContext` accessor with provider guard |
| `src/hooks/useStorage.ts` | AsyncStorage hook wrapper |
| `src/lib/storage.ts` | Typed `Storage` class over AsyncStorage (JSON serialize/parse) |
| `src/lib/utils.ts` | Shared helpers |
| `src/lib/connectDb.ts`, `src/lib/fetchData.ts` | `PLACEHOLDER` (empty) |

### Screens

| File | Route | Purpose |
|------|-------|---------|
| `src/screens/HomeScreen.tsx` | `Home` | Landing screen |
| `src/screens/SettingsScreen.tsx` | `Settings` | App info, links to info screens, clear-data with confirmation |
| `src/screens/pages/AboutScreen.tsx` | `About` | App identity, version, links |
| `src/screens/pages/LicensesScreen.tsx` | `Licenses` | Open-source licenses |
| `src/screens/pages/PoliciesScreen.tsx` | `Policies` | Privacy/terms |
| `src/screens/SplashScreen.tsx` | — (nav-ignored) | Launch screen in Onboarding stack |
| `src/screens/AuthScreen.tsx` | — (nav-ignored) | Auth entry in Auth stack |

### Packages — tooling

| File | Role |
|------|------|
| `packages/core/src/types.ts` | `FeatureManifest`, hook types, `WeaveResult` |
| `packages/core/src/manifest.ts` | Zod schemas; `loadManifest`, `validateManifest`, `checkConflicts` |
| `packages/core/src/merge.ts` | `deepMerge` (proto-poison guard), `applyConfigUpdates`, `mergeDependencies` |
| `packages/core/src/files.ts` | `copyTemplateFiles` recursive copier |
| `packages/core/src/deps.ts` | `installFeatureDependencies` — merges into `package.json` |
| `packages/core/src/hooks.ts` | `weaveFeature` — deps → env → config → files → app-json → assets → post-install |
| `packages/core/src/reconcile.ts` | `reconcileTemplate`, `readTemplateFilesList`, `VALID_MODES` |
| `packages/create-app/src/scaffold.ts` | `scaffoldBase` — bundled template copy or `create-expo-app` |
| `packages/create-app/src/weave.ts` | `weaveFeatures` — resolve features + `requires`, conflict check, per-feature weave |
| `packages/create-app/src/install.ts` | `runPostInstall` (npm install, `expo install --fix`, nav sync), `printNextSteps` |
| `packages/create-app/src/update.ts` | `updateTemplate` — reconcile with skip paths |
| `packages/create-app/src/templateResolver.ts` | Locates template dir (bundled / monorepo walk / require.resolve) |
| `packages/create-app/src/features.ts` | `resolveFeaturesDir` — bundled `public/features` or monorepo `packages/` |
| `packages/cli/src/index.ts` | Commander program (`coderooz`, v1.0.4) |
| `packages/cli/src/commands/create.ts` | `create` — validates name, scaffolds, weaves, installs |
| `packages/cli/src/commands/add.ts` | `add` — validates feature names, weaves into cwd |
| `packages/cli/src/commands/update.ts` | `update` — mode validation + reconcile |
| `packages/cli/src/commands/list.ts` | `list` — prints available features |

### Scripts

| File | Role |
|------|------|
| `scripts/generate-navigation.js` | Scans `src/screens/**/*Screen.tsx` → writes `screens.generated.tsx` |
| `scripts/bundle-assets.js` | Copies root template + features into `packages/create-app/public/` |
| `scripts/validate-features.js` | Validates 13 feature packages (files, manifest fields, deps) |
| `scripts/build-example.js` | Regenerates `examples/showcase/` from overlay |
| `scripts/template-scripts.cjs` | Guards `test`/`build`/`build:all` for standalone apps vs monorepo |

---

## 7. Application Routes

There is **no URL router** (native app). "Routes" are React Navigation screen names.

### Stack hierarchy

```
AppProvider
└── OnBoardingContainer (OnBoardingNavigation)
    ├── SplashScreen            (first launch)
    └── AuthNaviationContainer (AuthNavigation)
        ├── AuthScreen          (unauthenticated)
        └── AppContainer        (AppNavigation)
            └── auto-registered appScreens
```

### Auto-registered App stack routes (current)

| Route name | Source file | Title |
|------------|-------------|-------|
| `About` | `src/screens/pages/AboutScreen.tsx` | About |
| `Home` | `src/screens/HomeScreen.tsx` | Home |
| `Licenses` | `src/screens/pages/LicensesScreen.tsx` | Licenses |
| `Policies` | `src/screens/pages/PoliciesScreen.tsx` | Policies |
| `Settings` | `src/screens/SettingsScreen.tsx` | Settings |

### Registration rules

- **Discovery:** any `src/screens/**/<Name>Screen.tsx` (nested dirs included).
- **Route name:** file name minus `Screen` (`ThemeDemoScreen.tsx` → `ThemeDemo`).
- **Title:** camelCase split into words (`ThemeDemo` → `Theme Demo`).
- **Ignored by default:** `SplashScreen`, `AuthScreen`.
- **Opt-out:** `// @nav-ignore` comment in the file, or `navigation.config.json`
  (`{ "ignore": [...], "titles": { "Home": "Dashboard" } }`).
- **Regeneration:** `npm run nav:sync`; also runs before `start`/`android`/`ios`/`web`
  and after CLI weaving.
- **Never** register screens manually in `AppNavigation.tsx`.

---

## 8. API Routes

**Not applicable.** This repository contains no server, API routes, controllers, or
database schemas of its own.

- `feature-api` provides a **client** (`src/lib/api/client.ts`) configured by
  `EXPO_PUBLIC_API_URL` (default `http://localhost:3000/api`).
- `feature-sqlite` provides a **local** SQLite database (`src/services/db/`).
- `feature-dynamic-pages` loads page configs through a pluggable loader
  (`src/services/page-engine/loader.ts`) — remote source is consumer-defined.

---

## 9. Modules

### Workspace packages (16)

| Package | Version | Role |
|---------|---------|------|
| `@coderooz/core` | `1.0.4` | Manifest schema (Zod), config merge, file copy, dependency merge, hook engine, reconcile engine |
| `@coderooz/create-app` | `1.0.4` | Scaffold orchestration, multi-feature weaving, install, update; bundles template + features |
| `@coderooz/cli` | `1.0.4` | Commander CLI: `create`, `add`, `list`, `update` |
| `@coderooz/feature-api` | `1.0.0` | Typed axios client, auth token hook, error handling, connectivity, request utils, pagination |
| `@coderooz/feature-auth` | `1.0.4` | Token/session services over secure storage |
| `@coderooz/feature-biometrics` | `1.0.4` | Local authentication (fingerprint / Face ID) |
| `@coderooz/feature-camera` | `1.0.4` | Camera capture, picker, permissions |
| `@coderooz/feature-clerk` | `1.0.4` | Clerk sign-in/up, OAuth buttons, user menu, provider |
| `@coderooz/feature-components` | `1.0.4` | UI kit: interactions, layout, states, form controls (29 files) |
| `@coderooz/feature-design-system` | `1.0.4` | Theme tokens, color schemes, primitives (`View`, `Text`, `Pressable`) |
| `@coderooz/feature-dynamic-pages` | `1.0.4` | Page engine: schemas, resolver, registry, cache, version tracking, renderer |
| `@coderooz/feature-icons` | `1.0.4` | Typed icon registry over `@expo/vector-icons` |
| `@coderooz/feature-message` | `1.0.4` | SMS sending + OTP clipboard helpers |
| `@coderooz/feature-notifs` | `1.0.4` | Push/local notifications + Android channels |
| `@coderooz/feature-pages` | `1.0.4` | App identity env vars only (screens ship in base template) |
| `@coderooz/feature-sqlite` | `1.0.4` | SQLite service, migrations, seed data, typed queries |

### Feature manifests — dependency graph

| Feature | `requires` | `provides` | Hooks | Template files |
|---------|-----------|------------|-------|----------------|
| `api` | — | api-client, networking, connectivity, error-handling, request-utils | env, config | 14 |
| `auth` | — | — | env | 2 |
| `biometrics` | — | — | env | 2 |
| `camera` | — | — | env, config, app-json | 2 |
| `clerk` | — | — | env | 9 |
| `components` | `design-system` | ui, interactions, states, layouts | — | 29 |
| `design-system` | — | theme, primitives | — | 10 |
| `dynamic-pages` | `design-system`, `components`, `sqlite` | page-engine, dynamic-screens, built-in-templates | — | 17 |
| `icons` | — | — | env | 3 |
| `message` | — | — | env | 2 |
| `notifs` | — | — | env | 2 |
| `pages` | — | — | env | 0 (`.gitkeep`) |
| `sqlite` | — | — | env, config, app-json | 4 |

`requires` are pulled in transitively (selecting `dynamic-pages` installs
`design-system`, `components`, `sqlite`).

### Feature template contents (woven into `src/`)

Paths below are **app-relative** (`src/...` after weaving). In this repository each file
lives under `packages/feature-<name>/template/src/...`.

| Feature | Files added to the app |
|---------|------------------------|
| `api` | `src/config/api.ts`, `src/hooks/{useApiRequest,useNetworkStatus,usePaginatedQuery}.ts`, `src/lib/api/{auth,client,errors,files,index,types,utils}.ts`, `src/screens/ApiDemoScreen.tsx`, `src/services/example/{todoService,userService}.ts` |
| `auth` | `src/services/auth/{index,types}.ts` |
| `biometrics` | `src/services/biometrics/{index,types}.ts` |
| `camera` | `src/services/camera/{index,permissions}.ts` |
| `clerk` | `src/components/auth/{ClerkSignInForm,ClerkSignUpForm,OAuthButtons,UserMenu}.tsx`, `src/context/{AuthProvider,ClerkProvider}.tsx`, `src/hooks/useAuth.ts`, `src/services/clerk/{index,types}.ts` |
| `components` | `src/components/{interactions,layout,states,ui}/…` (29 files) |
| `design-system` | `src/context/ThemeProvider.tsx`, `src/hooks/useTheme.ts`, `src/primitives/{index,Pressable,Text,View}.tsx`, `src/theme/{color-schemes,colors,index,tokens}.ts` |
| `dynamic-pages` | `src/components/dynamic/{DynamicScreen,ErrorBoundary,SectionRenderer,StaleConfigBanner}.tsx`, `src/context/PageEngineProvider.tsx`, `src/hooks/{useAction,usePage,useVersionCheck}.ts`, `src/services/page-engine/*` (7 files), `src/templates/built-in/marketing.tsx` |
| `icons` | `src/services/icons/{index.tsx,registry.ts,types.ts}` |
| `message` | `src/services/message/{index,types}.ts` |
| `notifs` | `src/services/notifications/{channels,index}.ts` |
| `pages` | none (env vars only) |
| `sqlite` | `src/services/db/{index,migrations,seed,types}.ts` |

---

## 10. Components

### Base template components

| Path | Purpose |
|------|---------|
| `src/components/Header.tsx` | Stack header; navigates to `Settings` |
| `src/components/Loading.tsx` | Suspense fallback |
| `src/components/items/Button.tsx` | Base button |
| `src/components/auth/LoginForm.tsx` | Email/password login form |
| `src/components/auth/SignupForm.tsx` | Registration form |

### Feature-provided component families

| Family | Package | Contents |
|--------|---------|----------|
| Interactions | `feature-components` | `BottomSheet`, `Dialog`, `Menu`, `Snackbar` |
| Layout | `feature-components` | `Card`, `CenteredScreen`, `Divider`, `Grid`, `Screen`, `ScrollableScreen`, `Section`, `SplitLayout`, `Stack` |
| States | `feature-components` | `EmptyState`, `ErrorState`, `LoadingScreen`, `OfflineBanner`, `PermissionGate`, `Skeleton` |
| UI controls | `feature-components` | `Button`, `Checkbox`, `Chip`, `Input`, `PasswordInput`, `Radio`, `SearchInput`, `Select`, `Switch`, `Textarea` |
| Primitives | `feature-design-system` | `View`, `Text`, `Pressable` (+ barrel `index.ts`) |
| Auth (Clerk) | `feature-clerk` | `ClerkSignInForm`, `ClerkSignUpForm`, `OAuthButtons`, `UserMenu` |
| Dynamic renderer | `feature-dynamic-pages` | `DynamicScreen`, `SectionRenderer`, `ErrorBoundary`, `StaleConfigBanner` |

---

## 11. Services

| Service | Location | Status |
|---------|----------|--------|
| Base service slot | `src/services/` (`.gitkeep`) | `PLACEHOLDER` |
| Storage | `src/lib/storage.ts` | `SOURCE` |
| API client | `src/lib/api/` (feature) | `SOURCE` (feature) |
| Auth | `src/services/auth/` (feature) | `SOURCE` (feature) |
| Clerk | `src/services/clerk/` (feature) | `SOURCE` (feature) |
| Biometrics | `src/services/biometrics/` (feature) | `SOURCE` (feature) |
| Camera | `src/services/camera/` (feature) | `SOURCE` (feature) |
| SQLite | `src/services/db/` (feature) | `SOURCE` (feature) |
| Notifications | `src/services/notifications/` (feature) | `SOURCE` (feature) |
| Icons | `src/services/icons/` (feature) | `SOURCE` (feature) |
| SMS/OTP | `src/services/message/` (feature) | `SOURCE` (feature) |
| Page engine | `src/services/page-engine/` (feature) | `SOURCE` (feature) |
| Example domain services | `src/services/example/` (feature-api) | `SOURCE` (feature) |

There is **no backend service** in this repository.

---

## 12. Data Layer

| Store | Implementation | Used for |
|-------|----------------|----------|
| AsyncStorage | `src/lib/storage.ts` (JSON serialize/parse, error-swallowing with `console.error`) | Launch flags, user session flags, feature design-system theme persistence |
| Secure Store | `expo-secure-store` (feature-auth / feature-clerk / feature-biometrics) | Auth tokens, biometric secrets |
| SQLite | `expo-sqlite` via `src/services/db/` (feature-sqlite) | Local relational data, migrations, seed data |
| Page cache | `src/services/page-engine/cache.ts` (feature-dynamic-pages) | Cached page configs + version tracking |

**No ORM, no remote database schema, no migrations at repository level.**
SQLite migrations live in the feature template (`src/services/db/migrations.ts`).

---

## 13. Configuration

| File | Key settings |
|------|--------------|
| `app.json` | `name`/`slug`, `version 1.2.0`, `newArchEnabled: true`, `jsEngine: hermes` (iOS `jsc`), `edgeToEdgeEnabled: true`, plugins `["expo-sqlite"]` |
| `tsconfig.json` | `extends expo/tsconfig.base`, `strict: true`, `jsx: react-native`, `types: ["nativewind/types"]`, `@/*` paths, excludes generated/feature-template dirs |
| `babel.config.js` | `babel-preset-expo`, `nativewind/babel` |
| `metro.config.js` | `withNativeWind(config, { input: './global.css' })` |
| `tailwind.config.js` | Content globs over `App.tsx` + `src/` |
| `postcss.config.js` | Tailwind + autoprefixer |
| `eslint.config.js` | `eslint-config-expo` flat config |
| `.npmrc` | `@coderooz` → GitHub Packages |
| `.nvmrc` | Node 24 |
| `eas.json` | CLI `>= 16.28.0`, `appVersionSource: remote`, dev/preview/production profiles |
| `template.json` | `create-expo-app` metadata |
| `.env.example` | App identity, API, optional Supabase/Clerk/Sentry/OneSignal |
| `opencode.jsonc` | Loads `AGENTS.md`, `GOVERNANCE.md`, `LLM.txt`; allows `C:\Code_Works\Docs` |
| `navigation.config.json` | Optional per-app override (not present in this repo) |

### Path aliases (`tsconfig.json`)

| Alias | Target |
|-------|--------|
| `@/components/*` | `src/components/*` |
| `@/lib/*` | `src/lib/*` |
| `@/screens/*` | `src/screens/*` |
| `@/context/*` | `src/context/*` |
| `@/hooks/*` | `src/hooks/*` |
| `@/navigation/*` | `src/navigation/*` |
| `@/theme/*` | `src/theme/*` |
| `@/services/*` | `src/services/*` |
| `@/primitives/*` | `src/primitives/*` |
| `@/templates/*` | `src/templates/*` |
| `@/data/*` | `src/data/*` |

`@/config/*` is added by `feature-api` via its `config` hook.

---

## 14. Scripts & Commands

### Root npm scripts

| Script | Command | Purpose |
|--------|---------|---------|
| `nav:sync` | `node scripts/generate-navigation.js` | Regenerate `screens.generated.tsx` |
| `start` | `expo start` | Dev server (`prestart` → `nav:sync`) |
| `android` | `expo run:android` | Native build (`preandroid` → `nav:sync`) |
| `ios` | `expo run:ios` | Native build (`preios` → `nav:sync`) |
| `web` | `expo start --web` | Web dev (`preweb` → `nav:sync`) |
| `lint` | `expo lint` | ESLint |
| `typecheck` | `tsc --noEmit` | TypeScript |
| `test` | `node scripts/template-scripts.cjs test` | Monorepo → Vitest; standalone → guarded |
| `build` | `node scripts/template-scripts.cjs build` | Monorepo → core + create-app + cli + bundle |
| `build:all` | `node scripts/template-scripts.cjs build:all` | + validate all features |
| `test:mono` | `npm run test -w …` | Vitest in 3 packages |
| `build:mono` | `npm run build -w … && node scripts/bundle-assets.js` | Package builds + bundle |
| `build:all:mono` | `build:mono && node scripts/validate-features.js` | Full build + validation |
| `postinstall` | `expo install --fix` | Dependency alignment |

### CLI commands (`@coderooz/cli`)

| Command | Flags | Behavior |
|---------|-------|----------|
| `coderooz create <app-name>` | `-w, --with <features>`, `-t, --template <name>` | Validate name → `scaffoldBase` → `weaveFeatures` → `runPostInstall` → next steps |
| `coderooz add <features>` | `--project-dir` | Validate features → `weaveFeatures` in cwd |
| `coderooz update` | `-m, --mode <add-missing\|replace\|update>` | `updateTemplate` reconcile |
| `coderooz list` | — | List available features |

---

## 15. Documentation

### Root documents

| File | Audience | Purpose |
|------|----------|---------|
| `LLM.txt` | AI agents | Single-context build guide (features, structure, usage) |
| `AGENTS.md` | AI agents | Identity, layout, feature table, conventions, workflows |
| `GOVERNANCE.md` | Humans + AI | Enforceable rules: reports, naming, validation, hygiene |
| `README.md` | Humans | Overview, quick start, feature table, registry |
| `CONTRIBUTING.md` | Contributors | Workflow, standards |
| `CODE_OF_CONDUCT.md` | Community | Conduct policy |
| `SECURITY.md` | Security reporters | Vulnerability reporting |
| `CHANGELOG.md` | Users | Release history |
| `RELEASING.md` | Maintainers | Publish order + verification |
| `REPORT_INDEX.md` | Maintainers | Report index |
| `LICENSE` | Everyone | MIT |

### Documentation site (`docs/`)

| Page | Topic |
|------|-------|
| `index.md` | Introduction |
| `getting-started.md` | Install + first run |
| `features.md` | Feature catalogue |
| `ui-components.md` | Component library |
| `navigation.md` | Auto-registration |
| `api-integration.md` | API client usage |
| `cli-commands.md` | CLI + GitHub Packages auth |
| `ai-governance.md` | Governance + PRI/LFI |
| `showcase.md` | Example app |
| `branching-strategy.md` | Branch model |
| `template-cleanup.md` | Pre-release checklist |
| `changelog.md` | Release notes |
| `_config.yml`, `_sidebar.md` | Jekyll config + nav |

### Reference systems

| File | Purpose |
|------|---------|
| `.workspace/PRI/PROJECT_REFERENCE_INDEX.md` | This structural map |
| `.workspace/LFI/LOGIC_FLOW_INDEX.md` | Behavioral map + flows |
| `.workspace/LFI/DIAGRAMS.md` | Mermaid diagrams |
| `.workspace/LFI/COMPONENT_INTERACTIONS.md` | Module interaction contracts |
| `.workspace/LFI/ERROR_PATHS.md` | Failure modes |

### Reports

| Location | Status |
|----------|--------|
| `.workspace/reports/{Category}/` | Current (gitignored) |
| `Reports/Governance/` | `LEGACY` (7 tracked files) |

---

## 16. Integrations

| Integration | Evidence | Purpose |
|-------------|----------|---------|
| npmjs.org | `package.json`, `RELEASING.md` | Publish `expo-template-coderooz` |
| GitHub Packages | `.npmrc`, `publishConfig.registry` in 16 packages, `.github/workflows/publish-packages.yml` | Publish `@coderooz/*` |
| GitHub Actions | `.github/workflows/` (9 files) | CI, release, publish, security, docs/examples sync, automation |
| GitHub Pages | `docs/_config.yml` (`baseurl: /expo-template-coderooz`), `docs` workflow | Documentation site |
| Expo / EAS | `app.json`, `eas.json` | Builds, updates, dev client |
| Expo Notifications | `expo-notifications`, `App.tsx` permission request | Push tokens |
| Expo Updates | `expo-updates` | OTA updates |
| Clerk | `feature-clerk` | Optional auth provider |
| Supabase | `.env.example` placeholders only | Optional backend |
| Sentry | `.env.example` placeholders only | Optional error reporting |
| OneSignal | `.env.example` placeholders only | Optional push provider |
| OpenCode | `opencode.jsonc`, `.opencode/` | AI agent tooling |

### Workflows

| Workflow | Trigger | Purpose |
|----------|---------|---------|
| `ci.yml` | push/PR to `main` | lint → build → typecheck → test (Node 20, Ubuntu) |
| `release.yml` | release automation | Publish flow |
| `publish-manual.yml` | manual | Manual package publish |
| `publish-packages.yml` | manual/tag | Publish `@coderooz/core` → `create-app` → `cli` to GitHub Packages |
| `auto-tag.yml` | version change | Create release tags |
| `examples-sync.yml` | schedule/manual | Sync generated example apps |
| `security.yml` | schedule | Security checks |
| `stale.yml` | schedule | Stale issue/PR management |
| `welcome.yml` | issue/PR opened | Welcome contributors |

---

## 17. Assets

| Path | Contents |
|------|----------|
| `assets/icon.png` | App icon |
| `assets/adaptive-icon.png` | Android adaptive icon foreground |
| `assets/splash-icon.png` | Splash image |
| `assets/favicon.png` | Web favicon |
| `docs/assets/logo.svg` | Documentation logo |
| `.github/assets/` | Documentation screenshots |
| `examples/showcase/assets/` | Generated example assets |
| `packages/feature-*/template/assets/` | Feature-provided assets (if any; none currently) |

---

## 18. Generated & Runtime Directories

| Path | Producer | Committed? | Notes |
|------|----------|-----------|-------|
| `src/navigation/screens.generated.tsx` | `scripts/generate-navigation.js` | Yes (currently untracked pre-release) | Never edit by hand |
| `packages/create-app/public/template/` | `scripts/bundle-assets.js` | No (gitignored) | Bundled base template |
| `packages/create-app/public/features/` | `scripts/bundle-assets.js` | No (gitignored) | Bundled 13 features |
| `packages/*/dist/` | `tsc` per package | No (gitignored) | Build output |
| `examples/showcase/` | `scripts/build-example.js` | No (gitignored) | Generated demo app |
| `android/`, `ios/` | `expo prebuild` | No (gitignored) | Managed template — should not exist in clean checkout |
| `node_modules/` | npm | No | |
| `.expo/`, `web-build/`, `dist/` | Expo/Metro | No | |
| `.tsbuildinfo` | TypeScript | No | |
| `.workspace/reports/` | agents | No | Reports are development artifacts |

---

## 19. Architectural Relationships

```
Distribution                 Source                         Generated
────────────                 ──────                         ─────────
npm: expo-template-coderooz  root package.json + files  ──► packages/create-app/public/template/
GitHub Packages: @coderooz/* packages/{core,create-app,cli,feature-*} ──► public/features/
                             scripts/bundle-assets.js

Runtime pipeline
────────────────
cli/index.ts
  └─ create.ts ─► scaffoldBase (scaffold.ts)
                    ├─ bundled template  (public/template)
                    └─ create-expo-app   (--template)
                ─► weaveFeatures (weave.ts)
                    ├─ loadManifest (core/manifest.ts, Zod)
                    ├─ checkConflicts
                    └─ per feature: weaveFeature (core/hooks.ts)
                        ├─ installFeatureDependencies (deps.ts → merge.ts)
                        ├─ env hook    (append .env.example)
                        ├─ config hook (merge.ts → app.json/tsconfig.json)
                        ├─ copyTemplateFiles (files.ts)
                        ├─ app-json hook
                        ├─ assets hook
                        └─ post-install hook
                ─► runPostInstall (install.ts)
                    ├─ npm install
                    ├─ npx expo install --fix
                    └─ node scripts/generate-navigation.js
```

**Dependency direction (tooling):** `cli` → `create-app` → `core`. No cycles.
**Feature packages** are data + template files; they are never runtime dependencies of
the scaffolded app.

**App runtime layering:**

```
index.ts → App.tsx → AppProvider
                       ├─ ThemeProvider  (context/ThemeProvider.tsx)
                       ├─ UserProvider   (context/UserProvider.tsx)
                       └─ NavigationContainer
                            └─ OnBoardingNavigation
                                 ├─ SplashScreen
                                 └─ AuthNavigation
                                      ├─ AuthScreen
                                      └─ AppNavigation
                                           └─ appScreens (generated)
```

---

## 20. Important Entry Points

| Entry point | Type | Path |
|-------------|------|------|
| Expo app | Runtime | `index.ts` → `App.tsx` |
| Navigation root | Runtime | `src/context/AppProvider.tsx` |
| Route registry | Runtime (generated) | `src/navigation/screens.generated.tsx` |
| CLI binary | Tooling | `packages/cli/src/index.ts` (`bin: coderooz`) |
| Scaffold orchestration | Tooling | `packages/create-app/src/scaffold.ts` |
| Weave orchestration | Tooling | `packages/create-app/src/weave.ts` |
| Hook engine | Tooling | `packages/core/src/hooks.ts` |
| Navigation generator | Tooling | `scripts/generate-navigation.js` |
| Asset bundler | Build | `scripts/bundle-assets.js` |
| Feature validator | CI/build | `scripts/validate-features.js` |
| Standalone script guard | Build | `scripts/template-scripts.cjs` |
| CI | Automation | `.github/workflows/ci.yml` |

---

## 21. Project Conventions

### Code

- TypeScript strict mode; `interface` for object shapes, `type` for unions/utilities.
- `const` over `let`; never `var`.
- `async/await`; optional chaining `?.` and nullish coalescing `??`.
- Avoid `any`; use `unknown` + type guards.
- No comments unless explicitly requested.
- Style with `StyleSheet.create()`, not inline objects.
- Never hardcode dimensions — use `useWindowDimensions()`.

### Structure

- `@/*` aliases only; no deep relative imports across layers.
- Screens are **files**, routes are **derived** — never hand-register stack screens.
- `packages/create-app/public/**` and `examples/showcase/**` are generated — never edit.
- Feature code belongs in `packages/feature-*/template/`, not in `src/`.
- Base-template behavior belongs in `src/` (or root config), not in a feature.

### Git & process

- Conventional commits: `type(scope): message`.
- `main` is the only permanent source branch; short-lived `feat/*`, `fix/*`, `chore/*`, `docs/*`.
- No commits or pushes without explicit authorization from the maintainer.
- Never commit secrets, `.env` files, tokens, or keys.

### Governance

- Reports → `.workspace/reports/{Category}/{CATEGORY}_{DESCRIPTOR}_{YYYYMMDD}.md`.
- PRI/LFI updated in the same task as structural/behavioral changes.
- Validate before finishing: `npm run lint`, `npm run typecheck`, `npm test`, `npm run build:all`.

---

## 22. Known Structural Constraints

| # | Constraint | Impact |
|---|-----------|--------|
| 1 | Two registries: unscoped template on npmjs, scoped packages on GitHub Packages | Consumers need `.npmrc` auth for `@coderooz/*`; template install needs none |
| 2 | Published template `1.0.3` is SDK 54; repo is `1.2.0` / SDK 57 | `npx create-expo-app` still yields the old stack until republished |
| 3 | CLI packages are unpublished | Documented CLI commands are not runnable yet |
| 4 | `packages/create-app/public/**` is generated | Any manual edit is lost on `npm run build` |
| 5 | `examples/showcase/` is generated from an overlay | Hand edits are overwritten by `scripts/build-example.js` |
| 6 | Git cannot track empty directories | `packages/feature-pages/template/` uses `.gitkeep` to survive clone |
| 7 | `feature-pages` ships no screens | About/Licenses/Policies live in the base template to avoid duplication |
| 8 | `ThemeProvider.toggleTheme` is a no-op; theme is not persisted or applied | Settings intentionally has no theme selector |
| 9 | `src/context/AlertProvider.tsx`, `ToastProvider.tsx`, `SplashNavigation.tsx`, `src/lib/connectDb.ts`, `fetchData.ts` are empty | Placeholders; do not assume behavior |
| 10 | `src/services/` is empty in the base template | Only `.gitkeep`; features populate it |
| 11 | `android/` exists locally but is gitignored | Managed workflow — remove before packaging (see `docs/template-cleanup.md`) |
| 12 | `.workspace/` is gitignored except `PRI/` and `LFI/` | New reference files need `.gitignore` negation |
| 13 | Node 24 in `.nvmrc` vs Node 20 in CI | Version drift risk |
| 14 | `Reports/` is a legacy tracked directory | New reports go to `.workspace/reports/` |
| 15 | `.opencode/memory/` and `.opencode/OPENCODE_STATE.md` are tracked session notes | Historical; not part of the template |
| 16 | `app.json` `plugins` includes `expo-sqlite` in the base template | SQLite plugin present even without `feature-sqlite` |

---

## 23. Reference Maintenance Log

| Date | Change | By |
|------|--------|-----|
| 2026-10-24 | Initial PRI created from verified repository state (SDK 57 modernization working tree) | AI agent (OpenCode) |

**Update triggers**

- New/removed package, feature, script, screen, or route.
- Path alias or config change.
- Registry/distribution change.
- Generated-artifact pipeline change.
- Governance/report-location change.

**Pre-completion gate:** if a task changed project structure, update this PRI (and the LFI
when behavior changed) before declaring the task complete.
