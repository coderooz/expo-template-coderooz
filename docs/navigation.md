# Navigation

The App stack **registers screens automatically**. Create a file named
`<Name>Screen.tsx` under `src/screens/` and its route appears — you never edit a
navigation file by hand.

## Add a screen

```tsx
// src/screens/ProfileScreen.tsx
import { View, Text } from 'react-native';

export default function ProfileScreen() {
  return (
    <View>
      <Text>Profile</Text>
    </View>
  );
}
```

That's all. On the next `npm start` (or `npm run nav:sync`) the route `Profile`
is added to the App stack.

## How it works

```
src/screens/                        scripts/generate-navigation.js
├── HomeScreen.tsx        ─┐            │
├── SettingsScreen.tsx     ├── scan ────►│ writes
├── ProfileScreen.tsx     ─┘            ▼
                              src/navigation/screens.generated.tsx
                                          │ imported by
                                          ▼
                              src/navigation/AppNavigation.tsx
                              { appScreens.map(...) }
```

- **Route name** — file name minus the trailing `Screen`
  (`SettingsScreen.tsx` → route `Settings`).
- **Header title** — the camelCase route split into words
  (`ThemeDemo` → `Theme Demo`).
- `src/navigation/screens.generated.tsx` is **generated** — never edit it by hand.
- `src/navigation/AppNavigation.tsx` maps over `appScreens`; it holds no screen
  list of its own.

## Keeping routes in sync

| Command | When |
|---------|------|
| `npm run nav:sync` | Regenerate on demand (e.g. while the dev server is running) |
| `npm start` | Runs `nav:sync` first via the `prestart` hook |
| `npm run android` / `npm run ios` | Run `nav:sync` first via `preandroid` / `preios` |
| `npm run web` | Runs `nav:sync` first via `preweb` |

The CLI also regenerates routes automatically after weaving features into a new
project.

> Adding screens during a running session does not hot-reload the route list —
> run `npm run nav:sync` or restart with `npm start`.

## Options

All optional — the zero-config default registers everything.

### Skip a screen

Add a `// @nav-ignore` comment anywhere in the file:

```tsx
// @nav-ignore
export default function InternalScreen() {
  return <View />;
}
```

### `navigation.config.json`

Create it at the project root to ignore screens and override titles:

```json
{
  "ignore": ["LegacyScreen"],
  "titles": { "Home": "Dashboard" }
}
```

| Key | Type | Purpose |
|-----|------|---------|
| `ignore` | `string[]` | File or route names to exclude |
| `titles` | `Record<string, string>` | Override the generated header title per route |

### Default ignores

`SplashScreen` and `AuthScreen` are ignored out of the box — they belong to the
Onboarding/Auth stacks, not the App stack.

## Separate stacks (Auth, Onboarding)

Only the **App** stack is auto-generated. The `AuthNavigation` and
`OnBoardingNavigation` containers stay hand-wired because they are gated (auth
state / first launch) rather than a flat list of routes.

## Nested screens

Screens can live in subfolders; the folder does not affect the route name:

```
src/screens/
├── pages/AboutScreen.tsx      → route "About"
└── settings/ThemeScreen.tsx   → route "Theme"
```

Duplicate route names (two files deriving the same route) are reported and the
first is kept.
