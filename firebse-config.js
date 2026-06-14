import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyDXhtmdw4BQ53TDqy7Mx-cvkq9tm5PkAcA",
    authDomain: "hostel-management-2810.firebaseapp.com",
    projectId: "hostel-management-2810",
    storageBucket: "hostel-management-2810.firebasestorage.app",
    messagingSenderId: "261045782251",
    appId: "1:261045782251:web:8adcc467582cef0b36e0ae",
    measurementId: "G-ZLV7LPS6K3"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);