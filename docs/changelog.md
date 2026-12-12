# Changelog

## Unreleased

### Added
- **Standard info screens in the base template** — About, Licenses and Policies
  (`src/screens/pages/`) auto-register in the App stack and are linked from the
  rebuilt basic **Settings** screen (app info, info links, clear-app-data with
  confirmation). `@coderooz/feature-pages` is now app-identity env vars only
- GitHub Packages registry configuration for the scoped `@coderooz/*` packages —
  root `.npmrc` scope mapping, `publishConfig.registry` in every package, and a
  `publish-packages.yml` workflow; the unscoped template stays on npmjs.org
- `docs/cli-commands.md` — Registry & Authentication (GitHub Packages) section
- **Auto-registered screens** — create `src/screens/<Name>Screen.tsx` and the route is
  wired automatically. `scripts/generate-navigation.js` writes
  `src/navigation/screens.generated.tsx`; `npm run nav:sync` and the
  `prestart`/`preandroid`/`preios`/`preweb` hooks keep it in sync. Supports a
  `// @nav-ignore` opt-out and an optional `navigation.config.json`
- `docs/navigation.md` — navigation guide (added to the docs nav)
- `@coderooz/feature-api` — online API / server connection feature package:
  unified Axios client, environment-driven config, normalized error handling,
  auth extension point, connectivity detection, request utilities, data-fetching
  hooks, and a JSONPlaceholder-backed demo screen
- `docs/api-integration.md` rewritten as the full API integration guide

### Changed
- Upgraded the template and all 13 feature packages to **Expo SDK 57** (React 19.2,
  React Native 0.86, TypeScript 6, Reanimated 4, NativeWind 4.2)
- `.nvmrc` bumped to Node 24; `app.json` version aligned to 1.2.0
- Renamed `SettingScreen.tsx` → `SettingsScreen.tsx` for the `<Name>Screen.tsx` convention
- CLI scaffolds the base app from the bundled template so it always matches the feature set

### Fixed
- TypeScript 6 fixes (no `baseUrl`, `./`-prefixed `paths`, `*.css` module declaration)
- `feature-clerk` error narrowing, `useAuth` hook, and case-sensitive form filenames
- `feature-message` returns the `expo-sms` `SMSResponse` object (SDK 57 API shape)

## 1.0.4

### Added
- GOVERNANCE.md — enforceable AI-agent rulebook (reports, naming, validation, hygiene, security)
- AGENTS.md expanded to cover all 12 feature packages, showcase, docs, and governance
- LLM.txt — single-context AI entry point for building projects with the template
- AI Governance + Showcase + Branching Strategy documentation pages
- GOVERNANCE.md + LLM.txt ship in the published template (`package.json` `files`)
- Branching strategy implemented: `examples/*.json` example configs, generalized
  `scripts/build-example.js` (`--config <path>`), `.github/workflows/examples-sync.yml`,
  release/publish triggers on `main` + `vN.x`

### Changed
- opencode.jsonc now loads AGENTS.md + GOVERNANCE.md + LLM.txt as instructions
- docs navigation updated (AI Governance, Showcase, Branching Strategy)
- Standalone-safe npm scripts: `test`, `build`, `build:all` delegate to internal
  `:mono` variants in the monorepo and degrade gracefully in scaffolded apps
  (fixes `No workspaces found` failures). Powered by shipped `scripts/template-scripts.cjs`
- `workspaces` simplified to a single `packages/*` glob
- `app.json` version aligned to `1.0.4`

## 1.0.3

### Added
- AGENTS.md with project context and local docs reference
- opencode.jsonc project-level OpenCode config
- .prettierrc with Tailwind plugin
- .editorconfig for consistent IDE settings
- .nvmrc for Node version pinning
- .env.example for environment variables
- Root-level CHANGELOG.md
- Vitest test suite (22 tests) for core modules
- Workspace build scripts (`npm run build`, `npm test`)

### Changed
- README.md documentation improvements
- Migrated to npm workspaces monorepo
- Standardized gitignore at root level

## 1.0.2

### Added
- GitHub Pages documentation site (Jekyll)
- CI/CD workflows (lint, typecheck, test, build)
- CODEOWNERS, dependabot, FUNDING.yml
- Issue templates (bug report, feature request)
- PR template
- SECURITY.md and CODE_OF_CONDUCT.md

## 1.0.1

### Added
- Base TypeScript + NativeWind setup
- Drawer/stack/tab navigation scaffold
- Context providers (Alert, App, Theme, Toast, User)
- SQLite and notifications dependencies
- EAS build profiles (dev, preview, production)
- ESLint flat config

## 1.0.0 — Initial Release

- Initial project scaffold
- Expo managed workflow
- TypeScript strict mode
- NativeWind v4 + Tailwind CSS
- Basic file structure (components, screens, hooks, context, lib)
