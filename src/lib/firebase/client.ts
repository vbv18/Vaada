import { getApp, getApps, initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth";

// Browser only. This config is public by design.
const firebaseConfig = {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: "vaada-7b7ca.firebaseapp.com",
    projectId: "vaada-7b7ca",
    storageBucket: "vaada-7b7ca.firebasestorage.app",
    messagingSenderId: "539392508430",
    appId: "1:539392508430:web:ef36160decd12d3b94325f",
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
const auth = getAuth(app);

export async function signInWithGoogle() {
    const { user } = await signInWithPopup(auth, new GoogleAuthProvider());
    try {
        const response = await fetch("/api/session", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ idToken: await user.getIdToken() }),
        });
        if (!response.ok) throw new Error("Could not start a session");
    } finally {
        await signOut(auth); // from here on, the cookie is the session
    }
}
