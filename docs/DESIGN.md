# Vaada: Design

How Vaada looks, reads and behaves. Requirements are in [PRD.md](./PRD.md); data and routes are in [ARCHITECTURE.md](./ARCHITECTURE.md).

**Status:** Draft 1, 25 December 2026. The landing page is built; the other screens are not. Items marked **[test]** must be checked in the running app.

## 1. Idea

Vaada puts a spoken promise next to a signed document. The interface borrows from that document: off-white paper, a bold printed heading, typewritten text and an ink signature.

1. **Evidence leads.** The clip and the clause take the most space on the page. Decoration stays away from them.
2. **Calm, never alarming.** The reader may have just learned that a policy isn't what they were told. No bright red, no flashing, no countdown.
3. **Three voices, three jobs.** Headings are printed, tags and the tagline are signed, everything else is typed.
4. **Doubt looks useful.** "Ask in writing" gets the same care as the other two results and always offers a next step.
5. **Readable by a parent.** Large text, plain words, Hindi and English, big touch targets.

## 2. Colour

One light theme. Dark mode is out of scope for this build: policy pages are white, and one theme halves the contrast checks.

### Palette

| Token | Hex | Use |
|---|---|---|
| `background` | `#F7F5EF` | Page. The off-white base |
| `card`, `popover` | `#FCFBF7` | Raised sheets, menus, dialogs |
| `muted`, `secondary` | `#EFECE3` | Quiet fills, skeletons, secondary buttons |
| `accent` | `#E6EBEF` | Hover and selected rows |
| `foreground` | `#2B2A27` | Text. A warm near-black, softer than `#000` |
| `muted-foreground` | `#5F5B52` | Help text, times, page numbers |
| `primary`, `ring` | `#2F4A66` | Fountain-pen blue: main action, links, focus, tagline |
| `primary-hover` | `#253C54` | Main action on hover |
| `border` | `#DDD8CB` | Decorative rules and card edges |
| `input` | `#8A8475` | Edges of inputs and other controls |
| `contour` | `#DDD8CB` | Landing background lines only |
| `mark` | `#F2E3A8` | Highlighter on the clause and the spoken words |
| `data`, `data-alt` | `#0F6666`, `#7A3B69` | Figures in landing page text, in bold. Teal first, plum for a second figure in the same sentence |
| `footer`, `footer-foreground`, `footer-muted` | `#1B2938`, `#F7F5EF`, `#C5C1B5` | Footer: a dark version of the fountain-pen blue |
| `github`, `github-foreground`, `github-hover` | `#0D1117`, `#F0F6FC`, `#21262D` | The GitHub button only |

### Result colours

| Result | Text and icon | Fill | Icon (Lucide) |
|---|---|---|---|
| Matches | `match` `#3F6148` | `match-soft` `#E7EDE5` | `Check` |
| Doesn't match | `mismatch` `#8F3F33` | `mismatch-soft` `#F4E6E1` | `EqualNot` |
| Ask in writing | `ask` `#755213` | `ask-soft` `#F3EAD6` | `PenLine` |

`destructive` shares the brick value `#8F3F33`. The two never compete: a result is a soft fill with coloured text, and a destructive action is a solid button inside a confirmation dialog.

### Contrast

Calculated with the WCAG 2.x formula.

| Pair | Ratio | Needs |
|---|---|---|
| `foreground` on `background` / `mark` | 13.2 / 11.2 | 4.5 |
| `muted-foreground` on `background` / `muted` | 6.2 / 5.7 | 4.5 |
| `primary` on `background` | 8.4 | 4.5 |
| `primary-foreground` on `primary` | 8.9 | 4.5 |
| `match`, `mismatch`, `ask` on their own fill | 5.9 each | 4.5 |
| `data` / `data-alt` on `background` | 6.2 / 7.2 | 4.5 |
| `footer-foreground` / `footer-muted` on `footer` | 13.6 / 8.2 | 4.5 |
| `github-foreground` on `github` / `github-hover` | 17.4 / 14.0 | 4.5 |
| `input` on `background` / `card` | 3.4 / 3.6 | 3.0 |

`border` is 1.3 on the page. Never use it as the only edge of a control.

**Rules**
- Result colours mean results. Don't use them for success toasts, charts or decoration.
- Colour never works alone. Every result carries its icon and its words.
- No pure white or black in the interface. The policy page keeps its own colours.
- No gradients or glows. Shadow appears only on layers that float: menus, dialogs, toasts.

