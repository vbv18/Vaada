const colors = ["text-data", "text-data-alt"];

/** Shows **marked** figures in bold colour, alternating so two in one sentence stay apart. */
export function DataText({ children }: { children: string }) {
    // Splitting on a captured group puts every marked part at an odd index.
    return children.split(/\*\*(.+?)\*\*/).map((part, index) =>
        index % 2 ? (
            <strong key={index} className={colors[((index - 1) / 2) % colors.length]}>
                {part}
            </strong>
        ) : (
            part
        ),
    );
}
