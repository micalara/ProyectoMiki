// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
     apiKey: "AIzaSyAooQaGFE4KCcUQr-ngMi7TfdWZ3wbItj0",
     authDomain: "tiendamiki-dd31d.firebaseapp.com",
     projectId: "tiendamiki-dd31d",
     storageBucket: "tiendamiki-dd31d.firebasestorage.app",
     messagingSenderId: "564062317270",
     appId: "1:564062317270:web:bffce420b82ebb4f0eb777"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Para el login
const auth = getAuth(app);
export {db, auth};