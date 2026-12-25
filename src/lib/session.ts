import "server-only";
import { cookies } from "next/headers";
import { adminAuth } from "@/lib/firebase/admin";

export const SESSION_COOKIE = "session";

/** The signed-in user's Firebase ID, or null. */
export async function getUserId() {
    const cookie = (await cookies()).get(SESSION_COOKIE)?.value;
    if (!cookie) return null;
    const auth = adminAuth();
    try {
        return (await auth.verifySessionCookie(cookie, true)).uid;
    } catch {
        return null;
    }
}
