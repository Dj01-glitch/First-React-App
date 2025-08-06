// Import Firebase core services
import { initializeApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
  FacebookAuthProvider,
  RecaptchaVerifier,
} from "firebase/auth";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";      // ✅ Firestore
import { getStorage } from "firebase/storage";           // ✅ Storage

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAg1X5PdtbZNHfeVZK286wOHq8DOq-k8J4",
  authDomain: "clone-93240.firebaseapp.com",
  projectId: "clone-93240",
  storageBucket: "clone-93240.appspot.com",
  messagingSenderId: "845020930852",
  appId: "1:845020930852:web:d29972d3d8a322632789b1",
  measurementId: "G-XJKWJPZ21S"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// ✅ Core Services
const auth = getAuth(app);
const db = getFirestore(app);        // 🔹 Firestore instance
const storage = getStorage(app);     // 🔹 Storage instance

// ✅ Providers
const googleProvider = new GoogleAuthProvider();
const facebookProvider = new FacebookAuthProvider();
facebookProvider.setCustomParameters({ display: "popup" });

// ✅ reCAPTCHA setup
const setupRecaptcha = (elementId) => {
  window.recaptchaVerifier = new RecaptchaVerifier(
    elementId,
    {
      size: "invisible",
      callback: (response) => {
        console.log("Recaptcha resolved:", response);
      },
    },
    auth
  );
};

// ✅ Export everything needed
export {
  app,
  auth,
  db,
  storage,
  googleProvider,
  facebookProvider,
  setupRecaptcha,
};
