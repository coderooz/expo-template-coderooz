# Error Paths — expo-template-coderooz

Failure modes across tooling and runtime, with detection, user-visible behavior, and
recovery. IDs are stable; append new entries.

Severity: **FATAL** = aborts operation · **DEGRADED** = continues with warning ·
**SILENT** = no error surfaced (behavioral gap).

---

## 1. CLI input errors

| ID | Trigger | Detection | Behavior | Recovery | Source |
|----|---------|-----------|----------|----------|--------|
| EP-01 | Missing/blank app name | `validateAppName` | FATAL — "App name is required. Example: coderooz create my-app" | Pass a name | `packages/cli/src/commands/create.ts:12-14` |
| EP-02 | App name > 214 chars | length check | FATAL — "too long (max 214 characters)" | Shorten name | `create.ts:15-17` |
| EP-03 | Invalid characters | `APP_NAME_REGEX` | FATAL — "Use only letters, numbers, dots, underscores, and hyphens" | Rename | `create.ts:18-22` |
| EP-04 | Unknown feature in `create` | compare against `listAvailableFeatures` | FATAL — lists available features | Fix names | `create.ts:37-47` |
| EP-05 | Unknown feature in `add` | same | FATAL — lists available features | Fix names | `packages/cli/src/commands/add.ts:21-32` |
| EP-06 | `add` with empty list | length check | FATAL — "No features specified" | Pass features | `add.ts:17-19` |
| EP-07 | Invalid `--mode` | `VALID_MODES` set | FATAL — exit 1, lists valid modes | Use `add-missing`/`replace`/`update` | `packages/cli/src/commands/update.ts:14-17` |

All CLI fatals are caught by the Commander action wrapper and printed as
`Error: <message>` with exit code 1 (`packages/cli/src/index.ts:30-33`).

---

## 2. Scaffold errors

| ID | Trigger | Detection | Behavior | Recovery | Source |
|----|---------|-----------|----------|----------|--------|
| EP-08 | Target directory exists and is non-empty | `existsSync` + `readdirSync().length` | FATAL — "Directory … already exists and is not empty" | Choose another name or empty the dir | `packages/create-app/src/scaffold.ts:86-90` |
| EP-09 | Template `package.json` has no `files` entries | `readTemplateFilesList` → `[]` | FATAL — "No template files listed … Check the files field" | Fix `files` | `scaffold.ts:114-118`; `core/reconcile.ts:60-64` |
| EP-10 | Template directory cannot be resolved | resolver returns null/throws | FATAL — "Could not locate template" | Rebuild bundle (`npm run build`) | `packages/create-app/src/templateResolver.ts:35-57` |
| EP-11 | `create-expo-app` fails (`--template`) | `execSync` non-zero | FATAL — child error propagates | Check network/template name | `scaffold.ts:96-102` |
| EP-12 | `applyAppIdentity` hits malformed JSON | `JSON.parse` throws | FATAL — propagates | Fix template JSON | `scaffold.ts:56-73` |

---

## 3. Feature resolution errors

| ID | Trigger | Detection | Behavior | Recovery | Source |
|----|---------|-----------|----------|----------|--------|
| EP-13 | Feature packages not found | `existsSync(featuresDir)` | FATAL — "Features directory not found" | Rebuild bundle / install correctly | `packages/create-app/src/weave.ts:14-16` |
| EP-14 | Requested feature unmatched | exact → `feature-*` → substring | FATAL — `Feature "<name>" not found in <dir>` | Fix name | `weave.ts:23-34` |
| EP-15 | `coderooz.json` missing | `existsSync` | FATAL — "No coderooz.json found in …" | Add manifest | `core/manifest.ts:76-80` |
| EP-16 | Manifest fails Zod schema | `FeatureManifestSchema.parse` | FATAL — Zod error message | Fix manifest fields | `core/manifest.ts:59-74` |
| EP-17 | Circular `requires` | DFS `visiting` set | FATAL — `Circular feature dependency detected at "<pkg>"` | Break the cycle | `weave.ts:96-98` |
| EP-18 | Unresolvable requirement | `resolveByName` → null | FATAL — `Feature "<pkg>" requires "<req>" but no matching feature package was found` | Add/rename package | `weave.ts:102-108` |
| EP-19 | Declared conflict | `checkConflicts` | FATAL — `Feature conflict: <a> conflicts with <b>` | Drop one feature | `weave.ts:48-51`; `manifest.ts:85-99` |

