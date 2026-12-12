import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
    CommandShortcut,
} from "@/components/ui/command";

import type { TThemeKey } from "@/stores/theme-store";

import { useEffect, useState } from "react";
import { router } from "@inertiajs/react";
import { useThemeStore } from "@/stores/theme-store";
import { useUser } from "@/hooks/shared-hooks";
import { useLogout } from "@/hooks/use-logout";
import { focusTip } from "./tip";
import { themes } from "@/stores/theme-store";
import { routes } from "@/lib/routes";

import { Tip } from "./tip";
import { SearchIcon } from "@/components/icons/search-icon";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Kbd } from "@/components/ui/kbd";
import { TipKeys } from "./tip-keys";

const commandGroups: {
    title: string;
    items: {
        label: string;
        keys: string[];
        theme?: TThemeKey;
        href?: string;
        logout?: boolean;
    }[];
}[] = [
    {
        title: "Test",
        items: [
            { label: "Restart test", keys: ["tab", "enter"] },
            { label: "Time 15 / 30 / 60 / 120", keys: ["ctrl", "shift", "p"] },
            { label: "Toggle punctuation", keys: [] },
            { label: "Toggle numbers", keys: [] },
        ],
    },
    {
        title: "Go to",
        items: [
            { label: "Practice drills", keys: [], href: "/practice" },
            { label: "Custom text", keys: [], href: "/custom" },
            { label: "Leaderboard", keys: [], href: "/leaderboard" },
            { label: "History", keys: [], href: "/history" },
            { label: "Settings", keys: [], href: routes.settings },
        ],
    },
    {
        title: "Theme",
        items: themes.map((theme) => ({
            label: theme.label,
            keys: [],
            theme: theme.key,
        })),
    },
];

export const Commands = () => {
    const [open, setOpen] = useState<boolean>(false);

    const { setTheme } = useThemeStore();

    const { user } = useUser();
    const { logout } = useLogout();

    const groups = user
        ? [
              ...commandGroups,
              { title: "Account", items: [{ label: "Log out", keys: [], logout: true }] },
          ]
        : commandGroups;

    useEffect(() => {
        const onKeyDown = (event: KeyboardEvent) => {
            const typing = /^(INPUT|TEXTAREA|SELECT)$/.test((event.target as HTMLElement).tagName);
            if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
                event.preventDefault();
                setOpen((value) => !value);
            } else if (event.key === "/" && !typing) {
                event.preventDefault();
                setOpen(true);
            } else if (event.key === "Escape" && !typing) {
                const overlayOpen = document.querySelector(
                    '[data-slot="dialog-content"], [data-slot="dropdown-menu-content"]',
                );
                if (!overlayOpen) setTimeout(() => setOpen(true));
            }
        };
        document.addEventListener("keydown", onKeyDown, true);
        return () => document.removeEventListener("keydown", onKeyDown, true);
    }, []);

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger
                aria-label="Search (ctrl + k)"
                aria-keyshortcuts="Control+K"
                className="group/tip relative grid size-9 cursor-pointer place-items-center text-ink-500 hover:bg-ink-900 hover:text-ink-100"
            >
                <SearchIcon className="size-4.5" stroke="currentColor" />
                <Tip className={focusTip}>
                    <span className="flex items-center gap-2">
                        Search
                        <TipKeys keys={["ctrl", "k"]} />
                    </span>
                </Tip>
            </DialogTrigger>
            <DialogContent
                showCloseButton={false}
                overlayClassName="bg-ink-950/80 backdrop-blur-sm"
                className="top-[15vh] block w-[calc(100%-2rem)] max-w-lg translate-y-0 gap-0 overflow-hidden border border-ink-800 bg-ink-900 p-0 text-ink-300 shadow-2xl ring-0 sm:max-w-lg"
            >
                <DialogTitle className="sr-only">Command menu</DialogTitle>
                <Command className="bg-transparent text-ink-300">
                    <CommandInput
                        placeholder="Type a command…"
                        wrapperClassName="border-b border-ink-800 p-0"
                        groupClassName="h-12 gap-3 border-0 px-4"
                        className="h-12 flex-1 bg-transparent px-0 text-ink-100 placeholder:text-ink-600"
                        icon={<SearchIcon className="size-4 text-ink-500" stroke="currentColor" />}
                    >
                        <Kbd className="in-data-[slot=input-group]:bg-ink-900">esc</Kbd>
                    </CommandInput>
                    <CommandList className="max-h-80 p-2">
                        <CommandEmpty className="text-ink-500">No results.</CommandEmpty>
                        {groups.map((group) => (
                            <CommandGroup
                                key={group.title}
                                heading={group.title}
                                className="p-0 text-ink-300 **:[[cmdk-group-heading]]:px-2 **:[[cmdk-group-heading]]:pt-2 **:[[cmdk-group-heading]]:pb-1 **:[[cmdk-group-heading]]:font-normal **:[[cmdk-group-heading]]:tracking-normal **:[[cmdk-group-heading]]:text-ink-500 **:[[cmdk-group-heading]]:normal-case"
                            >
                                {group.items.map((item) => (
                                    <CommandItem
                                        key={item.label}
                                        value={`${group.title} ${item.label}`}
                                        data-set-theme={item.theme}
                                        onSelect={() => {
                                            if (item.theme) setTheme(item.theme);
                                            if (item.href) {
                                                setOpen(false);
                                                router.visit(item.href);
                                            }
                                            if (item.logout) {
                                                setOpen(false);
                                                logout();
                                            }
                                        }}
                                        className="cursor-pointer justify-between px-2 py-2 text-left text-ink-300 data-selected:bg-ink-800 data-selected:text-ink-100"
                                    >
                                        {item.label}
                                        <CommandShortcut className="ml-0 flex gap-1 tracking-normal">
                                            {item.keys.map((key) => (
                                                <Kbd key={key}>{key}</Kbd>
                                            ))}
                                        </CommandShortcut>
                                    </CommandItem>
                                ))}
                            </CommandGroup>
                        ))}
                    </CommandList>
                    <div className="flex gap-4 border-t border-ink-800 px-4 py-2 text-xs text-ink-500">
                        <span className="flex items-center gap-1">
                            <Kbd>↑</Kbd>
                            <Kbd>↓</Kbd> move
                        </span>
                        <span className="flex items-center gap-1">
                            <Kbd>enter</Kbd> select
                        </span>
                    </div>
                </Command>
            </DialogContent>
        </Dialog>
    );
};
