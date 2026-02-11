import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
    apiKey: "AIzaSyANCVaH1hoMMJEcZKvhuvE40QzFjHxAaSI",
    authDomain: "bd-lms.firebaseapp.com",
    projectId: "bd-lms",
    storageBucket: "bd-lms.firebasestorage.app",
    messagingSenderId: "748989165745",
    appId: "1:748989165745:web:d6ef3e6d440e5881ce7290"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const rtdb = getDatabase(app);

export default app;
