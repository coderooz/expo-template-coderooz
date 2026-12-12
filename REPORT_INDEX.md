# Report Index

Index of generated reports. New reports are added here under the matching category.

> **Location policy:** new reports live in `.workspace/reports/{Category}/` and are
> **not committed** (development artifacts). The durable reference systems
> (`.workspace/PRI/`, `.workspace/LFI/`) **are** committed.
>
> **Legacy:** reports under `Reports/Governance/` predate this policy and remain in git.

## Governance

| Report | Date | Description |
|--------|------|-------------|
| [GOV_AI_GOVERNANCE_LAYER_20260731.md](Reports/Governance/GOV_AI_GOVERNANCE_LAYER_20260731.md) | 2026-07-31 | AI governance layer implementation (LLM.txt, AGENTS.md, GOVERNANCE.md, branching-strategy doc, docs, template propagation) |
| [REPORT_SHOWCASE_EMULATOR_20260801.md](Reports/Governance/REPORT_SHOWCASE_EMULATOR_20260801.md) | 2026-08-01 | Showcase emulator verification of all 8 feature demos; Dynamic Pages flex layout bug fix; global junction repair |
| [REPORT_DOC_COMPAT_AUDIT_20260801.md](Reports/Governance/REPORT_DOC_COMPAT_AUDIT_20260801.md) | 2026-08-01 | Documentation compatibility audit (human + AI/LLM): baseurl link fixes, showcase feature-count accuracy, npm test tooling alignment, version drift, README roadmap |
| [REPORT_TEMPLATE_PACKAGING_TEST_20260802.md](Reports/Governance/REPORT_TEMPLATE_PACKAGING_TEST_20260802.md) | 2026-08-02 | Template packaging test + fix: scaffolded apps failed `npm test`/`npm run build` (No workspaces found); standalone-safe script guard added, app.json version aligned |
| [REPORT_FEATURE_API_20260820.md](Reports/Governance/REPORT_FEATURE_API_20260820.md) | 2026-08-20 | Feature API package implementation (13th feature): manifest, template files, docs/counts 12→13, validation (115 tests), scaffold verification; npm template staleness finding |
| [GOV_NAV_DOCS_AND_NPM_REGISTRY_20261011.md](.workspace/reports/Governance/GOV_NAV_DOCS_AND_NPM_REGISTRY_20261011.md) | 2026-10-11 | Screen auto-registration documentation pass (LLM.txt, README, AGENTS.md, docs/navigation.md, changelogs) + GitHub Packages registry config for scoped `@coderooz/*` packages (root `.npmrc`, `publishConfig.registry` ×16, `publish-packages.yml` workflow); validation 115/115 tests, lint/typecheck/build green |
| [GOV_BASE_INFO_SCREENS_20261011.md](.workspace/reports/Governance/GOV_BASE_INFO_SCREENS_20261011.md) | 2026-10-11 | Standard info screens (About/Licenses/Policies) promoted to base template with rebuilt basic Settings (app info, links, clear-data); `feature-pages` slimmed to env vars; emails unified to `contact@coderooz.in`; 115/115 tests, `build:all` green, bare-scaffold test passed |
| [GOV_PROJECT_GOVERNANCE_AUDIT_20261024.md](.workspace/reports/Governance/GOV_PROJECT_GOVERNANCE_AUDIT_20261024.md) | 2026-10-24 | Governance compliance audit + PRI/LFI creation; `.workspace` gitignore carve-outs, report location/naming corrections, `CLEANUP.md` relocated to `docs/template-cleanup.md`, `feature-pages/template/.gitkeep` fix |

---

_Convention: `{CATEGORY}_{DESCRIPTOR}_{YYYYMMDD}.md` — the category code must match the storage directory (Governance → `GOV`)._
