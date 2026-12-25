"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { AuthText } from "@/components/landing/content";

const loadFirebase = () => import("@/lib/firebase/client");

function errorMessage(error: unknown, text: AuthText) {
    const code = error instanceof Error && "code" in error ? error.code : null;
    if (code === "auth/popup-closed-by-user" || code === "auth/cancelled-popup-request") {
        return text.closed;
    }
    return code === "auth/popup-blocked" ? text.blocked : text.failed;
}

export function useGoogleSignIn(text: AuthText) {
    const router = useRouter();
    const [pending, setPending] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Load early: a popup opened long after the click would be blocked.
    useEffect(() => {
        loadFirebase().catch(() => {}); // a click tries again and reports the failure
    }, []);

    async function signIn() {
        setPending(true);
        setError(null);
        try {
            const { signInWithGoogle } = await loadFirebase();
            await signInWithGoogle();
            router.refresh();
        } catch (cause) {
            setError(errorMessage(cause, text));
        } finally {
            setPending(false);
        }
    }

    return { signIn, pending, error };
}
