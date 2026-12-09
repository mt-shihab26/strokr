import { useState } from "react";
import { cn } from "@/lib/utils";

import { Button } from "@/components/ui/button";

const sections = [
    ["profile", "Profile"],
    ["account", "Account"],
    ["privacy", "Privacy"],
    ["danger", "Delete account"],
];

export const Sidebar = () => {
    const [active, setActive] = useState("profile");

    return (
        <nav className="flex gap-1 overflow-x-auto lg:sticky lg:top-28 lg:flex-col">
            {sections.map(([id, label]) => (
                <Button
                    key={id}
                    variant="ghost"
                    size="sm"
                    nativeButton={false}
                    render={
                        <a
                            href={`#${id}`}
                            onClick={(e) => {
                                e.preventDefault();
                                setActive(id);
                                document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
                                history.replaceState(history.state, "", `#${id}`);
                            }}
                        />
                    }
                    className={cn(
                        "font-normal tracking-normal normal-case",
                        "h-auto justify-start px-3 py-2 text-sm",
                        id === active
                            ? id === "danger"
                                ? "bg-rose-500/10 text-rose-400"
                                : "bg-ink-900 text-ink-100"
                            : id === "danger"
                              ? "text-rose-400/80 hover:bg-rose-500/10 hover:text-rose-400/80"
                              : "text-ink-500 hover:bg-ink-900 hover:text-ink-200",
                    )}
                >
                    {label}
                </Button>
            ))}
        </nav>
    );
};
