# Component Interactions — expo-template-coderooz

Contract-level view of how modules interact: what each accepts, returns, depends on, and
how it fails. Structural locations live in the PRI (§9 Modules, §19 Relationships).

---

## 1. Interaction Map

```mermaid
flowchart LR
    CLI["@coderooz/cli"] --> CA["@coderooz/create-app"]
    CA --> CORE["@coderooz/core"]
    CA --> PUB["create-app/public (bundle)"]
    CORE --> FS["Filesystem"]
    CA --> PROC["npm / Expo child processes"]
    SCRIPTS["scripts/*.js"] --> PUB
    SCRIPTS --> GEN["screens.generated.tsx"]
    GEN --> APP["AppNavigation"]
    FEAT["packages/feature-*"] --> PUB
    APP --> SCREENS["src/screens/*Screen.tsx"]
```

**Dependency rule:** `cli → create-app → core`. No cycles. Feature packages are data
(`coderooz.json` + `template/`), never imported at runtime.

---

## 2. CLI (`@coderooz/cli`)

| Aspect | Detail |
|--------|--------|
| **Purpose** | User-facing command dispatch |
| **Inputs** | `process.argv`, cwd, flags (`--with`, `--template`, `--mode`, `--project-dir`) |
| **Outputs** | Side effects on filesystem, console output, exit codes |
| **Depends on** | `@coderooz/create-app`, `@coderooz/core` (types), `commander` |
| **Depended on by** | End users (npx) |
| **Failure** | Throws → `index.ts` catch prints `Error: <message>` and exits 1 |

| Command | Delegates to | Source |
|---------|--------------|--------|
| `create` | `validateAppName` → `scaffoldBase` → `weaveFeatures` → `runPostInstall` → `printNextSteps` | `packages/cli/src/commands/create.ts:26-69` |
| `add` | feature validation → `weaveFeatures` | `packages/cli/src/commands/add.ts:8-43` |
| `update` | mode validation → `updateTemplate` | `packages/cli/src/commands/update.ts:11-26` |
| `list` | `resolveFeaturesDir` + `listAvailableFeatures` | `packages/cli/src/commands/list.ts` |

---

## 3. `@coderooz/create-app`

### 3.1 `scaffoldBase`

| Aspect | Detail |
|--------|--------|
| **Inputs** | `{ appName, template?, directory? }` |
| **Outputs** | Absolute `appDir` string |
| **Depends on** | `resolveTemplateDir`, `readTemplateFilesList`, `reconcileTemplate`, `npx create-expo-app` |
| **Failure** | Non-empty target dir; empty `files` list; `create-expo-app` non-zero exit |
| **Source** | `packages/create-app/src/scaffold.ts:82-142` |

### 3.2 `weaveFeatures`

| Aspect | Detail |
|--------|--------|
| **Inputs** | `{ projectDir, features: string[], featuresDir }` |
| **Outputs** | `void` (side effects + console) |
| **Depends on** | `loadManifest`, `checkConflicts`, `weaveFeature`, filesystem |
| **Failure** | Missing `featuresDir`; unknown feature; circular `requires`; unresolved requirement; declared conflict |
| **Source** | `packages/create-app/src/weave.ts:11-119` |

### 3.3 `runPostInstall`

| Aspect | Detail |
|--------|--------|
| **Inputs** | `projectDir` |
| **Outputs** | `void` |
| **Depends on** | `npm`, `npx expo install --fix`, `scripts/generate-navigation.js` |
| **Failure** | Any child process non-zero → throws (no rollback) |
| **Source** | `packages/create-app/src/install.ts:5-27` |

### 3.4 `updateTemplate`

| Aspect | Detail |
|--------|--------|
| **Inputs** | `{ projectDir, mode, templateDir?, skipPaths? }` |
| **Outputs** | `ReconcileResult` (counts + per-file actions) |
| **Depends on** | `resolveTemplateDir`, `readTemplateFilesList`, `reconcileTemplate` |
| **Failure** | Missing template dir; empty `files` list; per-file failures counted, not thrown |
| **Source** | `packages/create-app/src/update.ts:21-58` |

