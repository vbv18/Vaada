export type Language = "en" | "hi";

const en = {
    skip: "Skip to content",
    languages: "Language",
    title: "Is this what I was told?",
    tagline: "What the salesperson said, next to what you signed.",
    intro: "They made promises. You signed a policy. Vaada checks if the two match, and shows you the page where they don't.",
    seeSample: "See a sample result",
    checkPolicy: "Check my policy",
    notOpen: "You're signed in. Checking your own policy isn't open yet.",
    problem: {
        title: "Promised out loud. Signed in small print.",
        text: "The pitch is quick and friendly. The policy is long and in English. It's easy to miss a difference until the day you need the money.",
        wondering: "Sound familiar?",
        questions: [
            "Are the returns really guaranteed?",
            "Can I take my money out any time?",
            "How long do I have to keep paying?",
        ],
        facts: [
            {
                title: "You're not alone",
                text: "Life insurers in India got **26,667 mis-selling complaints** in 2024-25. That's **14.3% more** than the year before.",
                source: "Business Standard, citing the regulator IRDAI",
            },
            {
                title: "You may still have time",
                text: "Most new life policies can be returned **within 30 days** of getting the document. Some charges apply.",
                source: "Business Today, on the free-look period",
            },
        ],
    },
    sampleTitle: "Here's the promise. Here's the clause.",
    sampleNote: "Made-up insurer, scripted call.",
    said: "What they said",
    signed: "What you signed",
    time: "1:42 in the call",
    page: "page 7",
    answers: {
        title: "Three clear answers. No jargon.",
        matches: {
            label: "Matches",
            quote: "You only pay for ten years.",
            meaning: "The document says this too.",
            next: "You get the page number. Read it yourself.",
        },
        doesnt_match: {
            label: "Doesn't match",
            quote: "Guaranteed 12% returns every year.",
            meaning: "The document says something different.",
            next: "You see the clause. Ask the company why.",
        },
        ask_in_writing: {
            label: "Ask in writing",
            quote: "You can take the money out any time.",
            meaning: "We couldn't confirm this. Ask them to put it in writing.",
            next: "You get the question. Copy it and send it.",
        },
    },
    how: {
        title: "Three steps. A few minutes.",
        steps: [
            {
                title: "Add the call",
                text: "**Up to 15 minutes**, in Hindi, Hinglish or English.",
            },
            {
                title: "Add the policy",
                text: "A PDF or photos, **up to 60 pages**.",
            },
            {
                title: "See them side by side",
                text: "Click a promise. Hear it, and see its clause.",
            },
        ],
    },
    memoryTitle: "No recording? Tell us what you remember.",
    memoryText: 'We\'ll compare it with the policy, and mark every result "From memory".',
    benefits: {
        title: "What you walk away with",
        items: [
            {
                title: "The clip",
                text: "Hear what was said, and when.",
            },
            {
                title: "The clause",
                text: "See it highlighted on the page. Show your family, or the company.",
            },
            {
                title: "The question",
                text: "Get one for every promise we couldn't confirm.",
            },
            {
                title: "The letter",
                text: "Still in time to return the policy? Get a letter to check, sign and send.",
            },
        ],
    },
    trust: {
        title: "Don't take our word for it",
        items: [
            {
                title: "We show our evidence",
                text: 'No clause, no "Doesn\'t match". Ever.',
            },
            {
                title: "We admit doubt",
                text: "Not sure? We say so, and tell you what to ask.",
            },
            {
                title: "We keep it private",
                text: "Only you can open your case.",
            },
        ],
    },
    faq: {
        title: "Good questions",
        items: [
            {
                question: "Can I check my own policy today?",
                answer: "Not yet. We're still building it. For now, sign in and look at the sample on this page.",
            },
            {
                question: "Which policies does it work with?",
                answer: "Life insurance policies in English, up to 60 pages.",
            },
            {
                question: "Can Vaada get it wrong?",
                answer: "Yes. It can miss a clause or misread one. So read the clause we show you before you act.",
            },
            {
                question: "Will the salesperson find out?",
                answer: "Not from us. Vaada never contacts your agent or the insurance company.",
            },
            {
                question: "What happens to my files?",
                answer: "We delete your case after 24 hours, or as soon as you ask. Sarvam, the AI company that reads your files for us, may keep a copy for up to 45 days. Our database backups may also last longer than 24 hours.",
            },
            {
                question: "Will Vaada tell me whether to keep the policy?",
                answer: "No. We show you the difference. The decision is yours.",
            },
        ],
    },
    closing: {
        title: "So, what did you really sign?",
        text: "See the sample first. No sign-in needed.",
    },
    disclaimer: "Vaada is not legal or financial advice.",
    madeBy: "Made by Vaibhav Garg",
    github: "Vaada on GitHub",
    privacy: "Vaada deletes cases after 24 hours, or as soon as you ask.",
    auth: {
        signIn: "Sign in with Google",
        signInShort: "Sign in",
        signingIn: "Signing in…",
        account: "Account",
        signOut: "Sign out",
        closed: "Sign-in wasn't finished. Try again when you're ready.",
        blocked: "Your browser blocked the Google window. Allow pop-ups, then try again.",
        failed: "Sign-in didn't work. Check your connection and try again.",
        signOutFailed: "You're still signed in. Check your connection and try again.",
    },
};

