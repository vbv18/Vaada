import type { Metadata } from "next";
import { LandingPage } from "@/components/landing/landing-page";

export const metadata: Metadata = {
    title: "Vaada: क्या मुझे यही बताया गया था?",
    description: "Vaada बीमा बेचते समय कही गई बातों को पॉलिसी के दस्तावेज़ से मिलाकर फ़र्क दिखाता है।",
};

export default function HindiHome() {
    return <LandingPage language="hi" />;
}