## 3. Type

| Voice | Font | Used for | Never for |
|---|---|---|---|
| **Heading** | Libre Baskerville, 700 | Page, section and card headings | Body text, buttons |
| **Signature** | Sacramento, 400 | The tagline, result tags, "From memory" tag, wordmark | Sentences of help, numbers, buttons, anything under 24px |
| **Typewriter** | Courier Prime, 400 and 700 | Everything else: body, buttons, labels, transcript, times, letter | |

Sacramento is already a slanted hand, so don't add `italic`: the browser would slant it twice. Its even stroke stays readable at tag size, where finer signature fonts break up.

### Hindi

None of the three fonts contains Devanagari. Each voice has a partner:

| Voice | Hindi font |
|---|---|
| Heading | Noto Serif Devanagari, 700 |
| Signature | Tiro Devanagari Hindi, true italic |
| Typewriter | Noto Sans Devanagari, 400 and 700. No typewriter equivalent is used; this one reads well at small sizes |

**The rupee trap:** Libre Baskerville, Sacramento and Courier Prime also lack `₹`. The Hindi partner supplies it, so it must come directly after the main font in every stack. By default `next/font` inserts an Arial-based fallback in between, which would draw `₹` in Arial. Section 4 turns that off.

### Scale

| Role | Mobile | Desktop | Line height | Font |
|---|---|---|---|---|
| Display (landing only) | 36px | 60px | 1.1 | Heading |
| H1 | 28px | 36px | 1.2 | Heading |
| H2 | 22px | 26px | 1.3 | Heading |
| H3, card title | 18px | 18px | 1.4 | Heading |
| Tagline | 32px | 44px | 1.2 | Signature |
| Tag | 26px | 26px | 1.2 | Signature |
| Body | 16px | 16px | 1.65 | Typewriter |
| Quote (promise or clause) | 18px | 18px | 1.65 | Typewriter |
| Small | 14px | 14px | 1.5 | Typewriter |

- 14px is the smallest text in the app. The one exception is the Google and GitHub buttons in the header, at 12px, to keep them narrow.
- Hindi tags use 20px, because Tiro looks larger than Sacramento at the same size.
- Keep text blocks to 66 characters (`max-w-[66ch]`).
- Sentence case everywhere. No all-caps, and no letter spacing on Signature or Hindi text.
- Set `lang="hi"` on Hindi text so screen readers pronounce it.

## 4. Theme code

Replace the generated theme in `src/app/globals.css` with this, keeping any extra imports the shadcn CLI adds. shadcn components use `font-sans` by default, so it points to the typewriter face.

