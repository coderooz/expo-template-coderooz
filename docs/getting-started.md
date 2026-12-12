# Getting Started

## Quick Start

### Using the Template

```bash
npx create-expo-app my-app --template expo-template-coderooz
cd my-app
npm start
```

> **Note (tested):** Using the GitHub URL
> (`--template https://github.com/coderooz/expo-template-coderooz`) copies the **entire
> monorepo** (`packages/`, `docs/`, `examples/`) into your project. Use the npm template
> above to scaffold a clean application.

### Using the CLI for features (not yet published)

The Coderooz CLI is the intended way to scaffold with feature packages, but it is
**not published to npm yet**. The command below is planned:

```bash
npx @coderooz/cli create my-app --with sqlite,camera,notifs,api   # ⏳ planned
cd my-app
npm start
```

## Project Structure

The template follows a clean, scalable structure:

```
src/
├── components/     # Reusable UI components
├── context/        # React context providers (Alert, App, Theme, Toast, User)
├── hooks/          # Custom hooks
├── lib/            # Utilities
├── navigation/     # Route configs + screens.generated.tsx (auto)
├── screens/        # Screen components
└── services/       # API / DB / Notifications (populated by feature packages)
```

## Adding a Screen

Create `src/screens/<Name>Screen.tsx` with a default export — it is registered in the
App stack automatically, with no navigation edits. The route is the file name minus
`Screen` (`ProfileScreen.tsx` → `Profile`). `npm run nav:sync` regenerates the routes;
the `prestart` hook runs it before `npm start`. See [Navigation](navigation.md).

## Adding Features

> ⏳ **CLI not yet published.** The commands below describe the intended interface and
> will work once `@coderooz/cli` ships to npm.

```bash
cd my-app
npx @coderooz/cli add camera,notifs,api     # ⏳ planned — comma-separated
npx @coderooz/cli list                      # ⏳ planned — see available features
npx @coderooz/cli update                    # ⏳ planned — sync missing template files
```

Selecting a feature pulls in its dependencies automatically. For example,
`dynamic-pages` also installs `design-system`, `components`, and `sqlite`.

## Monorepo Development

If you want to contribute to the template itself:

```bash
git clone https://github.com/coderooz/expo-template-coderooz
cd expo-template-coderooz
npm install
npm run build         # Build workspace packages
npm run build:all     # Validate all feature packages
npm test              # Run unit tests
npm run lint          # ESLint
npm run typecheck     # TypeScript check
```

## Environment Setup

- Node.js 20+ (see `.nvmrc`)
- Android Studio for Android development
- Xcode for iOS development (macOS only)
- Expo Go or Dev Client for testing

## AI Governance

Every scaffolded project includes an AI-agent governance layer:

- `LLM.txt` — single-context entry point for AI agents building with the template
- `AGENTS.md` — project identity, structure, conventions, workflows
- `GOVERNANCE.md` — enforceable rules (reports, naming, validation, hygiene, security)
- `opencode.jsonc` — OpenCode config that loads these as instructions

These files ship as part of the template. See [AI Governance](ai-governance) for details,
and the [Showcase](showcase) for a full-featured example app.
