# KATANA Studio — Recovery baseline (2026-12-09)

## Source code
- Repository: https://github.com/MehdiReisi/katana-studio
- Baseline source branch: `main`
- Baseline commit: `cbcec6c4dcba7ed87ffcab346d15d44d72542759`
- Frozen working copy branch: `backup/frozen-baseline-2026-12-09`
- This branch contains the baseline code plus the backup manifests in this folder. Do not use it for template work; create a separate working branch from it.

## Supabase project
- Project ref: `bvxtycmqjqqrflwnvbcz`
- Region: `eu-west-1`
- PostgreSQL: `17.12`
- State at export: `ACTIVE_HEALTHY`
- Public tables: `portfolio`, `products`, `profiles`, `site_content`, `site_settings`
- Public row counts at export: portfolio 0, products 0, profiles 1, site_content 0, site_settings 1
- Auth users exported as safe account metadata only (no password hashes, refresh tokens, recovery tokens, or sessions).
- Storage bucket: `katana-portfolio` (public); six object metadata records exported.

## Backup artifacts
- `KATANA-Supabase-data-auth-storage-manifest-2026-12-09.json`: table data, safe Auth metadata, Storage object metadata.
- `KATANA-Supabase-schema-details-2026-12-09.json`: constraints, indexes, functions, triggers, and Storage policies.

## Important recovery limitations — NOT YET A FULL RESTORABLE BACKUP
1. The actual binary contents of the six Storage objects are not included; only object names, metadata and public URLs referenced by the live settings are known.
2. A native PostgreSQL dump including complete DDL, grants, extensions, all schemas and data has not been produced. The schema-details file is an inventory, not a pg_dump.
3. Supabase Auth credentials and active sessions are deliberately not exported. Users must reset passwords/re-authenticate after a rebuild.
4. Supabase project secrets and deployment environment variables are not included.

## Safe next steps
- Preserve this branch unchanged.
- Create a separate working branch for template experimentation.
- Before calling the backup complete, obtain a native database backup and copy all Storage object bytes to an independent archive; verify both by restoring to a separate project.
- Configure GitHub branch protection/rulesets for `main` and this baseline branch in repository settings. The available GitHub connection can read protection status but cannot configure it.