```css
@import "tailwindcss";

:root {
    --radius: 0.375rem;

    --background: #f7f5ef;
    --foreground: #2b2a27;
    --card: #fcfbf7;
    --card-foreground: #2b2a27;
    --popover: #fcfbf7;
    --popover-foreground: #2b2a27;
    --primary: #2f4a66;
    --primary-foreground: #fcfbf7;
    --primary-hover: #253c54;
    --secondary: #efece3;
    --secondary-foreground: #2b2a27;
    --muted: #efece3;
    --muted-foreground: #5f5b52;
    --accent: #e6ebef;
    --accent-foreground: #2b2a27;
    --destructive: #8f3f33;
    --border: #ddd8cb;
    --input: #8a8475;
    --ring: #2f4a66;

    --contour: #ddd8cb;
    --mark: #f2e3a8;
    --match: #3f6148;
    --match-soft: #e7ede5;
    --mismatch: #8f3f33;
    --mismatch-soft: #f4e6e1;
    --ask: #755213;
    --ask-soft: #f3ead6;
    --data: #0f6666;
    --data-alt: #7a3b69;
    --footer: #1b2938;
    --footer-foreground: #f7f5ef;
    --footer-muted: #c5c1b5;
    --github: #0d1117;
    --github-foreground: #f0f6fc;
    --github-hover: #21262d;
}

@theme inline {
    --font-sans: var(--font-typewriter), var(--font-typewriter-hi), "Courier New", monospace;
    --font-mono: var(--font-typewriter), var(--font-typewriter-hi), "Courier New", monospace;
    --font-heading: var(--font-baskerville), var(--font-heading-hi), Georgia, serif;
    --font-signature: var(--font-sacramento), var(--font-signature-hi), cursive;

    --radius-sm: calc(var(--radius) * 0.6);
    --radius-md: calc(var(--radius) * 0.8);
    --radius-lg: var(--radius);
    --radius-xl: calc(var(--radius) * 1.4);

    --color-background: var(--background);
    --color-foreground: var(--foreground);
    --color-card: var(--card);
    --color-card-foreground: var(--card-foreground);
    --color-popover: var(--popover);
    --color-popover-foreground: var(--popover-foreground);
    --color-primary: var(--primary);
    --color-primary-foreground: var(--primary-foreground);
    --color-primary-hover: var(--primary-hover);
    --color-secondary: var(--secondary);
    --color-secondary-foreground: var(--secondary-foreground);
    --color-muted: var(--muted);
    --color-muted-foreground: var(--muted-foreground);
    --color-accent: var(--accent);
    --color-accent-foreground: var(--accent-foreground);
    --color-destructive: var(--destructive);
    --color-border: var(--border);
    --color-input: var(--input);
    --color-ring: var(--ring);
    --color-contour: var(--contour);
    --color-mark: var(--mark);
    --color-match: var(--match);
    --color-match-soft: var(--match-soft);
    --color-mismatch: var(--mismatch);
    --color-mismatch-soft: var(--mismatch-soft);
    --color-ask: var(--ask);
    --color-ask-soft: var(--ask-soft);
    --color-data: var(--data);
    --color-data-alt: var(--data-alt);
    --color-footer: var(--footer);
    --color-footer-foreground: var(--footer-foreground);
    --color-footer-muted: var(--footer-muted);
    --color-github: var(--github);
    --color-github-foreground: var(--github-foreground);
    --color-github-hover: var(--github-hover);
}

@layer base {
    * {
        @apply border-border;
    }
    body {
        @apply bg-background text-foreground font-sans leading-[1.65];
    }
    h1,
    h2,
    h3 {
        @apply font-heading font-bold text-balance;
    }
    :focus-visible {
        outline: 2px solid var(--ring);
        outline-offset: 2px;
    }
    :lang(hi).font-signature {
        font-style: italic;
    }
}
```

Fonts live in `src/app/fonts.ts` and are self-hosted by `next/font`. Put `fontVariables` on `<html>`.

```ts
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
```

Tradeoff: without the adjusted fallback, text may shift slightly as fonts load. Preloading the three Latin fonts keeps this small.

## 5. Space, shape and layout

- **Spacing:** Tailwind's 4px scale. Use 8 and 12 inside a component, 16 and 24 between components, 48 and 80 between sections.
- **Corners:** 6px. Paper has small corners. No pills.
- **Lines before boxes:** separate rows with a 1px rule. Use a card only for something that stands alone.
- **Width:** 720px for forms and reading, 1200px for the evidence view.
- **Gutters:** 16px on mobile, 24px from `md`, 32px from `lg`.
- **Breakpoints:** Tailwind defaults. Design at 360px first. The evidence view splits into two columns at `lg` (1024px).
- **Touch targets:** at least 44 × 44px.

## 6. Components

### shadcn/ui

shadcn is the only component library. Components are copied into `src/components/ui`.

```bash
npx shadcn@latest init -d
npx shadcn@latest add button badge card input textarea label field alert alert-dialog dialog \
    progress slider skeleton tabs toggle-group accordion separator sonner dropdown-menu
```

`-d` picks the CLI's default Next.js preset, built on Base UI. Review the diff before keeping it: `init` edits `globals.css`, and section 4 wins over its colours and fonts.

| Need | shadcn component | Vaada's rules |
|---|---|---|
| Main action | `button` | One `default` button per view, 44px high. Hover uses `primary-hover` |
| Other actions | `button` `outline`, `ghost` | Outline edge uses `input`, not `border` |
| Result and "From memory" tags | `badge` | See `ResultTag` |
| Sign in | `button` `outline` | "Continue with Google", with Google's own logo. It is the main action only on the sign-in screen |
| Account menu | `dropdown-menu` | Shows the email, and "Sign out" |
| Upload, date, access code | `field`, `input`, `label` | Label always visible. Errors sit under the field and say how to fix it |
| Pipeline steps | `progress`, `skeleton` | Show named steps. Never invent a percentage |
| Clip position | `slider` | Keyboard seekable, labelled with time |
| Language | Links styled as `button` `ghost` | "English" at `/` and "हिन्दी" at `/hi`, as words, no flags. Phones show only the other language |
| Notices | `alert` | Partial reads, paused checks, disclaimer |
| Delete my case | `alert-dialog` | The only solid `destructive` button |
| Landing questions | `accordion` | Real questions as headings. All closed at first |
| Mobile evidence | `tabs` | "What they said" and "What you signed" |
| Copied, saved | `sonner` | Confirmation only. Errors stay on the page |

