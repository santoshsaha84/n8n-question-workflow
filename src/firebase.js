import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyA9wgRZeaQ5kdIaNJw9Wehz726MWnrhmvQ",
    authDomain: "n8n-question-workflow-demo.firebaseapp.com",
    projectId: "n8n-question-workflow-demo",
    storageBucket: "n8n-question-workflow-demo.firebasestorage.app",
    messagingSenderId: "557854316500",
    appId: "1:557854316500:web:daf8c2b98415cdd0bee841"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
