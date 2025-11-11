import { getAuth } from "firebase/auth";
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCP-PPPg6tGf2yHdiojqD2ZjM_u3fpveaI",
  authDomain: "smart-deals-a7c67.firebaseapp.com",
  projectId: "smart-deals-a7c67",
  storageBucket: "smart-deals-a7c67.firebasestorage.app",
  messagingSenderId: "697365731479",
  appId: "1:697365731479:web:6a8a4b410eaad062d5f1d2",
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
