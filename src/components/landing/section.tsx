import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionProps = { title: string; id?: string; className?: string; children: ReactNode };

export function Section({ title, id, className, children }: SectionProps) {
    return (
        <section id={id} className={cn("scroll-mt-6 border-t", className)}>
            <div className="mx-auto max-w-[75rem] px-4 py-12 md:px-6 md:py-20 lg:px-8">
                <h2 className="lang-hi:leading-[1.45] max-w-[32ch] text-[1.375rem] leading-[1.3] md:text-[1.625rem]">
                    {title}
                </h2>
                {children}
            </div>
        </section>
    );
}
