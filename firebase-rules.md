# 01 — Firebase Database Rules Missing

**Severity:** 🔴 Critical

## Issue
Bina rules ke koi bhi (anon) poora database read/write kar sakta hai:
- `users/` — sab students ka data
- `messages/` — sab chats
- `notifications/` — fake notifications
- `notes/`, `banners/` — content manipulate

## Fix — Firebase Console → Realtime Database → Rules

```json
{
  "rules": {
    "users": {
      "$uid": {
        ".read": "auth != null && (auth.uid == $uid || root.child('admins').child(auth.uid).exists())",
        ".write": "auth != null && (auth.uid == $uid || root.child('admins').child(auth.uid).exists())"
      }
    },
    "usernames": {
      "$name": {
        ".read": "auth != null",
        ".write": "auth != null && (!data.exists() || data.val() == auth.uid)"
      }
    },
    "admins": {
      ".read": "auth != null",
      ".write": false
    },
    "notifications": {
      ".read": "auth != null",
      ".write": "auth != null && root.child('admins').child(auth.uid).exists()"
    },
    "banners": { ".read": "auth != null", ".write": "auth != null && root.child('admins').child(auth.uid).exists()" },
    "batches": { ".read": "auth != null", ".write": "auth != null && root.child('admins').child(auth.uid).exists()" },
    "toppers": { ".read": "auth != null", ".write": "auth != null && root.child('admins').child(auth.uid).exists()" },
    "notes": { ".read": "auth != null", ".write": "auth != null && root.child('admins').child(auth.uid).exists()" },
    "supabase_pdfs": { ".read": "auth != null", ".write": "auth != null && root.child('admins').child(auth.uid).exists()" },
    "requests": {
      "$to": {
        ".read": "auth != null",
        ".write": "auth != null && $to == root.child('usernames').child(auth.token.name).val() || auth != null"
      }
    },
    "peers": { "$user": { ".read": "auth != null", ".write": "auth != null" } },
    "messages": { "$room": { ".read": "auth != null", ".write": "auth != null" } }
  }
}
