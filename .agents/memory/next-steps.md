# Next Steps & Release Roadmap Memory

**Context Domain:** Beta Staging, Dogfooding, and Official v1.0.0 Release Gates  
**Updated:** 2026-11-10  

---

## 1. Staging Release Plan (Immediate Next Actions)
1. **Prepare Beta Git Tags:**
   - UAIF: `v0.2.0-beta.1`
   - React-Code-Blocks: `v1.0.0-beta.1`
   - Expo Template: `v1.2.0-beta.1`
   - Next.js Template: `v1.0.0-beta.1`
2. **Publish to Staging/Next Dist-Tag:**
   - Publish to GitHub Packages (`npm.pkg.github.com`) and npm under the `--tag next` distribution tag.
   - Do NOT tag as `latest` until full community validation.

## 2. 14-Day Dogfooding Phase
- Scaffold 1 real React Native mobile application using `expo-template-coderooz` and add blocks via `@coderooz/code-blocks`.
- Scaffold 1 full-stack Next.js web application using `@coderooz/nextjs-template` with UAIF Stripe and Clerk adapters.
- Collect feedback, address edge cases on Windows/macOS/Linux.

## 3. Official v1.0.0 Stable Launch Gate
- When dogfooding passes with zero critical bugs:
  - Bump all ecosystem packages to `v1.0.0` (or `v1.2.0` for template matching Expo SDK conventions).
  - Cut Git release `v1.0.0`.
  - Publish to npm under `--tag latest`.
