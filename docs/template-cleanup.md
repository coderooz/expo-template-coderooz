# Template Cleanup Checklist

Before tagging or publishing a new version of the template, verify the following steps.

---

## 1. Remove generated folders (local only — do NOT commit them)

```bash
rm -rf node_modules .expo .expo-shared web-build dist build android ios npm-debug.log
```

This is a **Managed Expo** template: `android/` and `ios/` should not exist in a clean
checkout. If you prebuild locally, delete and regenerate them — never commit local builds.

---

## 2. Remove IDE / local environment files (if committed)

```bash
git rm -r --cached .vscode || true
rm -rf .vscode
```

Also check for:

```
.idea/
.env*
```

---

## 3. Normalize lockfiles (pick exactly ONE)

| Package Manager | Keep                | Remove                                |
| --------------- | ------------------- | ------------------------------------- |
| npm             | `package-lock.json` | `yarn.lock`, `pnpm-lock.yaml`         |
| yarn            | `yarn.lock`         | `package-lock.json`, `pnpm-lock.yaml` |
| pnpm            | `pnpm-lock.yaml`    | `package-lock.json`, `yarn.lock`      |

Example (keeping the npm lockfile):

```bash
git rm --cached yarn.lock pnpm-lock.yaml || true
rm -f yarn.lock pnpm-lock.yaml
```

---

## 4. Confirm `.gitignore` covers every generated artifact

Required entries include:

```
node_modules/
.expo/
dist/
web-build/
.DS_Store
android/
ios/
packages/create-app/public/
examples/showcase/
```

`.workspace/` must stay ignored **except** the committed reference systems
(`.workspace/PRI/`, `.workspace/LFI/`). Verify with:

```bash
git check-ignore -v .workspace/PRI/PROJECT_REFERENCE_INDEX.md   # must NOT be ignored
git check-ignore -v .workspace/reports/Governance/             # must be ignored
```

---

## 5. Remove stray large files / assets not needed in the template

Optional, but recommended:

```bash
git lfs track "*.png" "*.mov" "*.mp4" "*.psd"
```

Avoid committing:

- Screenshots larger than 200 KB
- Device recordings
- Raw design assets

Use `.github/assets/` for documentation screenshots instead.

---

## 6. Validate the monorepo before tagging

```bash
npm run lint
npm run typecheck
npm test
npm run build:all
```

All four must pass. `build:all` also validates all 13 feature manifests
(`scripts/validate-features.js`).

---

## 7. Validate template installation (local sandbox test)

From one folder **above** the template directory:

```bash
npx create-expo-app test-template --template ./expo-template-coderooz
```

Verify:

- The app launches successfully
- Navigation auto-registration ran (`src/navigation/screens.generated.tsx` lists
  `About`, `Home`, `Licenses`, `Policies`, `Settings`)
- No import paths point outside the template
- No development credentials or secrets exist

---

## 8. Tag and push the release snapshot

```bash
git add .
git commit -m "chore(release): vX.Y.Z"
git tag vX.Y.Z
git push origin main --tags
```

> Every template version should correlate with a Git tag for stable installation.

---

## 9. Publish

| Artifact | Registry | Command |
|----------|----------|---------|
| `expo-template-coderooz` | npmjs.org | `npm publish` |
| `@coderooz/core`, `@coderooz/create-app`, `@coderooz/cli` | GitHub Packages | `.github/workflows/publish-packages.yml` |

See [Releasing](https://github.com/coderooz/expo-template-coderooz/blob/main/RELEASING.md)
for the dependency-ordered publish steps.

---

## Final note

Once cleanup passes, the template is ready to distribute via GitHub, npm
(`expo-template-coderooz`), `create-expo-app --template`, and CI.
