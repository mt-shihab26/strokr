import { cn } from "@/lib/utils";

const layouts = {
    qwerty: ["qwertyuiop", "asdfghjkl;", "zxcvbnm,./"],
    dvorak: ["',.pyfgcrl", "aoeuidhtns", ";qjkxbmwvz"],
    colemak: ["qwfpgjluy;", "arstdhneio", "zxcvbkm,./"],
};

const fingerColors = [
    "bg-rose-500/20",
    "bg-orange-500/20",
    "bg-amber-500/20",
    "bg-lime-500/20",
    "bg-lime-500/20",
    "bg-sky-500/20",
    "bg-sky-500/20",
    "bg-violet-500/20",
    "bg-fuchsia-500/20",
    "bg-pink-500/20",
];

export const Keyboard = ({
    heat = {},
    active,
    fingers = false,
    layout = "qwerty",
}: {
    heat?: Record<string, number>;
    active?: string;
    fingers?: boolean;
    layout?: keyof typeof layouts;
}) => {
    const rows = layouts[layout].map((row) => row.split(""));

    const keyClass = (key: string, col: number) => {
        if (key === active) return "bg-primary text-ink-950 ring-2 ring-primary/40";
        const value = heat[key];
        if (value !== undefined) {
            if (value > 0.6) return "bg-rose-500/70 text-white";
            if (value > 0.3) return "bg-rose-500/35 text-ink-100";
            return "bg-rose-500/15 text-ink-200";
        }
        if (fingers) return cn(fingerColors[col], "text-ink-200");
        return "bg-ink-900 text-ink-400";
    };

    return (
        <div className="flex flex-col items-center gap-1.5 font-mono text-sm select-none">
            {rows.map((row, rowIndex) => (
                <div
                    key={rowIndex}
                    className="flex gap-1.5"
                    style={{ marginLeft: `${rowIndex * 0.75}rem` }}
                >
                    {row.map((key, col) => (
                        <span
                            key={key}
                            className={cn(
                                "grid size-10 place-items-center rounded-md border border-ink-800",
                                keyClass(key, col),
                                rowIndex === 1 &&
                                    (col === 3 || col === 6) &&
                                    "underline underline-offset-4",
                            )}
                        >
                            {key}
                        </span>
                    ))}
                </div>
            ))}
            <span
                className={cn(
                    "mt-1 grid h-10 w-72 place-items-center rounded-md border border-ink-800",
                    active === "space" ? "bg-primary text-ink-950" : "bg-ink-900 text-ink-500",
                )}
            >
                space
            </span>
        </div>
    );
};
