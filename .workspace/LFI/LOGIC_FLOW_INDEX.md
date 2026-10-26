# Logic Flow Index (LFI) — expo-template-coderooz

**Reference system:** LFI (behavioral map)
**Companion:** `.workspace/PRI/PROJECT_REFERENCE_INDEX.md` (structural map)

---

## 1. Purpose & Scope

This document describes **what the project does and how** — execution paths, data flow,
state transitions, and component interaction. It complements the PRI, which describes
**what exists and where**.

In scope:

- CLI lifecycle (`create`, `add`, `update`, `list`)
- Scaffolding, feature weaving, hook execution, post-install
- Navigation generation
- Asset bundling and feature validation
- Runtime app boot, launch gating, and auth gating
- State management and persistence
- External interactions (npm, GitHub, Expo)

Out of scope: third-party library internals, generated bundle contents, runtime data.

---

## 2. System Overview

The repository has **two independent execution systems** that meet at the bundled template:

| System | Runs where | Entry point |
|--------|-----------|-------------|
| **Tooling** (scaffold/weave) | Developer machine / CLI | `packages/cli/src/index.ts` |
| **Runtime app** | Device / emulator / web | `index.ts` → `App.tsx` |

They meet through `packages/create-app/public/` — the bundle produced by
`scripts/bundle-assets.js` and consumed by `scaffoldBase()`.

```
SOURCE                         BUNDLE                    CONSUMER
packages/{core,create-app,cli} ─┐
root template files ─────────────┼─► create-app/public/ ─► scaffoldBase()
packages/feature-*/ ─────────────┘                          └─► generated app
```

---

## 3. Entry Points

| ID | Entry | Type | Source |
|----|-------|------|--------|
| EP-01 | `coderooz` binary | CLI | `packages/cli/src/index.ts:9-14` |
| EP-02 | `create` command | CLI | `packages/cli/src/commands/create.ts:26` |
| EP-03 | `add` command | CLI | `packages/cli/src/commands/add.ts:8` |
| EP-04 | `update` command | CLI | `packages/cli/src/commands/update.ts:11` |
| EP-05 | `list` command | CLI | `packages/cli/src/commands/list.ts` |
| EP-06 | `npm run nav:sync` | Script | `scripts/generate-navigation.js:203` |
| EP-07 | `npm run build` | Script | `scripts/template-scripts.cjs:21-23` |
| EP-08 | `npm run build:all` | Script | `scripts/validate-features.js:140` |
| EP-09 | Expo app launch | Runtime | `index.ts` → `App.tsx:15` |
| EP-10 | Screen file added | Developer | `src/screens/**/<Name>Screen.tsx` |

---

## 4. Flow LF-01 — CLI `create`

**Trigger:** `coderooz create <app-name> [-w features] [-t template]`

| Step | Action | Source |
|------|--------|--------|
| 1 | Commander parses args; errors exit code 1 | `packages/cli/src/index.ts:16-34` |
| 2 | `validateAppName` — non-empty, ≤214 chars, `[a-z0-9._-]` | `packages/cli/src/commands/create.ts:11-24` |
| 3 | Split `--with` on commas, trim, drop empties | `create.ts:30-32` |
| 4 | If features requested: `resolveFeaturesDir()` | `create.ts:35` |
| 5 | `listAvailableFeatures(featuresDir)` | `create.ts:36` |
| 6 | Reject unknown feature names (accepts `x` or `feature-x`) | `create.ts:37-47` |
| 7 | `scaffoldBase({ appName, template })` → project dir | `create.ts:50-53` |
| 8 | If features: `weaveFeatures({ projectDir, features, featuresDir })` | `create.ts:55-65` |
| 9 | `runPostInstall(projectDir)` — npm install, expo fix, nav sync | `create.ts:67` |
| 10 | `printNextSteps(projectDir)` | `create.ts:68` |

**Output:** a standalone app directory with base template + woven features + installed
dependencies + generated `screens.generated.tsx`.

