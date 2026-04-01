// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDbPs6M1JTS-Atyh1ydXDHadtsTzySR8jc",
  authDomain: "question-papers-7d653.firebaseapp.com",
  projectId: "question-papers-7d653",
  storageBucket: "question-papers-7d653.firebasestorage.app",
  messagingSenderId: "945030298597",
  appId: "1:945030298597:web:152314d9008a3ae9874d0c",
  measurementId: "G-P4FH8G0QW7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);
const auth = getAuth(app);

export { app, analytics, db, auth };