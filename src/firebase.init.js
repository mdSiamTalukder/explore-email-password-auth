// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCZ91mpz5xAuXqCs7emMxL6pfKILPes-vg",
  authDomain: "explore-email-password-a-d84a3.firebaseapp.com",
  projectId: "explore-email-password-a-d84a3",
  storageBucket: "explore-email-password-a-d84a3.firebasestorage.app",
  messagingSenderId: "805538679960",
  appId: "1:805538679960:web:d55c3f23dda5b4e01814ed"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);