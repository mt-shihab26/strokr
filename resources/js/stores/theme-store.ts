import { create } from "zustand";
import { immer } from "zustand/middleware/immer";
import { persist } from "zustand/middleware";
import { keys } from "@/lib/keys";

export const themes = [
    { key: "system", label: "System" },
    { key: "dark", label: "Dark" },
    { key: "light", label: "Light" },
    { key: "nord", label: "Nord" },
    { key: "sepia", label: "Sepia" },
    { key: "tokyo-night", label: "Tokyo Night" },
    { key: "matrix", label: "Matrix" },
] as const;

export type TThemeKey = (typeof themes)[number]["key"];

const defaultTheme: TThemeKey = "system";

const applyTheme = (choice: TThemeKey) => {
    const root = document.documentElement;
    const light = matchMedia("(prefers-color-scheme: light)").matches;
    root.dataset.theme = choice === "system" ? (light ? "light" : "dark") : choice;
    root.dataset.themeChoice = choice;
};

let initialized = false;

export const useThemeStore = create<{
    theme: TThemeKey;
    setTheme: (theme: TThemeKey) => void;
    init: () => void;
}>()(
    persist(
        immer((set) => ({
            theme: defaultTheme,
            init: () => {
                if (initialized || typeof window === "undefined") return;
                initialized = true;
                void useThemeStore.persist.rehydrate();
            },
            setTheme: (theme) => {
                applyTheme(theme);
                set((state) => {
                    state.theme = theme;
                });
            },
        })),
        {
            name: keys.theme,
            skipHydration: true,
            onRehydrateStorage: () => (state) => {
                if (state) applyTheme(state.theme);
            },
        },
    ),
);
