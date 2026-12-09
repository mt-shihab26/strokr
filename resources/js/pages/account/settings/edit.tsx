import type { ReactNode } from "react";

import { RootLayout } from "@/components/layouts/root-layout";
import { SiteLayout } from "@/components/layouts/site-layout";
import { AppearanceSettings } from "@/components/screens/account/settings/edit/appearance-settings";
import { BehaviourSettings } from "@/components/screens/account/settings/edit/behaviour-settings";
import { GoalsSettings } from "@/components/screens/account/settings/edit/goals-settings";
import { HistorySettings } from "@/components/screens/account/settings/edit/history-settings";
import { KeyboardShortcuts } from "@/components/screens/account/settings/edit/keyboard-shortcuts";
import { SoundSettings } from "@/components/screens/account/settings/edit/sound-settings";
import { TestSettings } from "@/components/screens/account/settings/edit/test-settings";
import { ThemeSettings } from "@/components/screens/account/settings/edit/theme-settings";

const Settings = () => {
    return (
        <SiteLayout title="Settings">
            <header>
                <h1 className="text-2xl font-semibold text-ink-100">Settings</h1>
                <p className="mt-1 text-sm text-ink-500">
                    Saved in your browser. Changes apply to the next test.
                </p>
            </header>
            <div className="fixed right-6 bottom-6 z-40 border border-success/50 bg-ink-950 px-4 py-3 text-sm text-ink-100">
                Settings saved
            </div>
            <TestSettings />
            <BehaviourSettings />
            <AppearanceSettings />
            <GoalsSettings />
            <SoundSettings />
            <ThemeSettings />
            <KeyboardShortcuts />
            <HistorySettings />
        </SiteLayout>
    );
};

Settings.layout = (page: ReactNode) => <RootLayout>{page}</RootLayout>;

export default Settings;
