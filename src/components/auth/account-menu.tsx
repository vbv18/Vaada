"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { UserRound } from "lucide-react";
import type { AuthText } from "@/components/landing/content";
import { buttonVariants } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

export function AccountMenu({ email, text }: { email: string | null; text: AuthText }) {
    const router = useRouter();
    const [failed, setFailed] = useState(false);

    async function signOut() {
        setFailed(false);
        const response = await fetch("/api/session", { method: "DELETE" }).catch(() => null);
        if (response?.ok) router.refresh();
        else setFailed(true);
    }

    return (
        <div className="relative">
            <DropdownMenu>
                <DropdownMenuTrigger
                    aria-label={text.account}
                    className={cn(
                        buttonVariants({ variant: "outline" }),
                        "border-input bg-card hover:bg-accent size-11",
                    )}
                >
                    <UserRound className="size-5" strokeWidth={1.5} />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-auto max-w-72 min-w-48">
                    <DropdownMenuGroup>
                        {email && (
                            <DropdownMenuLabel className="px-3 py-2 text-sm break-all">
                                {email}
                            </DropdownMenuLabel>
                        )}
                        <DropdownMenuItem className="min-h-11 px-3" onClick={signOut}>
                            {text.signOut}
                        </DropdownMenuItem>
                    </DropdownMenuGroup>
                </DropdownMenuContent>
            </DropdownMenu>
            <div role="alert">
                {failed && (
                    <p className="bg-popover absolute top-full right-0 z-10 mt-2 w-72 rounded-lg border p-3 text-sm shadow-md">
                        {text.signOutFailed}
                    </p>
                )}
            </div>
        </div>
    );
}