Prefer changing tokens over editing files in `components/ui`. Put product components in `src/components`.

### Vaada components

**`ResultTag`** is a `badge` with an 18px icon, a Signature label at 26px, the result's soft fill and text colour, and a 6px corner. It takes the `result` value from `decideVerdict()`, never free text or a colour.

**`PromiseRow`** holds, in order: `ResultTag`, the promise as a quote, then the time and page in Small. The whole row is one link. Hover fills it with `accent`.

**`ClipPlayer`** has play and pause, a slider, and the current and end times. It plays only the clip's range. Spoken words are marked with `mark`. Audio never starts by itself, except when the user clicks a control that says it plays.

**`ClauseViewer`** shows the PDF page on a `card` sheet. The clause gets a `mark` fill with `mix-blend-mode: multiply` and a 2px `ask` outline, because the fill alone is faint on white. The page scrolls so the clause sits a third of the way down **[test]**. The clause text also appears below the page as real text, for screen readers and small phones.

**`StepList`** lists pipeline steps as waiting, working, done or failed, each with an icon and a word.

**`MemoryTag`** reads "From memory" in Signature, `muted-foreground` on `muted`. It appears on every result, summary and letter built from recollection.

### Icons

Lucide, 1.5px stroke, 18px beside text and 20px alone. An icon-only button needs an accessible name. No emoji.

## 7. Landing background

Use Animate UI's **Topography** background. Its fine contour lines look like the engraved pattern on a bond or certificate, which suits the paper theme. The bubble, fireworks and star backgrounds in the same set are too playful for someone worried about their savings.

```bash
npx shadcn@latest add @animate-ui/backgrounds-topography
```

```tsx
import { TopographyBackground } from "@/components/animate-ui/backgrounds/topography";

<section className="relative isolate overflow-hidden">
    <TopographyBackground
        aria-hidden
        className="text-contour pointer-events-none absolute inset-0 -z-10"
        levels={12}
        speed={0.4}
        interactive={false}
    />
    {/* hero content */}
</section>;
```

- Use it in the landing hero only. Results, uploads and evidence stay plain.
- Lines take the `contour` colour through the text colour. Don't darken them past `border`; they must never compete with text.
- `interactive={false}` keeps the lines from chasing the cursor behind text.
- Animate UI documents a still map under reduced motion, a pause when off screen, and a canvas fallback without WebGL. Confirm all three **[test]**.
- If it slows a mid-range Android phone or doesn't load, the plain `background` colour is the fallback. The page must look finished without it.
- Check heading and tagline contrast over the thicker lines **[test]**. By calculation, body, help and tagline text on a `contour` line keep at least 4.7.

## 8. Screens

The header holds the wordmark ("Vaada" in Signature, 32px, `primary`) on the left, and the language links and a Google sign-in button on the right. The button has Google's logo and says "Sign in with Google", or "Sign in" on phones. Once signed in, the account menu replaces it. A dark GitHub button linking to the repository comes last, showing only its icon on phones. Both buttons use 12px text and a 16px icon, about 176px and 88px wide in English, and stay 44px high. The dark footer holds the wordmark, "Vaada is not legal or financial advice.", the privacy line, "Made by Vaibhav Garg" and links to the maker's portfolio, GitHub, LinkedIn and X.

### Landing

```
 Vaada              English | हिन्दी   [G Sign in with Google] [GitHub]

   ~~~~~~~~~~~ slow contour lines ~~~~~~~~~~~

   Is this what I was told?                 (Display)
   What the salesperson said,
   next to what you signed.                 (Tagline)

   They made promises. You signed a policy. Vaada checks if the
   two match, and shows you the page where they don't.

   [ See a sample result ]   Check my policy

   -------------------------------------------------
   Promised out loud. Signed in small print.
   Here's the promise. Here's the clause.   (sample case)
   Three clear answers. No jargon.
   Three steps. A few minutes.              (and no recording?)
   What you walk away with
   Don't take our word for it
   Good questions
   So, what did you really sign?
   [ See a sample result ]   Check my policy
```

