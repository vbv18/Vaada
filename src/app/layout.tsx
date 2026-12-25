import type { Metadata } from "next";
import AgentationToolbar from "@/components/agentation";
import { fontVariables } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
    title: "Vaada: is this what I was told?",
    description:
        "Vaada compares an insurance pitch with the policy document and shows you where they differ.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html lang="en" className={`${fontVariables} h-full antialiased`}>
            <body className="flex min-h-full flex-col">
                {children}
                <AgentationToolbar />
            </body>
        </html>
    );
}
