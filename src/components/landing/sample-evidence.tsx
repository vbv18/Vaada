import { ResultTag } from "@/components/result-tag";
import type { Content } from "./content";
import { Section } from "./section";

/** One result from the made-up sample case. Quotes stay in the language they were said or written in. */
export function SampleEvidence({ text }: { text: Content }) {
    return (
        <Section id="sample" title={text.sampleTitle}>
            <p className="text-muted-foreground mt-2 text-sm">{text.sampleNote}</p>

            <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-5">
                    <h3 className="text-lg leading-[1.4]">{text.said}</h3>
                    <blockquote lang="en" className="mt-4 text-lg">
                        “<mark className="bg-mark text-foreground">Guaranteed 12% returns</mark>{" "}
                        every year.”
                    </blockquote>
                    <p className="text-muted-foreground mt-2 text-sm">{text.time}</p>
                    <div className="mt-6">
                        <ResultTag result="doesnt_match" label={text.answers.doesnt_match.label} />
                        <p className="mt-2">{text.answers.doesnt_match.meaning}</p>
                    </div>
                </div>

                <div className="lg:col-span-7">
                    <div className="flex items-baseline justify-between gap-4">
                        <h3 className="text-lg leading-[1.4]">{text.signed}</h3>
                        <p className="text-muted-foreground text-sm">{text.page}</p>
                    </div>
                    <div
                        lang="en"
                        className="bg-card mt-4 space-y-4 rounded-lg border px-5 py-6 md:px-8 md:py-8"
                    >
                        <p className="text-muted-foreground">
                            4.1 The Company will issue a benefit illustration with this policy.
                        </p>
                        <p>
                            <mark className="bg-mark text-foreground box-decoration-clone py-0.5 text-lg">
                                4.2 Returns are illustrative and not guaranteed. The actual amount
                                may be lower than the amount shown.
                            </mark>
                        </p>
                        <p className="text-muted-foreground">
                            4.3 Bonuses, if any, are declared by the Company each year.
                        </p>
                    </div>
                </div>
            </div>
        </Section>
    );
}
