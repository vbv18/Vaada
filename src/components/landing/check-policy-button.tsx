"use client";

import { useGoogleSignIn } from "@/components/auth/use-google-sign-in";
import { Button } from "@/components/ui/button";
import type { AuthText } from "./content";

export function CheckPolicyButton({ label, text }: { label: string; text: AuthText }) {
    const { signIn, pending, error } = useGoogleSignIn(text);

    return (
        <>
            <Button
                variant="outline"
                className="border-input hover:bg-accent h-11 px-5 text-base"
                disabled={pending}
                onClick={signIn}
            >
                {pending ? text.signingIn : label}
            </Button>
            <p role="alert" className="basis-full text-sm empty:hidden">
                {error}
            </p>
        </>
    );
}
