import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

import { Logo } from "./logo";
import { Links } from "./links";
import { Commands } from "./commands";
import { ThemePicker } from "./theme-picker";
import { Profile } from "./profile";
import { VerifyEmailBar } from "./verify-email-bar";

export const Header = () => {
    const [hidden, setHidden] = useState(false);

    useEffect(() => {
        let lastY = window.scrollY;

        const onScroll = () => {
            const y = window.scrollY;
            if (Math.abs(y - lastY) < 8) return;
            setHidden(y > lastY && y > 80);
            lastY = y;
        };

        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <>
            <a
                href="#main"
                className="fixed top-3 left-3 z-60 -translate-y-20 bg-primary px-4 py-2 text-sm font-medium text-ink-950 shadow-lg focus:translate-y-0"
            >
                Skip to content
            </a>
            <VerifyEmailBar />
            <header
                className={cn(
                    "sticky top-0 z-30 -mx-6 mb-4 px-6 py-4 backdrop-blur-md transition-transform duration-300",
                    hidden && "-translate-y-full",
                )}
            >
                <div className="flex items-center justify-between gap-4 border border-ink-900 bg-ink-950/70 px-3 py-2 shadow-sm shadow-black/5">
                    <Logo />
                    <Links />
                    <div className="flex items-center gap-1">
                        <Commands />
                        <ThemePicker />
                        <span className="mx-1 h-6 w-px bg-ink-800" />
                        <Profile />
                    </div>
                </div>
            </header>
        </>
    );
};