- "See a sample result" is the main action. It opens saved results with no sign-in.
- "Check my policy" asks a signed-out user to sign in, then continues to the new check.
- Text is left-aligned on every size.
- Each section answers the reader's next question: is this my problem, what does it look like, what will it tell me, how do I use it, what do I get, can I trust it, what else should I know.
- Write to be skimmed: short sentences, one idea each, and headings that make sense on their own.
- Lay sections out as rows, columns and lists with rules between them. No feature-card grids.
- Statistics appear as sentences with a linked source, never as big numbers. Recheck them before launch.
- Colour the data in a sentence, such as "**26,667 mis-selling complaints**" or "**14.3% more** than the year before". Keep the same font and size as the text around it, in bold. The colours should be easy on the eye but still catch it: `data` (teal) for the first figure and `data-alt` (plum) for the second. Never use a result colour for data.
- To colour a figure, wrap it in `**` in `content.ts`. `DataText` does the rest. Mark only the figure and the words that give it meaning, not the whole sentence.
- No testimonials or customer numbers until they are real. Until then, trust comes from showing evidence and admitting doubt.
- While live checks are closed, the first question in the list says so. Remove it when they open.
- All text lives in `src/components/landing/content.ts`, in both languages.
- Say plainly: "No recording? Tell us what you remember."
- Label the sample: "Made-up insurer, scripted call."

### Sign in

- Heading: "Sign in to check your policy". One button: "Continue with Google".
- Give the reason: "Your recording and policy are private. Signing in means only you can open them."
- Offer "See a sample result" beneath it, for anyone who doesn't want to sign in.
- After signing in, return to the page the user came from.

### New check

One page, three numbered parts, because order matters here:

1. **The promise.** Upload a recording (up to 15 minutes), or "I don't have a recording". A recording needs the checkbox "I took part in this conversation."
2. **The policy.** PDF or photos, up to 60 pages. The received date is optional, with the reason: "We use this to check whether you can still return the policy."
3. **Access code**, for live checks.

Main action: "Check my policy". Show limits before upload. Keep valid parts when one part fails.

### Progress

- `StepList`: "Writing down the call", "Reading the policy", "Listing the promises", "Finding the clauses", "Comparing them".
- Say "This can take a few minutes. You can keep this page open, or come back to this link while signed in."
- Results appear as they finish. Announce step changes with `aria-live="polite"`.

### Confirm the speaker

Ask "Is this the salesperson?" with a short clip and its words. Buttons: "Yes, that's them" and "No, it's the other person".

### Results

```
 What we found in your policy                       (H1)
 8 promises checked. 2 don't match, 3 to ask about, 3 match.

 [≠ Doesn't match]
 "Guaranteed 12% returns every year."
 1:42 in the call, page 7 in the policy
 -------------------------------------------------
 [✎ Ask in writing]
 "You can take the money out any time."
 4:10 in the call
 -------------------------------------------------
 ...
 Listen to the summary    Copy questions    Delete my case
```

- Order: doesn't match, ask in writing, matches. Within each, follow the call.
- Show counts as a sentence. No score, grade or gauge.
- When pages couldn't be read, put a notice above the list: "We couldn't read pages 12 and 13, so we may have missed something."

### Evidence

```
 Desktop
 +-------------------------+-------------------------------+
 | What they said          | What you signed        page 7 |
 | [>] ----o------- 1:42   | +---------------------------+ |
 | "Guaranteed 12%         | |  .......................  | |
 |  returns every year."   | |  ▒▒ highlighted clause ▒▒ | |
 | [≠ Doesn't match]       | |  .......................  | |
 | The document says       | +---------------------------+ |
 | something different.    | "Returns are illustrative..." |
 +-------------------------+-------------------------------+
```

- The two panels carry equal weight. The left takes 5 of 12 columns, the right 7.
- Opening a promise with its play control plays the clip and shows the clause together. This is the demo moment, so prepare the PDF page before the user can click.
- On mobile, show the promise, result and clause text first, then the two tabs.
- "Ask in writing" shows the reason and the question to send, with "Copy question". Show a clause only if one exists.
- "Previous promise" and "Next promise" sit at the end. Going back restores the place in the list.

### Summary

A `ClipPlayer` with the full text beneath it, in the chosen language.

### Cancellation letter

- Appears only when code confirms the policy qualifies and the window is open. Otherwise leave it out and say why in one sentence.
- State the last date, not a countdown: "You can return this policy until 14 January 2027."
- Preview the letter in Typewriter on a `card` sheet, editable before download. The signature line stays blank: Vaada never signs for the user.
- Say "Read it, then send it yourself. Vaada doesn't contact anyone."

