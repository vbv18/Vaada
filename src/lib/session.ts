import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { adminAuth } from "@/lib/firebase/admin";

export const SESSION_COOKIE = "session";

/** The signed-in user, or null. Checked once per request. */
export const getUser = cache(async () => {
    const cookie = (await cookies()).get(SESSION_COOKIE)?.value;
    if (!cookie) return null;
    const auth = adminAuth();
    try {
        const { uid, email } = await auth.verifySessionCookie(cookie, true);
        return { uid, email: email ?? null };
    } catch {
        return null;
    }
});

/** The signed-in user's Firebase ID, or null. */
export async function getUserId() {
    return (await getUser())?.uid ?? null;
}
