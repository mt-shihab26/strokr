import type { TSetting } from "@/types/models";
import type { TSettingOptions } from "@/types/options";
import type { ReactNode } from "react";

import { router } from "@inertiajs/react";
import { useState } from "react";
import { useUser } from "@/hooks/use-user";
import { routes } from "@/lib/routes";

import { Choices, Row, Section } from "@/components/screens/account/settings/edit/primitives";
import { RootLayout } from "@/components/layouts/root-layout";
import { SiteLayout } from "@/components/layouts/site-layout";
import { Appearance } from "@/components/screens/account/settings/edit/appearance";
import { Behaviour } from "@/components/screens/account/settings/edit/behaviour";
import { Goals } from "@/components/screens/account/settings/edit/goals";
import { History } from "@/components/screens/account/settings/edit/history";
import { Sound } from "@/components/screens/account/settings/edit/sound";
import { Theme } from "@/components/screens/account/settings/edit/theme";

type TSettings = Pick<TSetting, "mode" | "duration" | "words" | "language" | "layout">;

const Settings = ({ setting, options }: { setting: TSetting; options: TSettingOptions }) => {
    const { user } = useUser();

    const [data, setData] = useState<TSettings>(setting);
    const [errors, setErrors] = useState<Partial<Record<keyof TSettings, string>>>({});

    const handle = <K extends keyof TSettings>(key: K, value: TSettings[K]) => {
        setData((current) => ({ ...current, [key]: value }));

        if (!user) return;

        router.patch(
            routes.settings,
            {
                value,
            },
            {
                preserveScroll: true,
                preserveState: true,
                onError: (errors) => setErrors((c) => ({ ...c, [key]: errors.value })),
                onSuccess: () => setErrors((c) => ({ ...c, [key]: undefined })),
            },
        );
    };

    return (
        <SiteLayout title="Settings">
            <header>
                <h1 className="text-2xl font-semibold text-ink-100">Settings</h1>
                <p className="mt-1 text-sm text-ink-500">
                    Saved in your browser. Changes apply to the next test.
                </p>
            </header>
            <Section title="Test">
                <Row label="Default mode" hint="What a new test starts with.">
                    <Choices
                        value={data.mode}
                        error={errors.mode}
                        onChange={(value) => handle("mode", value)}
                        options={options.modes}
                    />
                </Row>
                <Row label="Duration" hint="Seconds for time mode.">
                    <Choices
                        value={data.duration}
                        error={errors.duration}
                        onChange={(value) => handle("duration", value)}
                        options={options.durations}
                    />
                </Row>
                <Row label="Word count" hint="Words for words mode.">
                    <Choices
                        value={data.words}
                        error={errors.words}
                        onChange={(value) => handle("words", value)}
                        options={options.word_counts}
                    />
                </Row>
                <Row label="Language" hint="Word list to draw from.">
                    <Choices
                        value={data.language}
                        error={errors.language}
                        onChange={(value) => handle("language", value)}
                        options={options.languages}
                    />
                </Row>
                <Row label="Keyboard layout" hint="Matches the on-screen keyboard and drills.">
                    <Choices
                        value={data.layout}
                        error={errors.layout}
                        onChange={(value) => handle("layout", value)}
                        options={options.layouts}
                    />
                </Row>
            </Section>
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
