# Versioning & Release Policy Memory

**Context Domain:** SemVer Strategy, Registry Conflicts, and Release Gates  
**Updated:** 2026-11-10  

---

## 1. Mandatory Versioning Policy

1. **Target First Stable Release is `v1.0.0`:**
   - Previous plans proposed `0.2.0` as the first official stable release.
   - **Correction:** The first stable production milestone MUST be **`v1.0.0`**.
   - Pre-1.0 releases are designated as development/beta releases (`0.2.0-beta.1`, `1.0.0-beta.1`, etc.).

2. **npm Immutability Principle:**
   - Published npm versions are immutable.
   - Never claim or attempt to overwrite published versions (`0.1.0` for 9 UAIF packages; `1.0.3` for `expo-template-coderooz`).
   - Unpublished packages start fresh with appropriate SemVer prereleases.

3. **Strict No-Publish Execution Constraint:**
   - AI agents are strictly prohibited from executing `npm publish` or `pnpm publish`.
   - Releases are prepared in Git branches/tags and published only by human maintainers.

## 2. Registry Status & Target Staging Versions

| Package | Published on npm | Local Manifest | Proposed Beta Prerelease | Target First Stable | Registry Scope Status |
|---|---|---|---|---|---|
| `@uaif/*` (9 core pkgs) | `0.1.0` | `0.1.0` | `0.2.0-beta.1` | `v1.0.0` | Clean (`@uaif` scope) |
| `@uaif/*` (8 new adapters)| *Unpublished* | `0.1.0` | `0.2.0-beta.1` | `v1.0.0` | Clean (`@uaif` scope) |
| `@coderooz/code-blocks` | *Unpublished* | `1.0.0` | `1.0.0-beta.1` | `v1.0.0` | Clean (`@coderooz` scope) |
| `expo-template-coderooz` | `1.0.3` | `1.2.0` | `1.2.0-beta.1` | `v1.2.0` / `v1.0.0` | Clean (Unscoped template) |
| `@coderooz/cli` (Expo) | *Unpublished* | `1.2.0` | `1.2.0-beta.1` | `v1.0.0` | Clean (`@coderooz` scope) |
| `@coderooz/nextjs-template`| *Unpublished* | `1.0.0` | `1.0.0-beta.1` | `v1.0.0` | Clean (`@coderooz` scope) |

## 3. Name Collision Protections
- `react-code-blocks` on npm is owned by Rajesh Naroth (`0.1.6`). Local repo is published as `@coderooz/code-blocks`.
- `nextjs-template` on npm is owned by Anomalyco (`0.0.14`). Local repo is published as `@coderooz/nextjs-template`.
