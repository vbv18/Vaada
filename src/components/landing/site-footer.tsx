import type { Content } from "./content";

const links = [
    { name: "Portfolio", href: "https://portfolio-vbv18.vercel.app/" },
    { name: "GitHub", href: "https://github.com/vbv18" },
    { name: "LinkedIn", href: "https://www.linkedin.com/in/vbvgarg" },
    { name: "X", href: "https://x.com/vbv1804" },
];

export function SiteFooter({ text }: { text: Content }) {
    return (
        // The usual blue focus ring would disappear on this background.
        <footer className="bg-footer text-footer-foreground [--ring:var(--footer-foreground)]">
            <div className="mx-auto grid max-w-[75rem] gap-8 px-4 py-12 md:grid-cols-2 md:px-6 lg:px-8">
                <div>
                    <p lang="en" className="font-signature text-[2rem] leading-none">
                        Vaada
                    </p>
                    <div className="text-footer-muted mt-4 space-y-1 text-sm">
                        <p>{text.disclaimer}</p>
                        <p>{text.privacy}</p>
                    </div>
                </div>
                <div className="md:justify-self-end">
                    <p>{text.madeBy}</p>
                    <ul lang="en" className="mt-1 -ml-2 flex flex-wrap">
                        {links.map(({ name, href }) => (
                            <li key={name}>
                                <a
                                    href={href}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="flex min-h-11 min-w-11 items-center justify-center px-2 text-sm underline underline-offset-4 hover:no-underline"
                                >
                                    {name}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </footer>
    );
}