---

## 4. Hook / merge errors

| ID | Trigger | Detection | Behavior | Recovery | Source |
|----|---------|-----------|----------|----------|--------|
| EP-20 | Dependency version conflict | existing ≠ requested | DEGRADED — warn `Version conflict for <dep> … Keeping existing` | Align versions manually | `core/merge.ts:158-160` |
| EP-21 | Config target file missing | `existsSync` | DEGRADED — warn `Config file not found` and skip that update | Ensure file exists | `merge.ts:106-109` |
| EP-22 | Unsafe keys (`__proto__`, `prototype`, `constructor`) in config | `hasUnsafeKey` | DEGRADED — warn and skip file | Remove unsafe keys | `merge.ts:114-117`; `reconcile.ts:45-54` |
| EP-23 | Provider wrapper regex does not match `App.tsx` | `match` null | SILENT — import may be added but provider not wrapped | Verify `App.tsx` shape or wire manually | `core/hooks.ts:136-155` |
| EP-24 | `assets` / `post-install` / `services` hooks declared | — | SILENT — never executed | Implement or remove from manifest | `core/hooks.ts:13-62`; `core/types.ts:1-9` |
| EP-25 | Feature template ships a dotfile/dotdir (e.g. `.env.example`) | `shouldIgnore` returns true | SILENT — file excluded from bundle | Use `hooks.env` instead | `scripts/bundle-assets.js:17-24` |
| EP-26 | `package.json` malformed during dep merge | `JSON.parse` throws | FATAL — propagates | Fix package.json | `core/deps.ts:11` |

---

## 5. Post-install errors

| ID | Trigger | Detection | Behavior | Recovery | Source |
|----|---------|-----------|----------|----------|--------|
| EP-27 | `npm install` fails | `execSync` non-zero | FATAL — create aborts after files are written | Fix network/registry, re-run install in app | `create-app/src/install.ts:8-11` |
| EP-28 | `npx expo install --fix` fails | `execSync` non-zero | FATAL — propagates | Run manually; check SDK alignment | `install.ts:13-16` |
| EP-29 | Navigation script absent in scaffolded app | `existsSync(navScript)` | DEGRADED — skipped silently (no route sync) | Run `npm run nav:sync` | `install.ts:18-24` |
| EP-30 | No rollback on install failure | — | DEGRADED — partial app remains on disk | Delete app dir and retry | `install.ts:5-27` |

---

## 6. Navigation generation errors

| ID | Trigger | Detection | Behavior | Recovery | Source |
|----|---------|-----------|----------|----------|--------|
| EP-31 | `src/screens` missing | `existsSync` | DEGRADED — warn, exit 0 (file untouched) | Create the directory | `scripts/generate-navigation.js:177-180` |
| EP-32 | Invalid `navigation.config.json` | `JSON.parse` catch | DEGRADED — warn, defaults used | Fix JSON | `generate-navigation.js:40-57` |
| EP-33 | Duplicate route name | `usedRoutes` set | DEGRADED — warn, second screen skipped | Rename file | `generate-navigation.js:97-100` |
| EP-34 | Duplicate component identifier | `usedIdentifiers` loop | DEGRADED — auto-suffix (`Name2`) | None needed | `generate-navigation.js:103-107` |
| EP-35 | Screen name is exactly `Screen.tsx` | route becomes empty | SILENT — skipped | Rename file | `generate-navigation.js:95` |
| EP-36 | Hand-edited `screens.generated.tsx` | overwritten on next sync | SILENT — edits lost | Never edit generated file | `generate-navigation.js:195-196` |

---

## 7. Reconcile / update errors

