# @coderooz/feature-pages

App identity configuration for Coderooz Expo projects. Adds the
`EXPO_PUBLIC_APP_NAME` / `EXPO_PUBLIC_APP_VERSION` environment variables used
by the template's built-in info screens.

> **Note:** The standard info screens — **AboutScreen**, **LicensesScreen** and
> **PoliciesScreen** — now ship with the **base template** at
> `src/screens/pages/`, so every scaffolded app includes them by default.
> This feature only adds the branding env vars.

## What's Included

- `EXPO_PUBLIC_APP_NAME` — display name shown on the About and Settings screens
- `EXPO_PUBLIC_APP_VERSION` — version override used when the native version is unavailable

## Usage

The screens are auto-registered in the App stack (`npm run nav:sync` or
`npm start` keeps routes in sync — see `docs/navigation.md`). Reach them from
the **Settings** screen, or navigate directly:

```tsx
navigation.navigate('About');
```

## Install

```sh
npx @coderooz/cli add pages
```
