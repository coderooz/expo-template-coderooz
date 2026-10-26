# Diagrams — expo-template-coderooz

All diagrams use **stable node IDs**. IDs must not be renumbered; add new nodes with the
next free number in their prefix.

| Prefix | Flow |
|--------|------|
| `CLI` | CLI command dispatch |
| `SC` | `scaffoldBase` |
| `WV` | Feature weaving |
| `HK` | Hook engine |
| `NAV` | Navigation generation |
| `BOOT` | Runtime boot |
| `UPD` | Update / reconcile |
| `BND` | Asset bundling |
| `VAL` | Feature validation |
| `ST` | Launch/auth state |

---

## D1 — CLI `create` dispatch

```mermaid
flowchart TD
    CLI01["coderooz create app-name"] --> CLI02["Parse flags: --with, --template"]
    CLI02 --> CLI03{"App name valid?"}
    CLI03 -- "no" --> CLI04["Throw error; exit 1"]
    CLI03 -- "yes" --> CLI05{"Features requested?"}
    CLI05 -- "no" --> SC01["scaffoldBase"]
    CLI05 -- "yes" --> CLI06["resolveFeaturesDir + listAvailableFeatures"]
    CLI06 --> CLI07{"All features known?"}
    CLI07 -- "no" --> CLI08["Throw: Unknown feature(s)"]
    CLI07 -- "yes" --> SC01
    SC01 --> CLI09{"Features requested?"}
    CLI09 -- "yes" --> WV01["weaveFeatures"]
    CLI09 -- "no" --> CLI10["runPostInstall"]
    WV01 --> CLI10
    CLI10 --> CLI11["printNextSteps"]
    CLI11 --> CLI12["Done"]
```

Source: `packages/cli/src/commands/create.ts:26-69`

---

## D2 — `scaffoldBase` decision path

```mermaid
flowchart TD
    SC01["scaffoldBase options"] --> SC02["appDir = targetDir / appName"]
    SC02 --> SC03{"appDir exists and non-empty?"}
    SC03 -- "yes" --> SC04["Throw: directory not empty"]
    SC03 -- "no" --> SC05{"--template provided?"}
    SC05 -- "yes" --> SC06["npx create-expo-app --template"]
    SC06 --> SC07["Return appDir"]
    SC05 -- "no" --> SC08["resolveTemplateDir: bundled, monorepo walk, require.resolve"]
    SC08 --> SC09["readTemplateFilesList from package.json files"]
    SC09 --> SC10{"List empty?"}
    SC10 -- "yes" --> SC11["Throw: no template files listed"]
    SC10 -- "no" --> SC12["Prepend package.json"]
    SC12 --> SC13["reconcileTemplate mode add-missing"]
    SC13 --> SC14["applyAppIdentity: package.json name, app.json name+slug"]
    SC14 --> SC15["ensureGitignore"]
    SC15 --> SC07
```

Source: `packages/create-app/src/scaffold.ts:82-142`

---

## D3 — Feature weaving pipeline

```mermaid
flowchart TD
    WV01["weaveFeatures features"] --> WV02{"featuresDir exists?"}
    WV02 -- "no" --> WV03["Throw: features directory not found"]
    WV02 -- "yes" --> WV04["Enumerate dirs containing coderooz.json"]
    WV04 --> WV05["Resolve each requested name"]
    WV05 --> WV06{"Resolved?"}
    WV06 -- "no" --> WV07["Throw: feature not found"]
    WV06 -- "yes" --> WV08["loadManifest + Zod validation"]
    WV08 --> WV09["expandRequires DFS"]
    WV09 --> WV10{"Cycle detected?"}
    WV10 -- "yes" --> WV11["Throw: circular dependency"]
    WV10 -- "no" --> WV12{"Missing requirement?"}
    WV12 -- "yes" --> WV13["Throw: requirement not found"]
    WV12 -- "no" --> WV14["checkConflicts"]
    WV14 --> WV15{"Conflict?"}
    WV15 -- "yes" --> WV16["Throw: feature conflict"]
    WV15 -- "no" --> WV17["weaveFeature per feature in topological order"]
    WV17 --> WV18["Log files copied + deps added + hooks"]
```

Source: `packages/create-app/src/weave.ts:11-119`

---

## D4 — Hook engine order

