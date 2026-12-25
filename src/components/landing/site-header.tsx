import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { AccountMenu } from "@/components/auth/account-menu";
import { GoogleSignInButton } from "@/components/auth/google-sign-in-button";
import { buttonVariants } from "@/components/ui/button";
import { getUser } from "@/lib/session";
import { cn } from "@/lib/utils";
import type { AuthText, Content, Language } from "./content";

const languages = [
    { code: "en", href: "/", name: "English" },
    { code: "hi", href: "/hi", name: "हिन्दी" },
] as const;

async function Account({ text }: { text: AuthText }) {
    const user = await getUser();
    return user ? (
        <AccountMenu email={user.email} text={text} />
    ) : (
        <GoogleSignInButton text={text} />
    );
}

export function SiteHeader({ language, text }: { language: Language; text: Content }) {
    return (
        <header className="border-b">
            <div className="mx-auto flex max-w-[75rem] items-center justify-between gap-2 px-4 py-3 md:px-6 lg:px-8">
                <Link
                    href={language === "hi" ? "/hi" : "/"}
                    lang="en"
                    className="font-signature text-primary flex min-h-11 items-center text-[2rem] leading-none"
                >
                    Vaada
                </Link>
                <div className="flex items-center gap-1 sm:gap-4">
                    <nav aria-label={text.languages} className="flex">
                        {languages.map(({ code, href, name }) => (
                            <Link
                                key={code}
                                href={href}
                                lang={code}
                                hrefLang={code}
                                aria-current={code === language ? "page" : undefined}
                                className={cn(
                                    buttonVariants({ variant: "ghost" }),
                                    "hover:bg-accent aria-[current=page]:text-primary h-11 min-w-11 px-2 underline-offset-4 aria-[current=page]:underline max-sm:aria-[current=page]:hidden",
                                )}
                            >
                                {name}
                            </Link>
                        ))}
                    </nav>
                    <Suspense
                        fallback={
                            <div className="bg-muted h-11 w-22 rounded-lg sm:w-44" aria-hidden />
                        }
                    >
                        <Account text={text.auth} />
                    </Suspense>
                    <a
                        href="https://github.com/vbv18/Vaada"
                        target="_blank"
                        rel="noreferrer"
                        aria-label={text.github}
                        className={cn(
                            buttonVariants(),
                            "bg-github text-github-foreground hover:bg-github-hover h-11 min-w-11 gap-1.5 text-xs",
                        )}
                    >
                        <Image src="/github.svg" alt="" width={16} height={16} />
                        <span className="max-sm:hidden">GitHub</span>
                    </a>
                </div>
            </div>
        </header>
    );
}