**Failure:** throws → caught in `index.ts:30-33`, prints message, exits 1.

**Diagram:** D1, D2, D3 (see `DIAGRAMS.md`).

---

## 5. Flow LF-02 — CLI `add`

**Trigger:** `coderooz add <features>` (in an existing project)

| Step | Action | Source |
|------|--------|--------|
| 1 | `projectDir = --project-dir ?? cwd` | `packages/cli/src/commands/add.ts:9` |
| 2 | `resolveFeaturesDir()` | `add.ts:10` |
| 3 | Parse comma-separated feature list | `add.ts:12-15` |
| 4 | Empty list → error | `add.ts:17-19` |
| 5 | Validate against `listAvailableFeatures` | `add.ts:21-32` |
| 6 | `weaveFeatures(...)` | `add.ts:36-40` |
| 7 | Print "run `npm install`" hint | `add.ts:42` |

**Key difference from `create`:** `add` does **not** install dependencies and does **not**
run navigation sync. The user must run `npm install` and `npm run nav:sync` (or start the
dev server, whose `pre*` hooks sync).

**Diagram:** D3.

---

## 6. Flow LF-03 — CLI `update`

**Trigger:** `coderooz update [-m add-missing|replace|update]`

| Step | Action | Source |
|------|--------|--------|
| 1 | Resolve project dir (default cwd) | `packages/cli/src/commands/update.ts:12` |
| 2 | Validate mode against `VALID_MODES` | `update.ts:14-17`; `packages/core/src/reconcile.ts:7` |
| 3 | `updateTemplate({ projectDir, mode })` | `update.ts:22-25` |
| 4 | Resolve template dir (`resolveTemplateDir`) | `packages/create-app/src/update.ts:24` |
| 5 | Read `files` list from template `package.json` | `update.ts:31`; `reconcile.ts:60-64` |
| 6 | `reconcileTemplate(...)` with default skip paths | `update.ts:36-42` |
| 7 | Print per-action counts | `update.ts:44-55` |

**Default skip paths:** `node_modules`, `.git`, `package-lock.json`, `packages`, `.expo`
(`packages/create-app/src/update.ts:13-19`).

**Modes:**

| Mode | Behavior |
|------|----------|
| `add-missing` (default) | Existing files untouched (`reconcile.ts:132-136`) |
| `replace` | Overwrite everything not skipped (destructive; warns) |
| `update` | Smart-merge `package.json`, `app.json`, `tsconfig.json`; overwrite others (`reconcile.ts:138-149`) |

**Merge protections:** `app.json` identity keys (`name`, `version`, `slug`, `owner`) are
preserved (`reconcile.ts:66`, `96-98`); plugins are unique-merged (`99-102`);
prototype-poison keys are rejected (`36-43`, `merge.ts:6-10`).

**Diagram:** D8.

---

## 7. Flow LF-04 — `scaffoldBase`

**Source:** `packages/create-app/src/scaffold.ts:82-142`

| Step | Action | Source |
|------|--------|--------|
| 1 | `appDir = targetDir/appName` | `scaffold.ts:83-84` |
| 2 | Abort if `appDir` exists and is non-empty | `scaffold.ts:86-90` |
| 3 | If `--template` given → delegate to `npx create-expo-app` | `scaffold.ts:93-106` |
| 4 | Else `resolveTemplateDir()` (bundled → monorepo walk → require.resolve) | `scaffold.ts:110`; `templateResolver.ts:35-57` |
| 5 | Read `files` from template `package.json` | `scaffold.ts:111-112` |
| 6 | Abort if the list is empty | `scaffold.ts:114-118` |
| 7 | Prepend `package.json` (npm always includes it, `files` may not) | `scaffold.ts:120-125` |
| 8 | `reconcileTemplate({ mode: 'add-missing' })` | `scaffold.ts:129-134` |
| 9 | `applyAppIdentity` — rewrite `package.json` name + `app.json` name/slug | `scaffold.ts:56-73`, `136` |
| 10 | `ensureGitignore` — write default app `.gitignore` if absent | `scaffold.ts:75-80`, `137` |

