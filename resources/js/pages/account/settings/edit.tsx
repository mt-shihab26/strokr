import type { TSetting } from "@/types/models";
import type { TSettingOptions } from "@/types/options";
import type { ReactNode } from "react";

import { RootLayout } from "@/components/layouts/root-layout";
import { SiteLayout } from "@/components/layouts/site-layout";
import { Appearance } from "@/components/screens/account/settings/edit/appearance";
import { Behaviour } from "@/components/screens/account/settings/edit/behaviour";
import { Goals } from "@/components/screens/account/settings/edit/goals";
import { History } from "@/components/screens/account/settings/edit/history";
import { Sound } from "@/components/screens/account/settings/edit/sound";
import { TestConfig } from "@/components/screens/account/settings/edit/test-config";
import { Theme } from "@/components/screens/account/settings/edit/theme";

const Settings = ({ setting, options }: { setting: TSetting; options: TSettingOptions }) => {
    return (
        <SiteLayout title="Settings">
            <header>
                <h1 className="text-2xl font-semibold text-ink-100">Settings</h1>
                <p className="mt-1 text-sm text-ink-500">
                    Saved in your browser. Changes apply to the next test.
                </p>
            </header>
            <TestConfig setting={setting} options={options} />
            <Behaviour />
            <Appearance />
            <Goals />
            <Sound />
            <Theme />
            <History />
        </SiteLayout>
    );
};

Settings.layout = (page: ReactNode) => <RootLayout>{page}</RootLayout>;

export default Settings;
