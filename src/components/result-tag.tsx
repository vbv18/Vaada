import { Check, EqualNot, PenLine } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const styles = {
    matches: { icon: Check, className: "bg-match-soft text-match" },
    doesnt_match: { icon: EqualNot, className: "bg-mismatch-soft text-mismatch" },
    ask_in_writing: { icon: PenLine, className: "bg-ask-soft text-ask" },
};

type ResultTagProps = { result: keyof typeof styles; label: string };

export function ResultTag({ result, label }: ResultTagProps) {
    const { icon: Icon, className } = styles[result];
    return (
        <Badge
            className={cn(
                "font-signature lang-hi:text-xl h-auto gap-2 rounded-lg px-3 py-1 text-[1.625rem] leading-[1.2] font-normal [&>svg]:size-4.5!",
                className,
            )}
        >
            <Icon aria-hidden strokeWidth={1.5} />
            {label}
        </Badge>
    );
}
