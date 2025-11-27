import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyBFx1IULwbnHIN0A8vcv1dY36nymAZKq-w",
  authDomain: "banking-dashboard-app.firebaseapp.com",
  projectId: "banking-dashboard-app",
  storageBucket: "banking-dashboard-app.firebasestorage.app",
  messagingSenderId: "540985738196",
  appId: "1:540985738196:web:fcb89db1576573a12acc41",
};

const app = initializeApp(firebaseConfig);

// Export Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