### Delete my case

The dialog title is "Delete this case?". The text says that the files and results are removed from Vaada now, and that Sarvam may keep its copy for up to 45 days. Buttons: "Keep it" and "Delete case". Once PRD open decision 4 is settled, also say how long database backups last.

## 9. States

| State | What the user sees |
|---|---|
| Loading | Skeletons in the shape of the content. No full-page spinner |
| No promises found | "We didn't find a specific promise in this recording." Offer the recollection path |
| File rejected | What is wrong and the limit: "This file has 74 pages. Vaada can read up to 60." |
| Step failed | The step's name, a plain reason, "Try again". Finished steps stay finished |
| Took over 10 minutes | "This is taking too long, so we stopped." and "Try again" |
| Out of credits | "Live checks are paused. The sample still works." with a link to it |
| Sign-in window closed | Stay on the page. "Sign-in wasn't finished." and "Continue with Google" |
| Signed out during a check | "Please sign in again to see this case." The check keeps running |
| Someone else's case | The same message as a deleted case, so a link never reveals that a case exists |
| Case deleted or expired | "This case is no longer here. Vaada deletes cases after 24 hours." and "Start a new check" |

## 10. Words

Section 6 of the PRD is the authority on result wording. In short:

- Never "fraud", "lie", "cheated" or "safe to buy".
- "We couldn't find this in the document", never "this isn't in the document".
- Say what a button does: "Copy question", then a toast that says "Question copied".
- Errors explain and offer a next step. They don't apologise or blame.
- Quote people exactly. Mark anything Vaada wrote as Vaada's words.

| English tag | Sentence beneath it | Hindi tag (draft) |
|---|---|---|
| Matches | The document says this too. | मेल खाता है |
| Doesn't match | The document says something different. | मेल नहीं खाता |
| Ask in writing | We couldn't confirm this. Ask them to put it in writing. | लिखित में पूछें |
| From memory | This is what you remember, not a recording. | याद के आधार पर |

A fluent Hindi speaker must review the Hindi before launch.

**Formats:** `₹1,20,000` (Indian grouping), `14 January 2027`, `1:42`, `page 7`. Use `Intl` with `en-IN` or `hi-IN`, and keep Latin digits in both languages so they match the policy.

## 11. Motion

| Motion | Time | Easing |
|---|---|---|
| Hover, press, focus | 120ms | ease-out |
| Dialog, menu, tab | 180ms | ease-out |
| Clause highlight sweeps in from the left | 320ms, once | ease-out |
| Landing contour lines | Continuous, slow | From the component |

- The highlight sweep is the one expressive moment. Don't add scroll reveals, parallax or typing effects.
- Animate `transform` and `opacity` only.
- Under `prefers-reduced-motion: reduce`, the highlight appears at once and scrolling jumps.

## 12. Accessibility

Target WCAG 2.2 AA.

- Everything works by keyboard, with a visible 2px `ring` outline.
- One `h1` per page, headings in order, and a "Skip to content" link.
- After a promise opens, focus moves to its heading. Closing returns focus to the row.
- The transcript is the text alternative to the clip; the clause text is the alternative to the PDF.
- Every Signature tag has a typed sentence near it, since script is slower to read.
- The layout holds at 200% zoom and 360px wide, with no sideways scroll except inside the PDF viewer.

## 13. Before a screen is done

- [ ] Works at 360, 768 and 1280px, in English and Hindi
- [ ] Uses tokens, with no hex values in components
- [ ] Signature appears only on tags, the tagline and the wordmark
- [ ] `₹` matches the text around it
- [ ] Loading, empty and error states exist
- [ ] Keyboard and reduced motion checked
- [ ] Result pages show the disclaimer, and "From memory" where it applies

## 14. Open decisions

| # | Decision | Default until decided |
|---|---|---|
| 1 | Is Sacramento the right signature? | Yes. Changing it touches `fonts.ts` and the tag size |
| 2 | Dark mode | Not in this build |

## Sources

[shadcn/ui theming](https://ui.shadcn.com/docs/theming) · [shadcn/ui for Next.js](https://ui.shadcn.com/docs/installation/next) · [Animate UI Topography](https://animate-ui.com/docs/backgrounds/topography) · [Animate UI backgrounds](https://animate-ui.com/docs/backgrounds)
