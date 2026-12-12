# Coderooz — Expo Template

<p align="center">
  <img src=".github/assets/banner.svg" alt="Coderooz — Expo Template" width="100%" />
</p>

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Expo](https://img.shields.io/badge/Expo-Managed-orange.svg)](https://expo.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-%233178C6.svg?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![NativeWind](https://img.shields.io/badge/NativeWind-Tailwind-informational)](https://www.nativewind.dev/)

A production-ready Expo starter with TypeScript, NativeWind (Tailwind CSS), navigation, and a composable feature-package system — crafted for teams and solo developers building real apps fast.

---

## ✨ Features

| Category | Tech |
|----------|------|
| Framework | Expo (Managed Workflow) |
| Language | TypeScript (strict) |
| UI | NativeWind (Tailwind CSS) + Prettier plugin |
| Navigation | Stack + Drawer + Bottom Tabs — screens auto-register from `src/screens/` |
| Storage | SQLite via `@coderooz/feature-sqlite` |
| Notifications | Push + local via `@coderooz/feature-notifs` |
| Updates | Expo OTA Updates |
| Monorepo | npm workspaces with composable feature packages |
| CLI | Scaffolding with `@coderooz/cli` (create / add / list / update) — ⏳ not yet on npm |

> **Package status:** Only **`expo-template-coderooz`** is published to npm today
> (latest **v1.0.3**). The scoped `@coderooz/*` packages (`cli`, `create-app`, `core`,
> `feature-*`) are **in development**; they will be distributed via
> **GitHub Packages** (`npm.pkg.github.com`), not npmjs — see
> [Registry & Authentication](docs/cli-commands.md#registry--authentication-github-packages).

---

## 🚀 Quick Start

### Use the template (works today)

```bash
# From npm (published base template — v1.0.3)
npx create-expo-app my-app --template expo-template-coderooz
cd my-app
npm start
```

> **Note (tested):** Using the GitHub URL as a template
> (`--template https://github.com/coderooz/expo-template-coderooz`) copies the **entire
> monorepo** (`packages/`, `docs/`, `examples/`, `.workspace/`, `scripts/`) into your
> project. Use the npm template above to scaffold a clean application; use the GitHub
> clone only when working on the template itself.

### Choose your features — CLI (not yet published)

The Coderooz CLI is the intended way to scaffold with composable feature packages, but
it is **not published to npm yet**. These commands will work once `@coderooz/cli` ships;
until then, use the template directly above or build the CLI from the monorepo.

```bash
npx @coderooz/cli create my-app --with sqlite,camera,notifs   # ⏳ planned
cd my-app
npm start
```

### Add features or update an existing project — CLI (not yet published)

```bash
cd my-app
npx @coderooz/cli add camera,notifs      # ⏳ planned — comma-separated works too
npx @coderooz/cli update                 # ⏳ planned — add missing template files
npx @coderooz/cli update --mode replace  # ⏳ planned — overwrite everything
npx @coderooz/cli update --mode update   # ⏳ planned — smart-merge configs (preserves app identity + feature plugins)
npx @coderooz/cli list                   # ⏳ planned — list available features
```

---

## 📁 Project Structure

```
.
├── packages/
│   ├── core/              # Types, manifest validation, config merge, hooks engine
│   ├── create-app/        # Scaffold + weave orchestration
│   ├── cli/               # Commander-based CLI
│   └── feature-*/         # 13 composable feature packages
├── docs/                  # Jekyll documentation site (GitHub Pages)
├── scripts/               # Build + release validation tooling
├── .github/               # CI/CD, issue templates, community files
├── App.tsx                # Template app entry
└── src/
    ├── components/        # Reusable UI components
    ├── context/           # React context providers
    ├── hooks/             # Custom hooks
    ├── lib/               # Utilities
    ├── navigation/        # Route configs + screens.generated.tsx (auto)
    ├── screens/           # Screen components
    └── services/          # API / DB / Notifications (populated by features)
```

---

## 🧭 Auto-Registered Screens

No manual navigation wiring. Drop a screen in and it appears in the App stack:

```tsx
// src/screens/ProfileScreen.tsx
export default function ProfileScreen() {
  return <View />;
}
```

- **Route name** = file name minus `Screen` (`SettingsScreen.tsx` → route `Settings`)
- **Header title** = camelCase split into words (`ThemeDemo` → "Theme Demo")
- `src/navigation/AppNavigation.tsx` renders `appScreens` from the generated
  `src/navigation/screens.generated.tsx` — never edit that file by hand.

```bash
npm run nav:sync   # regenerate manually
npm start          # prestart hook regenerates automatically
```

The `prestart` / `preandroid` / `preios` / `preweb` hooks keep routes in sync before
every dev server start or native build. Extras:

- Opt a screen out with a `// @nav-ignore` comment.
- Add a root `navigation.config.json` for ignores/titles:
  `{ "ignore": ["FooScreen"], "titles": { "Home": "Dashboard" } }`.
- `SplashScreen` / `AuthScreen` are ignored by default (they belong to the
  Onboarding/Auth stacks).

---

## 🧩 Feature Packages (13)

| Feature | Package | Requires | Provides |
|---------|---------|----------|----------|
| API | `@coderooz/feature-api` | — | api-client, networking, connectivity, error-handling, request-utils |
| Auth | `@coderooz/feature-auth` | — | token mgmt, sessions |
| Biometrics | `@coderooz/feature-biometrics` | — | fingerprint / Face ID |
| Camera | `@coderooz/feature-camera` | — | capture, picker, permissions |
| Clerk | `@coderooz/feature-clerk` | — | sign-in/up, OAuth, profile |
| Components | `@coderooz/feature-components` | design-system | UI, states, layouts |
| Design System | `@coderooz/feature-design-system` | — | theme, primitives |
| Dynamic Pages | `@coderooz/feature-dynamic-pages` | design-system, components, sqlite | page-engine, screens |
| Icons | `@coderooz/feature-icons` | — | typed icons |
| Messages | `@coderooz/feature-message` | — | SMS, OTP, phone validation |
| Notifications | `@coderooz/feature-notifs` | — | push, local, channels |
| Pages | `@coderooz/feature-pages` | — | App identity env vars (screens About/Licenses/Policies ship in the base template) |
| SQLite | `@coderooz/feature-sqlite` | — | migrations, typed queries |

Each feature is a `coderooz.json` manifest + `template/` directory that gets woven into your project — copying files, merging configs, installing dependencies, and running hooks. Dependencies declared in `requires` are pulled in automatically: selecting `dynamic-pages` also installs `design-system`, `components`, and `sqlite`.

---

## 🛠️ Monorepo Development (Contributors)

```bash
git clone https://github.com/coderooz/expo-template-coderooz
cd expo-template-coderooz
npm install
npm run build          # Build core, create-app, cli
npm run build:all      # Validate all 13 feature packages
npm test               # Unit tests (core, design-system, dynamic-pages)
npm run lint           # ESLint via expo
npm run typecheck      # TypeScript --noEmit
```

### Before pushing

```bash
npm run lint
npm run typecheck
npm test
npm run build:all
```

---

## 🗺️ Roadmap

| Status | Item |
|--------|------|
| ✔️ | Base TypeScript + NativeWind |
| ✔️ | Drawer/stack/tab navigation |
| ✔️ | Auto-registered screens (`npm run nav:sync` + pre-start hooks) |
| ✔️ | 13 composable feature packages |
| ✔️ | Interactive CLI (create, add, list, update) |
| ✔️ | `expo-template-coderooz` published to npm |
| ⏳ | Publish CLI + feature packages to npm |
| ✔️ | Example showcase app (`examples/showcase`) |
| ✔️ | CI: lint, typecheck, test, build on every PR |
| 🔜 | CI: Expo Doctor checks |
| 🔜 | shadcn/ui-style preset system |

---

## 📚 References & Documentation

| Resource | Link |
|----------|------|
| Project docs | https://coderooz.github.io/expo-template-coderooz/ |
| Expo docs | https://docs.expo.dev |
| NativeWind | https://www.nativewind.dev |
| React Navigation | https://reactnavigation.org |
| Expo SQLite | https://docs.expo.dev/versions/latest/sdk/sqlite |
| Expo Notifications | https://docs.expo.dev/versions/latest/sdk/notifications |

---

## 🙋 Support

- ⭐ Star the repository
- 🗣️ Share with other Expo developers
- 🤝 Contribute features and fixes

Discussions, feature requests & issues: https://github.com/coderooz/expo-template-coderooz/issues

---

## 👤 Author

**Coderooz (Ranit Saha)**
- GitHub: https://github.com/coderooz
- Website: https://coderooz.in
- Email: contact@coderooz.in

---

## 📜 License

MIT © Coderooz
