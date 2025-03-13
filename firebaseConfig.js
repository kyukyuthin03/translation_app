// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAVImCdqIawFwDYY-KjZLdXD1a3N5vMLmg",
  authDomain: "myapp-14eea.firebaseapp.com",
  projectId: "myapp-14eea",
  storageBucket: "myapp-14eea.firebasestorage.app",
  messagingSenderId: "902858898930",
  appId: "1:902858898930:web:e88cf658442ccbc7087f6b",
  measurementId: "G-PBZMQQG2RP"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);

export { db };