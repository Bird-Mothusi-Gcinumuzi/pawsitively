// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBN9l0rFJzUFUbFN6fU4mRWaTRhqymglA8",
  authDomain: "pawsitively-8827a.firebaseapp.com",
  projectId: "pawsitively-8827a",
  storageBucket: "pawsitively-8827a.firebasestorage.app",
  messagingSenderId: "560708161090",
  appId: "1:560708161090:web:e1f0952fa83010738c67db",
  measurementId: "G-GXDLR75G8H"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Get instances of Firebase services
const auth = getAuth(app);
const db = getFirestore(app);
export { app, auth, db, analytics };