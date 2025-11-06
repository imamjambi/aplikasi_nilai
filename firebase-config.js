// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAtyLjZpMPscNCDxEdHBu3A7wf_3gc-o3M",
  authDomain: "aplikasi-nilai-mahasiswa-4572a.firebaseapp.com",
  projectId: "aplikasi-nilai-mahasiswa-4572a",
  storageBucket: "aplikasi-nilai-mahasiswa-4572a.firebasestorage.app",
  messagingSenderId: "103565379527",
  appId: "1:103565379527:web:245924965d431fe2dfbbe2",
  measurementId: "G-B5245N8N3D"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);

export { app, analytics, db };