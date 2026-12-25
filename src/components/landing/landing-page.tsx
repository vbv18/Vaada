import { Suspense } from "react";
import { TopographyBackground } from "@/components/animate-ui/backgrounds/topography";
import { buttonVariants } from "@/components/ui/button";
import { getUser } from "@/lib/session";
import { cn } from "@/lib/utils";
import { CheckPolicyButton } from "./check-policy-button";
import { content, type Content, type Language } from "./content";
import { SampleEvidence } from "./sample-evidence";
import { Section } from "./section";
import { Answers, Benefits, HowItWorks, Problem, Questions, Trust } from "./sections";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

async function CheckPolicy({ text }: { text: Content }) {
    // The new-check page doesn't exist yet, so a signed-in user gets a plain answer, not a dead link.
    if (await getUser()) return <p className="basis-full text-sm">{text.notOpen}</p>;
    return <CheckPolicyButton label={text.checkPolicy} text={text.auth} />;
}

function Actions({ text }: { text: Content }) {
    return (
        <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
                href="#sample"
                className={cn(buttonVariants(), "hover:bg-primary-hover h-11 px-5 text-base")}
            >
                {text.seeSample}
            </a>
            <Suspense fallback={<div className="bg-muted h-11 w-48 rounded-lg" aria-hidden />}>
                <CheckPolicy text={text} />
            </Suspense>
        </div>
    );
}

export function LandingPage({ language }: { language: Language }) {
    const text = content[language];

    return (
        <div lang={language} className="flex flex-1 flex-col">
            <a
                href="#content"
                className="bg-popover sr-only z-20 rounded-lg focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:p-3"
            >
                {text.skip}
            </a>
            <SiteHeader language={language} text={text} />

            <main id="content" tabIndex={-1} className="flex-1 outline-none">
                <section className="relative isolate overflow-hidden border-b">
                    <TopographyBackground
                        aria-hidden
                        className="text-contour pointer-events-none absolute inset-0 -z-10"
                        levels={12}
                        speed={0.4}
                        interactive={false}
                    />
                    <div className="mx-auto max-w-[75rem] px-4 py-16 md:px-6 md:py-28 lg:px-8">
                        <h1 className="lang-hi:leading-[1.3] max-w-[14ch] text-4xl leading-[1.1] md:text-6xl">
                            {text.title}
                        </h1>
                        <p className="font-signature text-primary lang-hi:text-2xl lang-hi:leading-normal lang-hi:max-w-none md:lang-hi:text-3xl mt-6 max-w-[26ch] text-[2rem] leading-[1.2] md:text-[2.75rem]">
                            {text.tagline}
                        </p>
                        <p className="mt-6 max-w-[48ch] text-lg leading-[1.65]">{text.intro}</p>
                        <Actions text={text} />
                    </div>
                </section>

                <Problem text={text.problem} />
                <SampleEvidence text={text} />
                <Answers text={text.answers} note={text.sampleNote} />
                <HowItWorks text={text} />
                <Benefits text={text.benefits} />
                <Trust text={text.trust} />
                <Questions text={text.faq} />
                <Section title={text.closing.title}>
                    <p className="mt-3 max-w-[66ch]">{text.closing.text}</p>
                    <Actions text={text} />
                </Section>
            </main>

            <SiteFooter text={text} />
        </div>
    );
}
