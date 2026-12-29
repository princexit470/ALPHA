// config.js — ALL API keys centralized
// ⚠️ Ye file public hai (client-side). Real security Firebase Rules + Supabase RLS se aati hai.

const FIREBASE_CONFIG = {
  apiKey: "AIzaSyCJTq-oUkgUC3OEMjQ61E011KO8M9psxAA",
  authDomain: "image-converter-pro-fwcnf.firebaseapp.com",
  databaseURL: "https://image-converter-pro-fwcnf-default-rtdb.firebaseio.com",
  projectId: "image-converter-pro-fwcnf",
  storageBucket: "image-converter-pro-fwcnf.firebasestorage.app",
  messagingSenderId: "913939299859",
  appId: "1:913939299859:web:083458d77f20c2d5f289e6"
};

const SUPABASE_URL = "https://sarergpgiwmgbsinbznr.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNhcmVyZ3BnaXdtZ2JzaW5iem5yIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTgyOTUxMzcsImV4cCI6MjExMzg3MTEzN30.1WcSCAYY2LYQ2nL5cNvM0h14LIReFdUPbwoeppUjv8w";
const SUPABASE_BUCKET = "Alpha pdf";

const CLOUDINARY_CLOUD_NAME = "dl4pbclvi";
const CLOUDINARY_UPLOAD_PRESET = "princexit_upload";

// Admin email (client-side check — server-side rules bhi lagao!)
const ADMIN_EMAIL = "princekvishwakarma@yahoo.com";

window.ALPHA_CONFIG = {
  FIREBASE_CONFIG,
  SUPABASE_URL,
  SUPABASE_ANON_KEY,
  SUPABASE_BUCKET,
  CLOUDINARY_CLOUD_NAME,
  CLOUDINARY_UPLOAD_PRESET,
  ADMIN_EMAIL,
};