| ID | Trigger | Detection | Behavior | Recovery | Source |
|----|---------|-----------|----------|----------|--------|
| EP-37 | Per-file copy/merge failure | `try/catch` in `processFile` | DEGRADED — recorded as `failed` with message; run continues | Inspect summary, fix file | `core/reconcile.ts:160-163` |
| EP-38 | `replace` mode without backup | `backupDir` absent | DEGRADED — warns "replace mode is destructive" | Commit/stash before update | `reconcile.ts:117-119` |
| EP-39 | Template file listed but missing on disk | `existsSync` | SILENT — skipped | Fix `files` list | `reconcile.ts:166-168` |
| EP-40 | Unsafe JSON in target or template | `readJsonSafe` returns null | DEGRADED — falls back to raw copy | Validate JSON | `reconcile.ts:45-54`, `138-149` |

---

## 8. Feature validation errors

| ID | Trigger | Detection | Behavior | Recovery | Source |
|----|---------|-----------|----------|----------|--------|
| EP-41 | Missing required file | `existsSync` | FATAL — `missing <file>` | Add file | `scripts/validate-features.js:28-32` |
| EP-42 | Missing manifest field | field check | FATAL — `coderooz.json missing required field` | Add field | `validate-features.js:39-41` |
| EP-43 | Package name mismatch | compare `@coderooz/<name>` | FATAL | Rename package | `validate-features.js:58-63` |
| EP-44 | Version mismatch (package.json vs manifest) | compare | FATAL | Align versions | `validate-features.js:65-69` |
| EP-45 | `files` missing `coderooz.json`/`template` | array check | FATAL | Fix `files` | `validate-features.js:71-76` |
| EP-46 | `template/` missing | `existsSync` | FATAL | Create it (`.gitkeep` for empty) | `validate-features.js:78-81` |
| EP-47 | Unresolvable `requires` | package scan | FATAL | Add/rename feature | `validate-features.js:83-92` |
| EP-48 | Feature dependency in `dependencies` | prefix check | FATAL — use `requires` | Move to `requires` | `validate-features.js:94-99` |

---

## 9. Runtime errors

| ID | Trigger | Detection | Behavior | Recovery | Source |
|----|---------|-----------|----------|----------|--------|
| EP-49 | AsyncStorage read fails | `try/catch` | DEGRADED — `console.error`, returns `null` | Check device storage | `src/lib/storage.ts:26-34` |
| EP-50 | AsyncStorage write fails | `try/catch` | DEGRADED — `console.error`, value not persisted | Check device storage | `storage.ts:16-23` |
| EP-51 | Notification permission denied | `status !== "granted"` | DEGRADED — early return, no push token | User enables permission | `App.tsx:17-25` |
| EP-52 | Push token request throws | unhandled promise | SILENT — console error only | Verify Expo project config | `App.tsx:22` |
| EP-53 | Theme toggle invoked | `toggleTheme` returns null | SILENT — no visual change | Implement or hide control | `src/context/ThemeProvider.tsx:16-18` |
| EP-54 | `useUserContext` outside provider | hook guard | FATAL (dev) — throws | Wrap in `UserProvider` | `src/hooks/UserHook.ts` |
| EP-55 | `hasLaunched` written as raw string | `AsyncStorage.setItem` | SILENT — parses as JSON boolean; bypasses wrapper | Use `storage.set` for consistency | `src/screens/SplashScreen.tsx:20` |
| EP-56 | `userData` undefined | derived `isAuthenticated` false | DEGRADED — auth screen shown | Complete sign-in flow | `src/context/UserProvider.tsx:67` |

---

## 10. Cross-Cutting Rules

1. **Tooling fatals never roll back.** Files written before a failure remain; the user
   must delete the app directory or clean manually.
2. **Warnings are non-fatal by design** (version conflicts, unsafe keys, duplicate
   routes) — they preserve user data at the cost of partial application.
3. **Silent gaps are known defects**, tracked in PRI §22 and LF-06. They must not be
   treated as working features.
4. **Generated files are authoritative only until the next generator run.**

---

## 11. Maintenance

When fixing an error path:

1. Remove or downgrade the entry here.
2. Update the corresponding flow in `LOGIC_FLOW_INDEX.md`.
3. Update PRI §22 if a structural constraint disappears.
4. Add a regression test where the package has a test suite.
