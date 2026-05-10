import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Дані потрібно замінити на реальні з Firebase Console
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "gosti-project.firebaseapp.com",
  projectId: "gosti-project",
  storageBucket: "gosti-project.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);