```mermaid
flowchart TD
    HK01["weaveFeature manifest"] --> HK02["installFeatureDependencies"]
    HK02 --> HK03["merge dependencies into package.json"]
    HK03 --> HK04{"hooks.env?"}
    HK04 -- "yes" --> HK05["appendEnvFile to .env.example"]
    HK04 -- "no" --> HK06
    HK05 --> HK06{"hooks.config?"}
    HK06 -- "yes" --> HK07["applyConfigUpdates: merge, set, plugin"]
    HK06 -- "no" --> HK08
    HK07 --> HK08["copyTemplateFiles feature template to project"]
    HK08 --> HK09{"hooks.app-json?"}
    HK09 -- "yes" --> HK10["applyAppJsonPlugins dedupe"]
    HK09 -- "no" --> HK11
    HK10 --> HK11{"hooks.providers?"}
    HK11 -- "yes" --> HK12["generateRegistrationCode wraps App.tsx"]
    HK11 -- "no" --> HK13
    HK12 --> HK13["Return WeaveResult"]
    HK14["Declared but NOT executed: services, assets, post-install"] -.-> HK13
```

Source: `packages/core/src/hooks.ts:13-62`

---

## D5 — Navigation generation

```mermaid
flowchart TD
    NAV01["nav:sync"] --> NAV02{"src/screens exists?"}
    NAV02 -- "no" --> NAV03["Warn and exit 0"]
    NAV02 -- "yes" --> NAV04["readConfig navigation.config.json"]
    NAV04 --> NAV05{"Config valid JSON?"}
    NAV05 -- "no" --> NAV06["Warn; use defaults"]
    NAV05 -- "yes" --> NAV07["Collect *Screen.tsx recursively"]
    NAV06 --> NAV07
    NAV07 --> NAV08["For each file: route = filename minus Screen"]
    NAV08 --> NAV09{"Ignored? default, config, @nav-ignore, empty"}
    NAV09 -- "yes" --> NAV14["Skip"]
    NAV09 -- "no" --> NAV10{"Duplicate route?"}
    NAV10 -- "yes" --> NAV15["Warn and skip"]
    NAV10 -- "no" --> NAV11["Build import path + unique identifier + title"]
    NAV11 --> NAV12["Sort by route and render"]
    NAV12 --> NAV13{"Content changed?"}
    NAV13 -- "no" --> NAV16["Log up to date"]
    NAV13 -- "yes" --> NAV17["Write screens.generated.tsx"]
```

Source: `scripts/generate-navigation.js:176-201`

---

## D6 — Runtime boot

```mermaid
flowchart TD
    BOOT01["index.ts"] --> BOOT02["App.tsx"]
    BOOT02 --> BOOT03["useEffect: request notification permission"]
    BOOT03 --> BOOT04["AppProvider"]
    BOOT04 --> BOOT05["Suspense fallback Loading"]
    BOOT05 --> BOOT06["ThemeProvider"]
    BOOT06 --> BOOT07["UserProvider"]
    BOOT07 --> BOOT08["NavigationContainer"]
    BOOT08 --> BOOT09["OnBoardingContainer"]
    BOOT09 --> BOOT10{"hasLaunched in AsyncStorage?"}
    BOOT10 -- "null" --> BOOT11["SplashScreen"]
    BOOT10 -- "set" --> BOOT12["AuthNavigation"]
    BOOT11 --> BOOT12
    BOOT12 --> BOOT13{"isAuthenticated"}
    BOOT13 -- "no" --> BOOT14["AuthScreen"]
    BOOT13 -- "yes" --> BOOT15["AppNavigation"]
    BOOT15 --> BOOT16["appScreens mapped to Stack.Screen"]
```

Source: `App.tsx:15-31`, `src/context/AppProvider.tsx:19-30`,
`src/navigation/OnBoardingNavigation.tsx:30-51`, `src/navigation/AuthNavigation.tsx:20-35`,
`src/navigation/AppNavigation.tsx:30-46`

---

## D7 — Launch / auth state

```mermaid
stateDiagram-v2
    [*] --> Boot
    Boot --> FirstLaunch: hasLaunched is null
    Boot --> AuthGate: hasLaunched is set
    FirstLaunch --> AuthGate: Splash continue writes hasLaunched
    AuthGate --> AuthScreen: userData undefined
    AuthGate --> AppStack: userData present
    AuthScreen --> AppStack: setUserData called
    AppStack --> [*]
```

Source: `src/screens/SplashScreen.tsx:19-22`, `src/context/UserProvider.tsx:51-73`

---

## D8 — Update / reconcile

