import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.4/firebase-app.js";
import { getAuth, GoogleAuthProvider } from "https://www.gstatic.com/firebasejs/10.12.4/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.4/firebase-firestore.js";

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBfpPOwLThiogiPnu3s6k03ouOqdVTpSEk",
  authDomain: "instamine-c52a1.firebaseapp.com",
  databaseURL: "https://instamine-c52a1-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "instamine-c52a1",
  storageBucket: "instamine-c52a1.firebasestorage.app",
  messagingSenderId: "651174064435",
  appId: "1:651174064435:web:86b4d3c397a80a9c074e46",
  measurementId: "G-2HR7Y7VMX1"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const db = getFirestore(app);
