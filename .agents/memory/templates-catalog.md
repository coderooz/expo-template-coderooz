# Templates Catalog Memory

**Context Domain:** Mobile (Expo) and Web (Next.js) Starter Applications  
**Updated:** 2026-11-10  

---

## 1. Expo Template Starter Profiles (`expo-template-coderooz`)
Implemented in `@coderooz/core` under `packages/core/src/starters.ts`:

1. `blank-starter`: Minimal starting point with theme, primitives, and baseline navigation.
2. `auth-app`: Complete authentication flow with sign-in, sign-up, biometric lock, secure token storage.
3. `ecommerce-app`: Product catalog, shopping cart, checkout, payment processing, image optimization.
4. `task-manager`: Offline-first productivity app with SQLite database, local notifications, dynamic layouts.
5. `admin-dashboard`: Analytical dashboard with metrics, tabular views, notifications, and settings management.

### Mobile Feature Packages (13 Composable Modules)
- `api`, `auth`, `biometrics`, `camera`, `clerk`, `components`, `design-system`, `dynamic-pages`, `icons`, `message`, `notifs`, `pages`, `sqlite`.
- **Screen Auto-Registration:** `src/screens/**/<Name>Screen.tsx` automatically generates `src/navigation/screens.generated.tsx` via `scripts/generate-navigation.js`.

---

## 2. Next.js Template Catalog (`@coderooz/nextjs-template`)
Located in `templates/`:

1. `saas-starter` *(New in Pre-v1.0.0)*:
   - Next.js 16 (App Router), React 19, Tailwind CSS 4, TypeScript strict mode.
   - Subscription tier cards, dashboard metrics, billing frequency toggles, UAIF auth/payments readiness.
2. `minimal`:
   - Ultra-fast static foundation for landing pages and simple marketing sites.
3. `with-auth`:
   - Pre-configured with Clerk/Auth0, MongoDB/Mongoose, Redis session management.
4. `with-ecommerce`:
   - Production storefront with Razorpay/Stripe, Cloudinary CDN, Resend receipt emails, Tiptap rich descriptions.
5. `api-only`:
   - Backend-only App Router microservice with Zod validation and structured JSON error envelopes.
