# 01 — Supabase Anon Key Exposed in Client

**Severity:** 🟠 High
**Location:** `index.html` → `<script>` top

## Issue
Anon key client-side JS me hai (by design public hai), lekin agar RLS enable nahi hai to koi bhi:
- Sab tables read kar sakta hai
- Sab PDFs ke URLs nikaal sakta hai

## Attack
```bash
curl "https://sarergpgiwmgbsinbznr.supabase.co/rest/v1/subjects?select=*" \
  -H "apikey: <ANON_KEY>" \
  -H "Authorization: Bearer <ANON_KEY>"
