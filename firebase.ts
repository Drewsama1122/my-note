import { initializeApp, getApp, getApps } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDw7s2GoJiwKTza6mFeZdzNgGmKVhoe0gM",
  authDomain: "my-note-d5950.firebaseapp.com",
  projectId: "my-note-d5950",
  storageBucket: "my-note-d5950.firebasestorage.app",
  messagingSenderId: "546003858360",
  appId: "1:546003858360:web:c55a2e9e491bd5b6e2554d",
  measurementId: "G-QR9T7V4E3Y"
};
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);
export { db };
