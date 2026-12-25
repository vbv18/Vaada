"use client";

import Image from "next/image";
import type { AuthText } from "@/components/landing/content";
import { Button } from "@/components/ui/button";
import { useGoogleSignIn } from "./use-google-sign-in";

export function GoogleSignInButton({ text }: { text: AuthText }) {
    const { signIn, pending, error } = useGoogleSignIn(text);

    return (
        <div className="relative">
            <Button
                variant="outline"
                className="border-input bg-card hover:bg-accent h-11 gap-1.5 px-2 text-xs"
                disabled={pending}
                onClick={signIn}
            >
                <Image src="/google.svg" alt="" width={16} height={16} />
                {pending ? (
                    text.signingIn
                ) : (
                    <>
                        <span className="sm:hidden">{text.signInShort}</span>
                        <span className="max-sm:hidden">{text.signIn}</span>
                    </>
                )}
            </Button>
            <div role="alert">
                {error && (
                    <p className="bg-popover absolute top-full right-0 z-10 mt-2 w-72 rounded-lg border p-3 text-sm shadow-md">
                        {error}
                    </p>
                )}
            </div>
        </div>
    );
}
