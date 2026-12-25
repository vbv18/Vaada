import {
    Courier_Prime,
    Libre_Baskerville,
    Noto_Sans_Devanagari,
    Noto_Serif_Devanagari,
    Sacramento,
    Tiro_Devanagari_Hindi,
} from "next/font/google";

// The Latin fonts have no ₹. Without adjustFontFallback: false, Arial would supply it.
const typewriter = Courier_Prime({
    weight: ["400", "700"],
    subsets: ["latin"],
    variable: "--font-typewriter",
    adjustFontFallback: false,
});
const heading = Libre_Baskerville({
    weight: "700",
    subsets: ["latin"],
    variable: "--font-baskerville",
    adjustFontFallback: false,
});
const signature = Sacramento({
    weight: "400",
    subsets: ["latin"],
    variable: "--font-sacramento",
    adjustFontFallback: false,
});

// Hindi fonts download only when a page uses their characters.
const typewriterHi = Noto_Sans_Devanagari({
    weight: ["400", "700"],
    subsets: ["devanagari"],
    variable: "--font-typewriter-hi",
    adjustFontFallback: false,
    preload: false,
});
const headingHi = Noto_Serif_Devanagari({
    weight: "700",
    subsets: ["devanagari"],
    variable: "--font-heading-hi",
    adjustFontFallback: false,
    preload: false,
});
const signatureHi = Tiro_Devanagari_Hindi({
    weight: "400",
    style: "italic",
    subsets: ["devanagari"],
    variable: "--font-signature-hi",
    adjustFontFallback: false,
    preload: false,
});

export const fontVariables = [typewriter, heading, signature, typewriterHi, headingHi, signatureHi]
    .map((font) => font.variable)
    .join(" ");
