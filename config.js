// config.js — Alpha App Config (ED hub project)

const FIREBASE_CONFIG = {
  apiKey: "AIzaSyD1QzEaUc2NXPL17VveRHMVvLTbMQT1epQ",
  authDomain: "ed-hub-562bb.firebaseapp.com",
  databaseURL: "https://ed-hub-562bb-default-rtdb.firebaseio.com",
  projectId: "ed-hub-562bb",
  storageBucket: "ed-hub-562bb.firebasestorage.app",
  messagingSenderId: "1005539549129",
  appId: "1:1005539549129:web:edfb5a0d2e4e6f2ab41218"
};

const SUPABASE_URL = "https://sarergpgiwmgbsinbznr.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNhcmVyZ3BnaXdtZ2JzaW5iem5yIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTgyOTUxMzcsImV4cCI6MjExMzg3MTEzN30.1WcSCAYY2LYQ2nL5cNvM0h14LIReFdUPbwoeppUjv8w";
const SUPABASE_BUCKET = "Alpha pdf";

const CLOUDINARY_CLOUD_NAME = "dl4pbclvi";
const CLOUDINARY_UPLOAD_PRESET = "princexit_upload";

const ADMIN_EMAIL = "princekvishwakarma@yahoo.com";
const VAPID_KEY = "BEmiM9_-ZKwXX6zIrp__NZ7XtCX_pR3KiOJOXFPpLPQ7CnLTOcWDgAAcklThwqDboiVgHiv-keTylyr9x6U4hSs";

window.ALPHA_CONFIG = {
  FIREBASE_CONFIG,
  SUPABASE_URL,
  SUPABASE_ANON_KEY,
  SUPABASE_BUCKET,
  CLOUDINARY_CLOUD_NAME,
  CLOUDINARY_UPLOAD_PRESET,
  ADMIN_EMAIL,
  VAPID_KEY,
};