```mermaid
flowchart TD
    UPD01["coderooz update --mode M"] --> UPD02{"Mode in VALID_MODES?"}
    UPD02 -- "no" --> UPD03["Error; exit 1"]
    UPD02 -- "yes" --> UPD04["updateTemplate projectDir mode"]
    UPD04 --> UPD05{"Template dir exists?"}
    UPD05 -- "no" --> UPD06["Throw: template directory not found"]
    UPD05 -- "yes" --> UPD07["readTemplateFilesList"]
    UPD07 --> UPD08{"List empty?"}
    UPD08 -- "yes" --> UPD09["Throw: no template files listed"]
    UPD08 -- "no" --> UPD10["reconcileTemplate with skipPaths"]
    UPD10 --> UPD11{"Per file: skipped?"}
    UPD11 -- "yes" --> UPD12["count skipped"]
    UPD11 -- "no" --> UPD13{"mode add-missing and exists?"}
    UPD13 -- "yes" --> UPD14["count unchanged"]
    UPD13 -- "no" --> UPD15{"mode update and mergeable config?"}
    UPD15 -- "yes" --> UPD16["mergeConfigUpdates; count merged"]
    UPD15 -- "no" --> UPD17["copyFileSync; count added or replaced"]
    UPD12 --> UPD18["Return counts; print summary"]
    UPD14 --> UPD18
    UPD16 --> UPD18
    UPD17 --> UPD18
```

Source: `packages/create-app/src/update.ts:21-58`, `packages/core/src/reconcile.ts:112-186`

---

## D9 — Asset bundling

```mermaid
flowchart TD
    BND01["npm run build"] --> BND02["Build core, create-app, cli"]
    BND02 --> BND03["bundle-assets.js"]
    BND03 --> BND04["Read root package.json files"]
    BND04 --> BND05["Clean public/template"]
    BND05 --> BND06["Copy package.json + listed files"]
    BND06 --> BND07["Clean public/features"]
    BND07 --> BND08["Copy packages/feature-*"]
    BND08 --> BND09["Print item and package counts"]
```

Source: `scripts/bundle-assets.js:48-96`

---

## D10 — Sequence: `create` with features

```mermaid
sequenceDiagram
    participant U as User
    participant CLI as CLI
    participant CA as create-app
    participant CO as core
    participant FS as Filesystem
    participant NPM as npm and Expo
    U->>CLI: create my-app --with sqlite
    CLI->>CLI: validateAppName
    CLI->>CA: resolveFeaturesDir and listAvailableFeatures
    CLI->>CA: scaffoldBase
    CA->>CO: readTemplateFilesList
    CA->>CO: reconcileTemplate add-missing
    CO->>FS: copy template files
    CA->>FS: applyAppIdentity and ensureGitignore
    CA-->>CLI: appDir
    CLI->>CA: weaveFeatures
    CA->>CO: loadManifest for each feature
    CO-->>CA: validated manifests
    CA->>CO: expandRequires and checkConflicts
    CA->>CO: weaveFeature per feature
    CO->>FS: merge deps, env, config, template files
    CA-->>CLI: weave complete
    CLI->>NPM: npm install
    CLI->>NPM: expo install --fix
    CLI->>FS: node scripts/generate-navigation.js
    CLI->>U: printNextSteps
```

Source: `packages/cli/src/commands/create.ts:26-69`,
`packages/create-app/src/{scaffold,weave,install}.ts`, `packages/core/src/{manifest,hooks}.ts`

---

## D11 — Feature validation

```mermaid
flowchart TD
    VAL01["validate-features.js"] --> VAL02["Enumerate packages/feature-*"]
    VAL02 --> VAL03["For each: required files present?"]
    VAL03 -- "no" --> VAL04["fail"]
    VAL03 -- "yes" --> VAL05["Parse coderooz.json"]
    VAL05 --> VAL06{"Required fields present?"}
    VAL06 -- "no" --> VAL04
    VAL06 -- "yes" --> VAL07["Check package name and version match"]
    VAL07 --> VAL08["Check files includes coderooz.json and template"]
    VAL08 --> VAL09{"template/ exists?"}
    VAL09 -- "no" --> VAL04
    VAL09 -- "yes" --> VAL10["Check requires resolve"]
    VAL10 --> VAL11["Check no feature deps in dependencies"]
    VAL11 --> VAL12{"Any failure?"}
    VAL12 -- "yes" --> VAL13["Exit 1"]
    VAL12 -- "no" --> VAL14["All valid"]
```

Source: `scripts/validate-features.js:21-140`