### 3.5 Resolvers

| Module | Resolution order | Failure |
|--------|------------------|---------|
| `templateResolver.ts` | bundled `public/template` → walk-up to package root → `require.resolve('expo-template-coderooz/package.json')` | Throws "Could not locate template" |
| `features.ts` | bundled `public/features` → walk-up to `packages/` with `feature-*` | Throws "Could not locate feature packages" |

---

## 4. `@coderooz/core`

### 4.1 Manifest (`manifest.ts`)

| Aspect | Detail |
|--------|--------|
| **Inputs** | `coderooz.json` path or parsed object |
| **Outputs** | `FeatureManifest` |
| **Contract** | `name`, `version`, `description` required; hooks/deps/requires optional |
| **Failure** | Missing file → "No coderooz.json found"; Zod parse error |
| **Source** | `packages/core/src/manifest.ts:59-83` |

### 4.2 Merge (`merge.ts`)

| Aspect | Detail |
|--------|--------|
| **Inputs** | Target/source objects, array strategy (`replace` / `concat` / `unique`) |
| **Outputs** | New merged object (no mutation) |
| **Guarantees** | Drops `__proto__`, `prototype`, `constructor`; cycle-safe via `WeakSet` |
| **Failure** | Missing config file → warn + skip; unsafe keys → warn + skip; version conflict → warn + keep existing |
| **Source** | `packages/core/src/merge.ts:12-175` |

### 4.3 File copy (`files.ts`)

| Aspect | Detail |
|--------|--------|
| **Inputs** | `templateDir`, `targetDir` |
| **Outputs** | Number of files copied |
| **Behavior** | Recursive; creates directories; non-directory source → `0` |
| **Source** | `packages/core/src/files.ts:4-32` |

### 4.4 Dependencies (`deps.ts`)

| Aspect | Detail |
|--------|--------|
| **Inputs** | `projectDir`, deps, devDeps |
| **Outputs** | `{ depsAdded, devDepsAdded }` |
| **Behavior** | Reads `package.json`, merges, rewrites (2-space JSON + newline) |
| **Source** | `packages/core/src/deps.ts:5-28` |

### 4.5 Hook engine (`hooks.ts`)

| Aspect | Detail |
|--------|--------|
| **Inputs** | `FeatureManifest`, `{ projectDir, featuresDir }` |
| **Outputs** | `WeaveResult { feature, filesCopied, depsAdded, hooksExecuted }` |
| **Order** | deps → env → config → files → app-json → providers |
| **Not executed** | `services`, `assets`, `post-install` |
| **Failure** | Propagates (no per-hook isolation) |
| **Source** | `packages/core/src/hooks.ts:13-62` |

### 4.6 Reconcile (`reconcile.ts`)

| Aspect | Detail |
|--------|--------|
| **Inputs** | `{ templateDir, projectDir, mode, templateFiles, skipPaths?, backupDir? }` |
| **Outputs** | `ReconcileResult` with per-file `FileAction[]` |
| **Guarantees** | Identity keys preserved; plugins unique-merged; unsafe JSON skipped |
| **Failure** | Per-file errors recorded as `failed` with message; does not abort run |
| **Source** | `packages/core/src/reconcile.ts:112-186` |

---

## 5. Scripts

| Script | Inputs | Outputs | Consumers |
|--------|--------|---------|-----------|
| `generate-navigation.js` | `src/screens/**`, `navigation.config.json` | `src/navigation/screens.generated.tsx` | `AppNavigation`, pre-hooks, post-install |
| `bundle-assets.js` | root `files`, `packages/feature-*` | `packages/create-app/public/{template,features}` | `scaffoldBase`, `weaveFeatures` |
| `validate-features.js` | `packages/feature-*` | exit code + console | `build:all` |
| `build-example.js` | template + `scripts/showcase-overlay` | `examples/showcase/` | docs/showcase |
| `template-scripts.cjs` | script name, presence of `packages/` | delegated run or guarded no-op | npm scripts in monorepo and standalone apps |

