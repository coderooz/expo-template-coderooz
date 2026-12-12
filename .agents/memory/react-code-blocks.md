# React-Code-Blocks Memory

**Context Domain:** Reusable Component Distribution, Safety Engine, and Agent Integration  
**Updated:** 2026-11-10  

---

## 1. CLI Commands (`@coderooz/code-blocks`)
- `code-blocks search <query>`: Multi-dimensional search across category, framework, runtime, and keywords.
- `code-blocks info <block-id>`: Deep metadata inspection, preview code, dependencies, and contract mapping.
- `code-blocks get <block-id>`: Individual block extraction to custom target directories (e.g. `src/components/ui/`).
- `code-blocks build`: Interactive/flag bundle builder for assembling tailored component packs.
- `code-blocks add <block-id>`: Safe installation of block with SHA-256 hash tracking.
- `code-blocks remove <block-id>`: Safe uninstallation (refuses to delete user-modified files).
- `code-blocks agent sync`: Marker-delimited synchronization of agent rules in `AGENTS.md`.

## 2. Non-Destructive Safety Engine (`src/core/safety.ts`)
- **Tracking Manifest:** Maintained in project root as `.code-blocks.json`.
- **SHA-256 Hashes:** Every installed template file's hash is stored upon installation.
- **Modification Guard:** Before overwriting or updating any file, computes current file hash. If hash diverges from the recorded baseline, reports `MODIFIED_USER_CODE` error.
- **Forced Backups:** If `--force` flag is provided, automatically generates timestamped backups (e.g., `Button.tsx.bak.1731256000000`).
- **Safe Removal:** Removes only untracked or unmodified files; preserves modified files.

## 3. Marker-Delimited Agent Instruction Engine (`src/core/agent-instructions.ts`)
- Format:
  ```markdown
  <!-- CODEROOZ:MANAGED:START:block-id -->
  ### Managed Section for block-id
  ...
  <!-- CODEROOZ:MANAGED:END:block-id -->
  ```
- Replaces content strictly between start and end markers.
- User-written instructions, project conventions, and custom persona prompts outside markers are 100% untouched.

## 4. Production UI Component Catalog
Located in `packages/react-code-blocks/blocks/`:
1. `metric-card`: Stat cards with trend indicators, sparklines, and status badges (`primitives`).
2. `status-badge`: Accessible, color-coded status badges with dot indicators (`primitives`).
3. `text-field`: Input field with floating labels, error messages, and start icons (`forms`).
4. `data-table`: Sortable, filterable tabular display with pagination and row selection (`data-display`).
5. `auth-card`: Authentication UI card wired to UAIF `auth` contract (`auth`).
6. `pricing-card`: Tiered SaaS pricing card with feature checklists and UAIF `payments` integration (`payments`).
