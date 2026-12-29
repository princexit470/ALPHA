# EduApp Pro — Security Audit

| # | Issue | Severity | File |
|---|-------|----------|------|
| 01 | Firebase Database Rules missing | 🔴 Critical | `01-firebase-rules.md` |
| 02 | Supabase RLS missing | 🔴 Critical | `02-supabase-rls.md` |
| 03 | Admin check client-side only | 🟠 High | `03-admin-check.md` |
| 04 | Cloudinary preset public | 🟠 High | `04-cloudinary-preset.md` |
| 05 | XSS via innerHTML | 🟠 High | `05-xss-innerhtml.md` |
| 06 | Listener leaks (onValue) | 🟡 Medium | `06-listener-leaks.md` |
| 07 | popstate history bug | 🟡 Medium | `07-popstate-bug.md` |
| 08 | Username race condition | 🟡 Medium | `08-username-race.md` |
| 09 | Remediation roadmap | — | `09-remediation.md` |

**Note:** `config.js` me keys hain — ye client-side hain, chhupana possible nahi. Real security = Firebase Rules + Supabase RLS.
