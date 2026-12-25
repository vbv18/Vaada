import { ResultTag } from "@/components/result-tag";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import type { Content } from "./content";
import { DataText } from "./data-text";
import { Section } from "./section";

// Same order as content.problem.facts
const factSources = [
    "https://www.business-standard.com/finance/insurance/misselling-grievances-against-life-insurers-up-14-in-fy25-says-irdai-126010101087_1.html",
    "https://www.businesstoday.in/personal-finance/story/life-insurance-policy-not-what-you-expected-heres-how-to-cancel-it-during-the-30-day-free-look-period-564757-2026-10-31",
];

export function Problem({ text }: { text: Content["problem"] }) {
    return (
        <Section title={text.title} className="border-t-0">
            <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-7">
                    <p className="max-w-[66ch]">{text.text}</p>
                    <h3 className="mt-8 text-lg leading-[1.4]">{text.wondering}</h3>
                    <ul className="border-primary mt-3 space-y-3 border-l-2 pl-5 text-lg">
                        {text.questions.map((question) => (
                            <li key={question}>{question}</li>
                        ))}
                    </ul>
                </div>
                <div className="space-y-8 lg:col-span-5">
                    {text.facts.map((fact, index) => (
                        <div key={fact.title}>
                            <h3 className="text-lg leading-[1.4]">{fact.title}</h3>
                            <p className="mt-2">
                                <DataText>{fact.text}</DataText>
                            </p>
                            <a
                                href={factSources[index]}
                                target="_blank"
                                rel="noreferrer"
                                className="text-primary inline-flex min-h-11 items-center text-sm underline underline-offset-4"
                            >
                                {fact.source}
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </Section>
    );
}

export function Answers({ text, note }: { text: Content["answers"]; note: string }) {
    const results = ["matches", "doesnt_match", "ask_in_writing"] as const;
    return (
        <Section title={text.title}>
            <p className="text-muted-foreground mt-2 text-sm">{note}</p>
            <ul className="mt-6 divide-y">
                {results.map((result) => {
                    const { label, quote, meaning, next } = text[result];
                    return (
                        <li
                            key={result}
                            className="grid gap-3 py-6 lg:grid-cols-12 lg:items-center lg:gap-12"
                        >
                            <div className="lg:col-span-3">
                                <ResultTag result={result} label={label} />
                            </div>
                            <blockquote lang="en" className="text-lg lg:col-span-4">
                                “{quote}”
                            </blockquote>
                            <div className="lg:col-span-5">
                                <p>{meaning}</p>
                                <p className="text-muted-foreground mt-1">{next}</p>
                            </div>
                        </li>
                    );
                })}
            </ul>
        </Section>
    );
}

export function HowItWorks({ text }: { text: Content }) {
    return (
        <Section title={text.how.title}>
            <ol className="mt-8 grid gap-8 md:grid-cols-3 lg:gap-12">
                {text.how.steps.map((step, index) => (
                    <li key={step.title} className="flex gap-4">
                        <span
                            aria-hidden
                            className="font-heading text-primary text-[1.625rem] leading-none font-bold"
                        >
                            {index + 1}
                        </span>
                        <div>
                            <h3 className="text-lg leading-[1.4]">{step.title}</h3>
                            <p className="mt-2">
                                <DataText>{step.text}</DataText>
                            </p>
                        </div>
                    </li>
                ))}
            </ol>
            <div className="mt-12 border-t pt-8">
                <h3 className="text-lg leading-[1.4]">{text.memoryTitle}</h3>
                <p className="mt-2 max-w-[66ch]">{text.memoryText}</p>
            </div>
        </Section>
    );
}

export function Benefits({ text }: { text: Content["benefits"] }) {
    return (
        <Section title={text.title}>
            <dl className="mt-6 divide-y">
                {text.items.map((item) => (
                    <div key={item.title} className="grid gap-2 py-5 lg:grid-cols-12 lg:gap-12">
                        <dt className="font-heading text-lg leading-[1.4] font-bold lg:col-span-5">
                            {item.title}
                        </dt>
                        <dd className="lg:col-span-7">{item.text}</dd>
                    </div>
                ))}
            </dl>
        </Section>
    );
}

export function Trust({ text }: { text: Content["trust"] }) {
    return (
        <Section title={text.title} className="bg-muted">
            <ul className="mt-8 grid gap-8 md:grid-cols-3 lg:gap-12">
                {text.items.map((item) => (
                    <li key={item.title}>
                        <h3 className="text-lg leading-[1.4]">{item.title}</h3>
                        <p className="mt-2">{item.text}</p>
                    </li>
                ))}
            </ul>
        </Section>
    );
}

export function Questions({ text }: { text: Content["faq"] }) {
    return (
        <Section title={text.title}>
            <Accordion className="mt-6 max-w-[45rem]">
                {text.items.map((item) => (
                    <AccordionItem key={item.question} value={item.question}>
                        <AccordionTrigger className="min-h-11 items-center gap-4 py-4 text-lg leading-[1.4]">
                            {item.question}
                        </AccordionTrigger>
                        <AccordionContent className="pb-5 text-base leading-[1.65]">
                            <p>{item.answer}</p>
                        </AccordionContent>
                    </AccordionItem>
                ))}
            </Accordion>
        </Section>
    );
}
