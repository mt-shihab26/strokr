import type { ReactNode } from "react";

import { Kbd } from "@/components/ui/kbd";

const Shortcut = ({ action, children }: { action: string; children: ReactNode }) => {
    return (
        <div className="flex items-center justify-between bg-ink-950 px-4 py-3 text-sm">
            <span className="text-ink-300">{action}</span>
            <span className="flex items-center gap-1">{children}</span>
        </div>
    );
};

export const KeyboardShortcuts = () => {
    return (
    <section id="shortcuts" className="scroll-mt-28">
        <h2 className="mb-3 text-xs font-medium tracking-wider text-ink-500 uppercase">Keyboard shortcuts</h2>
        <div className="grid gap-px overflow-hidden border border-ink-900 bg-ink-900 sm:grid-cols-2">
            <Shortcut action="Restart test"><Kbd>tab</Kbd><Kbd>enter</Kbd></Shortcut>
            <Shortcut action="Open command menu"><Kbd>esc</Kbd></Shortcut>
            <Shortcut action="Change mode"><Kbd>ctrl</Kbd><Kbd>shift</Kbd><Kbd>p</Kbd></Shortcut>
            <Shortcut action="Go to history"><Kbd>ctrl</Kbd><Kbd>h</Kbd></Shortcut>
            <Shortcut action="Open settings"><Kbd>ctrl</Kbd><Kbd>,</Kbd></Shortcut>
            <Shortcut action="Show all shortcuts"><Kbd>?</Kbd></Shortcut>
        </div>
    </section>
    );
};
