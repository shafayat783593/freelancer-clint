// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyBXbHEIwvJmO7VJyenn_3QceQmQl8LXMoY",
    authDomain: "freelance-task-8606e.firebaseapp.com",
    projectId: "freelance-task-8606e",
    storageBucket: "freelance-task-8606e.firebasestorage.app",
    messagingSenderId: "392289114472",
    appId: "1:392289114472:web:32f2d3de32c4648fad1edd"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app)