---

## 6. Runtime App

| Component | Receives | Provides | Depends on |
|-----------|----------|----------|------------|
| `App.tsx` | Expo root | Notification permission request, provider tree | `AppProvider`, `OnBoardingContainer`, `expo-notifications` |
| `AppProvider` | `children` | Suspense + theme + user + navigation container | `ThemeProvider`, `UserProvider`, `Loading` |
| `UserProvider` | `children` | `userData`, `isFirstLaunch`, `isAuthenticated`, setters | React state only |
| `ThemeProvider` | `children` | `theme`, `setTheme`, `toggleTheme` (no-op) | React state only |
| `OnBoardingContainer` | — | Splash or Auth stack | `storage`, `UserContext` |
| `AuthNavigation` | — | Auth or App stack | `UserContext` |
| `AppNavigation` | — | Stack of `appScreens` | `screens.generated`, `Header` |
| `screens.generated.tsx` | — | `appScreens[]` | Every `*Screen.tsx` |
| `storage.ts` | key/value | JSON get/set | AsyncStorage |

**Interaction rule:** screens never import `AppNavigation`; navigation is injected via
React Navigation props. The only cross-screen coupling is `navigate("<Route>")` by name.

---

## 7. Feature Packages

| Aspect | Contract |
|--------|----------|
| **Inputs** | None at runtime (not imported) |
| **Outputs** | Files, dependency entries, env vars, config patches, app.json plugins, provider wrappers |
| **Manifest** | `coderooz.json` validated by `core/manifest.ts` |
| **Template** | `template/**` copied verbatim into the app |
| **Constraints** | Must not declare `@coderooz/feature-*` in `dependencies`; use `requires` |
| **Validation** | `scripts/validate-features.js` |

### Feature to app surface

Paths are **app-relative** (`src/...` after weaving); each source lives under
`packages/feature-<name>/template/` in this repository.

| Feature | Adds to app | Hooks used |
|---------|-------------|-----------|
| `api` | `src/config`, `src/lib/api`, hooks, demo screen | env, config |
| `auth` | `src/services/auth` | env |
| `biometrics` | `src/services/biometrics` | env |
| `camera` | `src/services/camera` | env, config, app-json |
| `clerk` | `src/components/auth`, `src/context`, `src/hooks`, `src/services/clerk` | env |
| `components` | `src/components/{interactions,layout,states,ui}` | — |
| `design-system` | `src/context/ThemeProvider`, `src/hooks/useTheme`, `src/primitives`, `src/theme` | — |
| `dynamic-pages` | `src/components/dynamic`, `src/context/PageEngineProvider`, `src/hooks`, `src/services/page-engine`, `src/templates` | — |
| `icons` | `src/services/icons` | env |
| `message` | `src/services/message` | env |
| `notifs` | `src/services/notifications` | env |
| `pages` | nothing (env only) | env |
| `sqlite` | `src/services/db` | env, config, app-json |

---

## 8. External Boundaries

| Boundary | Caller | Contract | Failure mode |
|----------|--------|----------|--------------|
| npm registry | `create-expo-app`, `npm install` | package resolution | network/registry error aborts install |
| GitHub Packages | `npm install @coderooz/*` | auth via `.npmrc` + token | 401/404 without token |
| Expo CLI | `expo install --fix`, `expo start` | SDK alignment | non-zero exit |
| Expo push service | `App.tsx` | permission + token | permission denied → early return |
| Consumer API | feature-api client | HTTP + auth token | surfaced by `errors.ts` |
| GitHub Actions | repository events | workflow YAML | job failure reported in Actions |
