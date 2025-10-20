
// firebase.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { 
  getAuth, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword 
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { 
  getFirestore, 
  collection, 
  addDoc 
  , getDocs
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

// 🔥 Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDCdRi82kD5QbW1MH5hlT-2v0uFnbtsbuc",
  authDomain: "fir-prpject-bf0dd.firebaseapp.com",
  projectId: "fir-prpject-bf0dd",
  storageBucket: "fir-prpject-bf0dd.firebasestorage.app",
  messagingSenderId: "1000643466441",
  appId: "1:1000643466441:web:962ea75e47d530bd632918",
  measurementId: "G-7YZGF3SR2T"
};

// ✅ Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// ✅ Export for use in other files
export { auth, db, getFirestore, getDocs,collection, addDoc, createUserWithEmailAndPassword, signInWithEmailAndPassword };
