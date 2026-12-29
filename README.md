# Alpha Portal — Security Audit Report

**Date:** 2026-12-29
**Scope:** `index.html`, `manifest.json`, `sw.js`, Supabase backend

## Summary Table

| # | Issue | Severity | File |
|---|-------|----------|------|
| 01 | Supabase anon key client me exposed | 🟠 High | `01-supabase-anon-key.md` |
| 02 | PDF URLs public storage me | 🔴 Critical | `02-pdf-url-exposure.md` |
| 03 | Koi authentication nahi | 🔴 Critical | `03-no-authentication.md` |
| 04 | PDF download protection bypass | 🟠 High | `04-pdf-download-bypass.md` |
| 05 | DevTools / inspect bypass | 🟡 Medium | `05-devtools-bypass.md` |
| 06 | Storage bucket public | 🔴 Critical | `06-storage-bucket-public.md` |
| 07 | Anti-copy (right-click) bypass | 🟡 Medium | `07-anti-copy-bypass.md` |
| 08 | No rate limiting | 🟠 High | `08-no-rate-limiting.md` |
| 09 | SW cache poisoning | 🟡 Medium | `09-sw-cache-poisoning.md` |
| 10 | Remediation roadmap | — | `10-remediation-roadmap.md` |
