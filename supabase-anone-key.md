# 01 — Supabase Anon Key Exposed in Client

**Severity:** 🟠 High
**Location:** `index.html` line ~5 of `<script>`

## Issue

```js
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...";
