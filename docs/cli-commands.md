# CLI Commands

> ⏳ **Status: not yet published.** The `@coderooz/cli` package is in development.
> The commands on this page describe the intended interface and will work once it ships.
> Until then, scaffold with `npx create-expo-app --template expo-template-coderooz`.

The Coderooz CLI provides commands to scaffold and extend Expo projects.

## Registry & Authentication (GitHub Packages)

The scoped `@coderooz/*` packages are published to **GitHub Packages**
(`npm.pkg.github.com`), not npmjs.org. The unscoped template
(`expo-template-coderooz`) remains on npmjs.org and needs no setup.

This repository already carries the required configuration:

- Root `.npmrc` — maps the `@coderooz` scope to GitHub Packages
- `publishConfig.registry` in every `@coderooz/*` `package.json`
- `.github/workflows/publish-packages.yml` — publishes `core`, `create-app`, `cli`
  with `GITHUB_TOKEN` (`packages: write` permission)

### One-time setup (consumers and local dev)

GitHub Packages requires a personal access token (classic) with the `read:packages`
scope. Add the token to your **user-level** `~/.npmrc` — never commit a token:

```ini
//npm.pkg.github.com/:_authToken=TOKEN
```

Or log in via the CLI (npm 9+ requires `--auth-type=legacy` for registry logins):

```sh
npm login --scope=@coderooz --auth-type=legacy --registry=https://npm.pkg.github.com
# Username: your GitHub username
# Password: the personal access token (classic)
```

The project `.npmrc` committed to this repository already routes `@coderooz/*`
requests to GitHub Packages, so no per-project registry config is needed inside
this monorepo. **Scaffolded apps don't need any of this** — features are woven in
as plain files and apps depend only on public npm packages.

### Publishing

Publishing is automated: run the **Publish Packages** workflow
(`.github/workflows/publish-packages.yml`) from the Actions tab. It publishes
`@coderooz/core`, `@coderooz/create-app`, and `@coderooz/cli` in dependency order
using `GITHUB_TOKEN`. Feature packages are not published — they ship inside the
CLI bundle (`packages/create-app/public/features`).

For a manual publish, authenticate with a personal access token (classic) with
`write:packages` scope and run:

```sh
npm publish -w packages/core
npm publish -w packages/create-app
npm publish -w packages/cli
```

## Installation

```sh
npm install -g @coderooz/cli
```

Or use directly:

```sh
npx @coderooz/cli <command>
```

## Commands

### `create`

Scaffold a new Expo project with optional features.

```sh
coderooz create <app-name> [options]
```

| Option | Description |
|--------|-------------|
| `--with <features>` | Comma-separated feature list (e.g., `sqlite,camera,notifs`) |
| `--template <name>` | Template name (defaults to `expo-template-coderooz`) |

Examples:

```sh
coderooz create my-app
coderooz create my-app --with sqlite
coderooz create my-app --with sqlite,camera,notifs,api
```

### `add`

Add one or more features to an existing project (comma-separated).

```sh
coderooz add <features> [options]
```

| Option | Description |
|--------|-------------|
| `-p, --project-dir <path>` | Project directory (defaults to current directory) |

Examples:

```sh
cd my-app
coderooz add camera
coderooz add camera,notifs,sqlite,api
coderooz add dynamic-pages    # also installs design-system, components, sqlite
```

### `list`

List all available features.

```sh
coderooz list
```

### `update`

Sync an existing project with the latest Coderooz template.

```sh
coderooz update [options]
```

| Option | Description |
|--------|-------------|
| `-m, --mode <mode>` | Reconciliation mode: `add-missing` (default), `replace`, or `update` |
| `-p, --project-dir <path>` | Project directory (defaults to current directory) |

**Modes:**

- `add-missing` — Only add files that don't exist in the project. Never overwrites.
- `replace` — Overwrite all template files, whether they exist or not.
- `update` — Smart-merge JSON configs (`package.json`, `app.json`, `tsconfig.json`), overwrite other files.

**`update` merge semantics (safe by design):**

- `package.json` — Only `dependencies` and `devDependencies` are merged from the
  template (new packages added, existing versions kept on conflict). Identity and
  structure — `name`, `version`, `private`, `main`, `scripts`, `workspaces`,
  `files`, `publishConfig`, etc. — are preserved as-is from the project.
- `app.json` — App identity (`name`, `version`, `slug`, `owner`) is preserved.
  `expo.plugins` are unioned so feature-woven plugins are never dropped.
- `tsconfig.json` — `compilerOptions` merge (template wins on conflicts);
  `include`/`exclude` arrays are unioned.

Examples:

```sh
coderooz update                                    # add missing files
coderooz update --mode replace                     # full reset
coderooz update --mode update                      # merge configs
coderooz update -p /path/to/project -m update      # specify project
```

## Available Features

| Feature | Package | Description |
|---------|---------|-------------|
| `api` | `@coderooz/feature-api` | Online API client, errors, connectivity, hooks |
| `auth` | `@coderooz/feature-auth` | Authentication with token management |
| `biometrics` | `@coderooz/feature-biometrics` | Fingerprint / Face ID auth |
| `camera` | `@coderooz/feature-camera` | Camera capture & image picker |
| `clerk` | `@coderooz/feature-clerk` | Clerk sign-in/up, OAuth, profile |
| `components` | `@coderooz/feature-components` | Reusable UI components (requires design-system) |
| `design-system` | `@coderooz/feature-design-system` | Tokens, themes, primitives |
| `dynamic-pages` | `@coderooz/feature-dynamic-pages` | Config-driven pages (requires design-system, components, sqlite) |
| `icons` | `@coderooz/feature-icons` | Typed icon system |
| `message` | `@coderooz/feature-message` | SMS, OTP, phone validation |
| `notifs` | `@coderooz/feature-notifs` | Push & local notifications |
| `pages` | `@coderooz/feature-pages` | About, Licenses, Policies screens |
| `sqlite` | `@coderooz/feature-sqlite` | SQLite database with migrations |

## Template Commands

When using the template directly (without the CLI):

| Command | Action |
|---------|--------|
| `npm start` | Start Expo dev server |
| `npm run android` | Run on Android |
| `npm run ios` | Run on iOS |
| `npm run web` | Run on web |
| `npm run lint` | Check lint issues |
| `npm run typecheck` | Run TypeScript type check |
| `npm test` | Run tests |
| `npm run build` | Build workspace packages |