export type Content = typeof en;
export type AuthText = Content["auth"];

// Draft. A fluent Hindi speaker must review it before launch.
const hi: Content = {
    skip: "सीधे मुख्य सामग्री पर जाएँ",
    languages: "भाषा",
    title: "क्या मुझे यही बताया गया था?",
    tagline: "जो बेचने वाले ने कहा, और जिस पर आपने दस्तख़त किए।",
    intro: "उन्होंने वादे किए। आपने पॉलिसी पर दस्तख़त किए। Vaada देखता है कि दोनों मिलते हैं या नहीं, और जहाँ नहीं मिलते, वह पेज दिखाता है।",
    seeSample: "नमूना नतीजा देखें",
    checkPolicy: "मेरी पॉलिसी जाँचें",
    notOpen: "आप साइन इन हैं। अपनी पॉलिसी जाँचने की सुविधा अभी शुरू नहीं हुई है।",
    problem: {
        title: "वादा ज़बानी। दस्तख़त बारीक अक्षरों पर।",
        text: "बेचते समय बातें जल्दी और अपनेपन से होती हैं। पॉलिसी लंबी और अंग्रेज़ी में होती है। फ़र्क अक्सर तब दिखता है, जब पैसों की ज़रूरत पड़ती है।",
        wondering: "क्या ये सवाल आपके भी हैं?",
        questions: [
            "क्या रिटर्न की सच में गारंटी है?",
            "क्या पैसे कभी भी निकाले जा सकते हैं?",
            "प्रीमियम कितने साल भरना होगा?",
        ],
        facts: [
            {
                title: "आप अकेले नहीं हैं",
                text: "2024-25 में भारत की जीवन बीमा कंपनियों को ग़लत जानकारी देकर पॉलिसी बेचने की **26,667 शिकायतें** मिलीं। पिछले साल से **14.3% ज़्यादा**।",
                source: "Business Standard, बीमा नियामक IRDAI के हवाले से",
            },
            {
                title: "शायद अभी समय है",
                text: "ज़्यादातर नई जीवन बीमा पॉलिसियाँ दस्तावेज़ मिलने के **30 दिन के अंदर** लौटाई जा सकती हैं। कुछ शुल्क कटते हैं।",
                source: "Business Today, फ़्री-लुक अवधि के बारे में",
            },
        ],
    },
    sampleTitle: "यह रहा वादा। यह रही शर्त।",
    sampleNote: "काल्पनिक बीमा कंपनी, पहले से लिखी गई बातचीत।",
    said: "उन्होंने क्या कहा",
    signed: "आपने किस पर दस्तख़त किए",
    time: "कॉल में 1:42 पर",
    page: "पेज 7",
    answers: {
        title: "तीन साफ़ जवाब। आसान भाषा में।",
        matches: {
            label: "मेल खाता है",
            quote: "You only pay for ten years.",
            meaning: "दस्तावेज़ में भी यही लिखा है।",
            next: "पेज नंबर मिलेगा। ख़ुद पढ़ लें।",
        },
        doesnt_match: {
            label: "मेल नहीं खाता",
            quote: "Guaranteed 12% returns every year.",
            meaning: "दस्तावेज़ में कुछ और लिखा है।",
            next: "शर्त दिखेगी। कंपनी से वजह पूछें।",
        },
        ask_in_writing: {
            label: "लिखित में पूछें",
            quote: "You can take the money out any time.",
            meaning: "हम इसकी पुष्टि नहीं कर पाए। उनसे लिखित में माँगें।",
            next: "सवाल तैयार मिलेगा। कॉपी करें और भेजें।",
        },
    },
    how: {
        title: "तीन कदम। कुछ मिनट।",
        steps: [
            {
                title: "कॉल जोड़ें",
                text: "**15 मिनट तक**, हिन्दी, हिंग्लिश या अंग्रेज़ी में।",
            },
            {
                title: "पॉलिसी जोड़ें",
                text: "PDF या फ़ोटो, **60 पेज तक**।",
            },
            {
                title: "दोनों को साथ-साथ देखें",
                text: "वादे पर क्लिक करें। उसे सुनें, और उसकी शर्त देखें।",
            },
        ],
    },
    memoryTitle: "रिकॉर्डिंग नहीं है? जो याद है, वह बताएँ।",
    memoryText: 'हम उसे पॉलिसी से मिलाएँगे, और हर नतीजे पर लिखेंगे "याद के आधार पर"।',
    benefits: {
        title: "आपके हाथ में क्या आएगा",
        items: [
            {
                title: "क्लिप",
                text: "सुनें कि क्या कहा गया, और कब।",
            },
            {
                title: "शर्त",
                text: "पेज पर निशान के साथ देखें। परिवार या कंपनी को दिखाएँ।",
            },
            {
                title: "सवाल",
                text: "जिस वादे की पुष्टि नहीं हुई, उसके लिए एक सवाल।",
            },
            {
                title: "चिट्ठी",
                text: "पॉलिसी लौटाने का समय बाकी है? चिट्ठी पाएँ, जाँचें, दस्तख़त करें और भेजें।",
            },
        ],
    },
    trust: {
        title: "सिर्फ़ हमारी बात पर न जाएँ",
        items: [
            {
                title: "हम सबूत दिखाते हैं",
                text: 'शर्त नहीं, तो "मेल नहीं खाता" भी नहीं। कभी नहीं।',
            },
            {
                title: "हम शक छिपाते नहीं",
                text: "पक्का न हो, तो बताते हैं, और यह भी कि क्या पूछना है।",
            },
            {
                title: "हम इसे निजी रखते हैं",
                text: "आपका केस सिर्फ़ आप खोल सकते हैं।",
            },
        ],
    },
    faq: {
        title: "अच्छे सवाल",
        items: [
            {
                question: "क्या आज अपनी पॉलिसी जाँची जा सकती है?",
                answer: "अभी नहीं। यह सुविधा बन रही है। तब तक साइन इन करें और इस पेज पर नमूना देखें।",
            },
            {
                question: "यह किन पॉलिसियों के लिए है?",
                answer: "अंग्रेज़ी में लिखी जीवन बीमा पॉलिसियों के लिए, 60 पेज तक।",
            },
            {
                question: "क्या Vaada से ग़लती हो सकती है?",
                answer: "हाँ। कोई शर्त छूट सकती है या ग़लत समझी जा सकती है। इसलिए कुछ करने से पहले दिखाई गई शर्त ख़ुद पढ़ें।",
            },
            {
                question: "क्या बेचने वाले को पता चलेगा?",
                answer: "हमसे नहीं। Vaada आपके एजेंट या बीमा कंपनी से कभी संपर्क नहीं करता।",
            },
            {
                question: "मेरी फ़ाइलों का क्या होता है?",
                answer: "हम 24 घंटे बाद, या आपके कहते ही, आपका केस मिटा देते हैं। आपकी फ़ाइलें पढ़ने वाली AI कंपनी Sarvam 45 दिन तक कॉपी रख सकती है। हमारे डेटाबेस के बैकअप भी 24 घंटे से ज़्यादा रह सकते हैं।",
            },
            {
                question: "क्या Vaada बताएगा कि पॉलिसी रखनी चाहिए या नहीं?",
                answer: "नहीं। हम फ़र्क दिखाते हैं। फ़ैसला आपका है।",
            },
        ],
    },
    closing: {
        title: "तो आपने असल में किस पर दस्तख़त किए?",
        text: "पहले नमूना देखें। साइन इन की ज़रूरत नहीं।",
    },
    disclaimer: "Vaada कानूनी या वित्तीय सलाह नहीं है।",
    madeBy: "Vaibhav Garg ने बनाया",
    github: "GitHub पर Vaada",
    privacy: "Vaada 24 घंटे बाद, या आपके कहते ही, आपका केस मिटा देता है।",
    auth: {
        signIn: "Google से साइन इन करें",
        signInShort: "साइन इन",
        signingIn: "साइन इन हो रहा है…",
        account: "खाता",
        signOut: "साइन आउट करें",
        closed: "साइन इन पूरा नहीं हुआ। जब चाहें, फिर से कोशिश करें।",
        blocked: "ब्राउज़र ने Google की विंडो रोक दी। पॉप-अप की अनुमति दें और फिर कोशिश करें।",
        failed: "साइन इन नहीं हो पाया। इंटरनेट जाँचें और फिर कोशिश करें।",
        signOutFailed: "आप अभी भी साइन इन हैं। इंटरनेट जाँचें और फिर कोशिश करें।",
    },
};

export const content: Record<Language, Content> = { en, hi };