**Output:** absolute `appDir` path.

**Design decision:** the bundled template is the default so base + features always come
from the same version (avoids stale-npm mismatch).

**Diagram:** D2.

---

## 8. Flow LF-05 — Feature weaving

**Source:** `packages/create-app/src/weave.ts:11-65`

| Step | Action | Source |
|------|--------|--------|
| 1 | Require `featuresDir` to exist | `weave.ts:14-16` |
| 2 | Enumerate directories containing `coderooz.json` | `weave.ts:18-21` |
| 3 | Resolve each requested name: exact dir → `feature-<name>` → substring match | `weave.ts:23-34` |
| 4 | `loadManifest` each (Zod validation) | `weave.ts:39-45`; `core/manifest.ts:76-83` |
| 5 | `expandRequires` — DFS topological order | `weave.ts:47`, `67-119` |
| 6 | Cycle detection (`visiting` set) | `weave.ts:96-98` |
| 7 | Missing requirement → error | `weave.ts:102-108` |
| 8 | `checkConflicts` | `weave.ts:48-51`; `manifest.ts:85-99` |
| 9 | `weaveFeature` per feature in dependency order | `weave.ts:55-64`; `core/hooks.ts:13` |

**Ordering guarantee:** `requires` are visited before dependents, so
`dynamic-pages` weaves after `design-system`, `components`, `sqlite`.

**Diagram:** D3.

---

## 9. Flow LF-06 — Hook engine (per feature)

**Source:** `packages/core/src/hooks.ts:13-62`

| Order | Hook | Action | Source |
|-------|------|--------|--------|
| 1 | — | `installFeatureDependencies` → merge deps/devDeps into `package.json` | `hooks.ts:26-31`; `core/deps.ts:5-28` |
| 2 | `env` | Append missing keys to `.env.example` (dedupe by key) | `hooks.ts:33-36`, `82-98` |
| 3 | `config` | Apply merge/set/plugin updates to JSON configs | `hooks.ts:38-41`; `core/merge.ts:99-141` |
| 4 | — | `copyTemplateFiles(featureDir/template → projectDir)` | `hooks.ts:43-44`; `core/files.ts:4-32` |
| 5 | `app-json` | Append plugins (dedupe) | `hooks.ts:46-49`, `100-118` |
| 6 | `providers` | Prepend import + wrap `App.tsx` return | `hooks.ts:51-59`, `120-159` |
| 7 | `navigation` | **No screen registration** — only reported as executed | `hooks.ts:51-59`, `120-159` |
| — | `services` | Declared in schema, **not executed** | `core/types.ts:1-9`; `manifest.ts:51` |
| — | `assets` | Declared in schema, **not executed** | `core/types.ts:7`; `manifest.ts:54` |
| — | `post-install` | Declared in schema, **not executed** | `core/types.ts:9`; `manifest.ts:56` |

**Behavioral gaps (verified):**

- Navigation hooks do not create stack entries; screens are registered only by the
  auto-navigation generator (LF-07).
- `assets` and `post-install` hooks are validated but never run.
- `services` hooks are validated but never run.

**Diagram:** D4.

---

## 10. Flow LF-07 — Navigation generation

**Trigger:** `npm run nav:sync`, `prestart`/`preandroid`/`preios`/`preweb`, or CLI post-install.

**Source:** `scripts/generate-navigation.js:176-201`

| Step | Action | Source |
|------|--------|--------|
| 1 | Exit quietly if `src/screens` is absent | `generate-navigation.js:177-180` |
| 2 | Read optional `navigation.config.json` (invalid → warn + defaults) | `40-57` |
| 3 | Recursively collect `*Screen.tsx` | `59-70` |
| 4 | Route = filename minus `Screen` | `92-93` |
| 5 | Skip empty route, default ignores (`SplashScreen`, `AuthScreen`), config ignores, `@nav-ignore` marker | `95-101`; `34` |
| 6 | Skip duplicate routes (warn) | `97-100` |
| 7 | Deduplicate import identifiers (`Name2`, `Name3`, …) | `103-107` |
| 8 | Build `@/screens/...` import path | `109-115` |
| 9 | Title = `titles[route]` override or camelCase split | `116-123`, `72-77` |
| 10 | Sort by route, render file | `129-130`, `133-174` |
| 11 | Skip write if content unchanged | `184-193` |
| 12 | Write `screens.generated.tsx` | `195-200` |

