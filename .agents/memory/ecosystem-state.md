# Ecosystem State Memory

**Context Domain:** Ecosystem Architecture, Repositories, and Responsibilities  
**Updated:** 2026-11-10  

---

## 1. Monorepo & Repository Topology

The Coderooz Unified Developer Ecosystem consists of four independent repositories:

```
┌────────────────────────────────────────────────────────┐
│                        UAIF                            │
│  Universal Application Integration Framework           │
│  - 8 Capability Contracts (auth, db, storage, etc.)    │
│  - 12 Provider Adapters + 3 Framework Adapters         │
│  - Compatibility Resolver & Provider Registry          │
│  - CLI Tooling (@uaif/cli)                             │
└──────────────┬──────────────────────────┬──────────────┘
               │                          │
               ▼                          ▼
┌────────────────────────────┐ ┌─────────────────────────┐
│     React-Code-Blocks      │ │     Expo Template       │
│  Reusable UI & Logic       │ │  Mobile Application     │
│  - Code distribution       │ │  - 13 Feature Packages  │
│  - Non-destructive safety  │ │  - Screen Auto-Reg      │
│  - SHA-256 Hash Tracking   │ │  - 5 Starter Profiles   │
│  - Agent sync engine       │ │  - Theme & Dyn-Pages    │
└──────────────┬─────────────┘ └─────────────────────────┘
               │
               ▼
┌────────────────────────────┐
│      Next.js Template      │
│  Web & SaaS Application    │
│  - Next.js 16 App Router   │
│  - React 19 + Tailwind 4   │
│  - SaaS, Auth, E-commerce  │
└────────────────────────────┘
```

## 2. Repository Details & Ownership

1. **UAIF (`projects/UAIF`):**
   - GitHub: `https://github.com/coderooz/uaif`
   - Role: Central integration framework, capability contracts, provider & framework adapters, compatibility resolution, CLI.
   - Core packages: `@uaif/core`, `@uaif/cli`, `@uaif/adapter-react`, `@uaif/adapter-next`, `@uaif/adapter-expo`, + 12 provider adapters.

2. **React-Code-Blocks (`projects/react-code-blocks`):**
   - GitHub: `https://github.com/coderooz/React-Code-Blocks`
   - Package: `@coderooz/code-blocks` (unscoped `react-code-blocks` is held by a third party).
   - Role: Reusable UI & logic distribution, code injection, SHA-256 non-destructive file safety, marker-delimited `AGENTS.md` synchronization.

3. **Expo Template (`application/expo-template-coderooz`):**
   - GitHub: `https://github.com/coderooz/expo-template-coderooz`
   - Package: `expo-template-coderooz` (published v1.0.3; local v1.2.0).
   - Scoped packages: `@coderooz/cli`, `@coderooz/create-app`, `@coderooz/core`, `@coderooz/feature-*` (13 packages).
   - Role: Production mobile foundation, composable feature packages, screen auto-registration.

4. **Next.js Template (`projects/nextjs-template`):**
   - GitHub: `https://github.com/coderooz/nextjs-template`
   - Package: `@coderooz/nextjs-template` (unscoped `nextjs-template` held by third party).
   - Role: Next.js 16 (App Router), React 19, Tailwind CSS 4 starters (`minimal`, `saas-starter`, `with-auth`, `with-ecommerce`, `api-only`).
