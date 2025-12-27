

firebase.initializeApp(firebaseConfig);
const db = firebase.database();


// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyD5VOI8pHbX9-ea1XISTIfjg8_tqo5ov3k",
  authDomain: "adinath-seat-booking.firebaseapp.com",
  projectId: "adinath-seat-booking",
  storageBucket: "adinath-seat-booking.firebasestorage.app",
  messagingSenderId: "116327302000",
  appId: "1:116327302000:web:65fdfb24094cd2225d05b5",
  measurementId: "G-T2PR7D4LG7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);