**Consumers:** `src/navigation/AppNavigation.tsx:16`, `37-44` maps `appScreens` to
`Stack.Screen` with `title` options.

**Diagram:** D5.

---

## 11. Flow LF-08 — Post-install

**Source:** `packages/create-app/src/install.ts:5-27`

| Step | Action | Source |
|------|--------|--------|
| 1 | `npm install` (inherited stdio) | `install.ts:8-11` |
| 2 | `npx expo install --fix` | `install.ts:13-16` |
| 3 | If `scripts/generate-navigation.js` exists → run it | `install.ts:18-24` |
| 4 | Print success | `install.ts:26` |

**Note:** failures propagate as `execSync` errors and abort `create` (no partial rollback).

---

## 12. Flow LF-09 — Asset bundling

**Trigger:** `npm run build` / `build:mono` / `build:all`

**Source:** `scripts/bundle-assets.js:48-96`

| Step | Action | Source |
|------|--------|--------|
| 1 | Read root `package.json` `files` array | `bundle-assets.js:48-49` |
| 2 | Clean `public/template/` | `52-53` |
| 3 | Copy root `package.json` unconditionally | `55-59` |
| 4 | Copy each listed file/dir (filtered) | `61-73` |
| 5 | Clean `public/features/` | `78-79` |
| 6 | Copy every `packages/feature-*` directory | `81-92` |
| 7 | Print counts | `94-96` |

**Filters:** `node_modules`, `dist`, `.git`, `coverage`, `.expo`, `web-build`, `.kotlin`,
`.vscode`, `.github`, dotfiles, `*.log`, `package-lock*` (`bundle-assets.js:7-24`).

**Diagram:** D9.

---

## 13. Flow LF-10 — Feature validation

**Trigger:** `npm run build:all` (via `build:all:mono`)

**Source:** `scripts/validate-features.js:21-100`

| Check | Source |
|-------|--------|
| Required files: `coderooz.json`, `package.json`, `README.md`, `tsconfig.json` | `7`, `28-32` |
| Manifest parses + required fields (`name`, `version`, `description`) | `8`, `36-46` |
| `package.json` name = `@coderooz/<feature>` | `58-63` |
| Versions match manifest | `65-69` |
| `files` includes `coderooz.json` + `template` | `71-76` |
| `template/` exists | `78-81` |
| `requires` resolve to a real package | `83-92` |
| No `@coderooz/feature-*` in `dependencies` (use `requires`) | `94-99` |

Exit code 1 on any failure (`132-135`).

---

## 14. Flow LF-11 — Runtime boot

**Trigger:** app launch.

| Step | Action | Source |
|------|--------|--------|
| 1 | Expo loads `index.ts` → `App.tsx` | `index.ts`, `App.tsx:15` |
| 2 | `useEffect` requests notification permission; on grant logs Expo push token | `App.tsx:17-25` |
| 3 | Render `<AppProvider><OnBoardingContainer /></AppProvider>` | `App.tsx:27-31` |
| 4 | `AppProvider`: `Suspense(fallback=Loading)` → `ThemeProvider` → `UserProvider` → `NavigationContainer` → children + hidden `StatusBar` | `src/context/AppProvider.tsx:19-30` |
| 5 | `OnBoardingContainer` reads `storage.get("hasLaunched")` | `OnBoardingNavigation.tsx:34-40` |
| 6 | `updateLaunch(firstTime === null)` sets `isFirstLaunch` | `OnBoardingNavigation.tsx:37` |
| 7 | First launch → `SplashScreen`; else → `AuthNavigation` | `OnBoardingNavigation.tsx:42-50` |
| 8 | `SplashScreen` button writes `hasLaunched=true` + `updateLaunch(false)` | `src/screens/SplashScreen.tsx:19-22` |
| 9 | `AuthNavigation`: `isAuthenticated` (`!!userData`) → `AppNavigation` or `AuthScreen` | `AuthNavigation.tsx:22-33`; `UserProvider.tsx:67` |
| 10 | `AppNavigation` maps `appScreens` → stack screens with shared `HeaderComponent` | `AppNavigation.tsx:30-46` |

