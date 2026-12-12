# UAIF Framework Memory

**Context Domain:** Central Architecture, Contracts, Adapters, and CLI  
**Updated:** 2026-11-10  

---

## 1. Capability Contracts (8)
Defined in `@uaif/core` under `src/contracts/`:
- `auth`: Authentication and session management (`signIn`, `signUp`, `signOut`, `getSession`, `getUser`, `onAuthStateChanged`).
- `database`: Document/relational querying (`find`, `findOne`, `create`, `update`, `delete`, `query`).
- `storage`: File storage (`upload`, `download`, `delete`, `getUrl`).
- `payments`: Payment processing (`createOrder`, `verifyPayment`, `createCustomer`, `getPaymentStatus`).
- `email`: Transactional email delivery (`send`, `sendBatch`, `getTemplate`).
- `sms`: SMS and OTP messaging (`send`, `sendVerification`, `checkVerification`).
- `cache`: Key-value caching with TTL (`get`, `set`, `delete`, `has`, `clear`).
- `search`: Full-text and faceted search (`search`, `index`, `delete`, `updateIndex`).

## 2. Provider Adapters (12)
- **Payments:** `@uaif/adapter-stripe`, `@uaif/adapter-razorpay`, `@uaif/adapter-phonepe` (experimental).
- **Email:** `@uaif/adapter-resend`.
- **SMS:** `@uaif/adapter-twilio`.
- **Cache:** `@uaif/adapter-upstash-redis`.
- **Search:** `@uaif/adapter-meilisearch`, `@uaif/adapter-algolia`.
- **Auth:** `@uaif/adapter-clerk`, `@uaif/adapter-firebase-auth`.
- **Database:** `@uaif/adapter-mongodb`.
- **Storage:** `@uaif/adapter-cloudinary`.

## 3. Framework Adapters (3)
- `@uaif/adapter-react`: React context providers, hooks (`useAuth`, `useStorage`, `usePayment`).
- `@uaif/adapter-next`: Route handler wrappers, Server Component helpers, middleware tokens.
- `@uaif/adapter-expo`: React Native / Expo secure store credential providers, offline state.

## 4. CLI Tooling (`@uaif/cli`)
Commands:
- `uaif list`: Display registered adapters and installed status.
- `uaif doctor`: Inspect project configuration, environment variables, contract conflicts.
- `uaif adapters`: List available and active provider adapters.
- `uaif info <adapter>`: Detailed metadata, configuration requirements, contract compliance.
- `uaif add <adapter>`: Add adapter to host project, configure dependencies.
- `uaif remove <adapter>`: Safely remove adapter from project.

## 5. Automated Upstream Update Detection
- Workflow: `.github/workflows/check-upstream-updates.yml`.
- Regularly polls 12 upstream provider SDK releases via npm registry metadata without breaking existing contracts.
