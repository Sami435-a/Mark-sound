// Firebase web-app config for project mark-sound-b4dbc (this config is public by design; access is protected by firestore.rules).
// 2) ADMIN_EMAIL must be the email of the admin user you create in Firebase Authentication.
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";

export const ADMIN_EMAIL = "markostadele1992@gmail.com";

const firebaseConfig = {
  apiKey: "AIzaSyDTBI8HT3BN1cNIfznx2JBN6YyD2zwCbgo",
  authDomain: "mark-sound-b4dbc.firebaseapp.com",
  databaseURL: "https://mark-sound-b4dbc-default-rtdb.firebaseio.com",
  projectId: "mark-sound-b4dbc",
  storageBucket: "mark-sound-b4dbc.firebasestorage.app",
  messagingSenderId: "195062885582",
  appId: "1:195062885582:web:3d5b9e3cfbc34c7ece349f",
  measurementId: "G-EBGX686SSH"
};

export const configured = !firebaseConfig.apiKey.startsWith("PASTE");
let db = null, auth = null;
if (configured) { const app = initializeApp(firebaseConfig); db = getFirestore(app); auth = getAuth(app); }
export { db, auth };
