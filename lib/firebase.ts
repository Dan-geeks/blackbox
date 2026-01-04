// lib/firebase.ts
import { initializeApp, getApps } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAVi3eUeQyBVog_CGEvK_OwO41-QxklwZc",
  authDomain: "stkpush-cff51.firebaseapp.com",
  databaseURL: "https://stkpush-cff51-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "stkpush-cff51",
  storageBucket: "stkpush-cff51.firebasestorage.app",
  messagingSenderId: "567137630101",
  appId: "1:567137630101:web:e8f5b6165bef6c7131289c",
  measurementId: "G-KBZY43R5RV"
};

// Initialize Firebase (only once)
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };
