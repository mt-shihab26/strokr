import type { TSetting } from "@/types/models";
import type { TSettingOptions } from "@/types/options";

import { router } from "@inertiajs/react";
import { useState } from "react";
import { useUser } from "@/hooks/use-user";
import { routes } from "@/lib/routes";

import { Choices, Row, Section } from "./primitives";

type TSettings = Pick<TSetting, "mode" | "duration" | "words" | "language" | "layout">;

export const TestConfig = ({
    setting,
    options,
}: {
    setting: TSetting;
    options: TSettingOptions;
}) => {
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
    );
};
