// src/firebase/config.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";       // Kimlik doğrulama servisi
import { getFirestore } from "firebase/firestore"; // Veritabanı servisi
import { getStorage } from "firebase/storage";     // Depolama servisi

const firebaseConfig = {
  apiKey: "AIzaSyA1WgYcZ99-yzUQZXEQz98EMmz-K89-QV4",
  authDomain: "pet-love-f3f43.firebaseapp.com",
  projectId: "pet-love-f3f43",
  storageBucket: "pet-love-f3f43.firebasestorage.app",
  messagingSenderId: "567072184786",
  appId: "1:567072184786:web:7158e262262433b0e0500b",
  measurementId: "G-QYYN1HJE60"
};

// Uygulamayı başlat
const app = initializeApp(firebaseConfig);

// Servisleri dışa aktar (Burası ÇOK ÖNEMLİ)
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;