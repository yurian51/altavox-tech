# Altavox website archive

- **Archive branch:** `archive-altavox-launch-universal-pos`
- **Baseline:** branch was created from `main` before homepage changes.
- **Legacy homepage snapshot:** `archive/legacy-homepage-2026-12-11.tsx.txt`
- **Current branch homepage:** Universal POS-first landing page in `app/page.tsx`.

The branch preserves the full repository state from the baseline commit, including existing routes, assets, components, course data and application configuration. The legacy homepage file is stored as a text snapshot for reference; it is not imported into the Next.js app.

To restore the previous homepage, copy the archived snapshot contents back to `app/page.tsx` (or restore the baseline commit/branch). Do not merge this branch into production until typecheck, build, route smoke tests and deployment checks have passed.
