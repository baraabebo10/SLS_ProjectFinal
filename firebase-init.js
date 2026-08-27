import { initializeApp } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-auth.js";

// Firebase web config is public by design; access is controlled by Firebase
// security rules and API key restrictions, not by hiding these values.
const firebaseConfig = {
    apiKey: "AIzaSyCiPmGvyNPMg0DzKMWe6AHIFtwD6HJIXQU",
    authDomain: "zen-quest-2.firebaseapp.com",
    projectId: "zen-quest-2",
    storageBucket: "zen-quest-2.appspot.com",
    messagingSenderId: "140628347308",
    appId: "1:140628347308:web:0caa0fc2446b9941485209",
    measurementId: "G-JPLCY511FR"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
