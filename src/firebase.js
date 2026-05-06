import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBSKGCK_yHmAqnXNpXcllmA62SvI0iJPDU",
  authDomain: "satmata.firebaseapp.com",
  projectId: "satmata",
  storageBucket: "satmata.firebasestorage.app",
  messagingSenderId: "55454763392",
  appId: "1:55454763392:web:fa40456096064c78185965",
  measurementId: "G-BWJ7K9D4DZ"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();
const db = getFirestore(app);

export { app, analytics, auth, provider, db };
