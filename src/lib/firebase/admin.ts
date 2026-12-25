import "server-only";
import { cert, getApps, initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";

function createApp() {
    const json = process.env.FIREBASE_SERVICE_ACCOUNT;
    if (!json) throw new Error("FIREBASE_SERVICE_ACCOUNT is not configured");
    return initializeApp({ credential: cert(JSON.parse(json)) });
}

export function adminAuth() {
    return getAuth(getApps()[0] ?? createApp());
}
