// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC3CfLd_Ye_szDqfft3WQD1NhYP8Kx2H60",
  authDomain: "ailes-b49b9.firebaseapp.com",
  projectId: "ailes-b49b9",
  storageBucket: "ailes-b49b9.firebasestorage.app",
  messagingSenderId: "433357710835",
  appId: "1:433357710835:web:fa0ffcb329e53bc58c1e86"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
export const db = getFirestore(app);

// Initialize Auth
export const auth = getAuth(app);

export default app;