**Diagram:** D6, D7.

---

## 15. Flow LF-12 — Standard info navigation

| From | Action | Target route |
|------|--------|--------------|
| `Header` | Settings button → `navigation.navigate("Settings")` | `Settings` |
| `HomeScreen` | Settings entry | `Settings` |
| `SettingsScreen` | App info + links | `About`, `Licenses`, `Policies` |
| `SettingsScreen` | Clear data → confirmation → storage clear | stays |

**Source:** `src/components/Header.tsx`, `src/screens/HomeScreen.tsx`,
`src/screens/SettingsScreen.tsx`, `src/screens/pages/*.tsx`.

---

## 16. State Management

| State | Owner | Persistence | Source |
|-------|-------|-------------|--------|
| `userData` | `UserProvider` | none (memory) | `UserProvider.tsx:52` |
| `isAuthenticated` | derived (`!!userData`) | — | `UserProvider.tsx:67` |
| `isFirstLaunch` | `UserProvider` | read from AsyncStorage `hasLaunched` | `UserProvider.tsx:53`; `OnBoardingNavigation.tsx:36` |
| `theme` | `ThemeProvider` | none (`toggleTheme` no-op) | `ThemeProvider.tsx:14-18` |
| Launch flag write | `SplashScreen` | AsyncStorage `hasLaunched` (raw `"true"`) | `SplashScreen.tsx:20` |
| Feature theme (optional) | `feature-design-system` | AsyncStorage | `feature-design-system/template/src/context/ThemeProvider.tsx` |

**Persistence format:** `src/lib/storage.ts` JSON-serializes values; the Splash write
bypasses the wrapper with a raw `"true"` string (still parses correctly as JSON boolean).

---

## 17. External Interactions

| Interaction | Direction | Where |
|-------------|-----------|-------|
| npm registry (template) | outbound (install) | `npx create-expo-app`, `npm install` |
| GitHub Packages (`@coderooz/*`) | outbound (install/publish) | `.npmrc`, `publish-packages.yml` |
| Expo install/fix | outbound | `install.ts:13-16`, `postinstall` |
| Expo push service | outbound | `App.tsx:22` |
| Consumer API | outbound | `feature-api` client (`EXPO_PUBLIC_API_URL`) |
| GitHub Actions | inbound (CI) | `.github/workflows/*` |
| GitHub Pages | outbound (publish) | `docs/` |

No inbound network surface in this repository (no server).

---

## 18. Cross-Reference to PRI

| LFI flow | PRI section |
|----------|-------------|
| LF-01…LF-03 | §9 Modules, §14 Scripts & Commands |
| LF-04, LF-05, LF-06 | §9 Modules, §19 Architectural Relationships |
| LF-07, LF-11, LF-12 | §7 Application Routes, §6 File Reference |
| LF-08, LF-09, LF-10 | §14 Scripts & Commands, §18 Generated & Runtime Directories |
| §16 State | §12 Data Layer |
| §17 External | §16 Integrations |

---

## 19. Maintenance

Update this file when:

- A command, flag, or script is added/removed.
- Hook execution order or hook support changes.
- Navigation discovery rules change.
- Boot/launch/auth gating changes.
- A documented behavioral gap is fixed (remove it from LF-06 / ERROR_PATHS).

Every flow must keep file:line anchors; re-verify anchors after refactors.
