import { router } from "@inertiajs/react";
import { useState } from "react";
import { useUser } from "@/hooks/use-user";
import { routes } from "@/lib/routes";

import { Choices, Row, Section } from "./primitives";

const options = {
    modes: ["time", "words"],
    durations: [15, 30, 60, 120],
    word_counts: [10, 25, 50, 100],
    languages: ["english", "english_1k", "code"],
    layouts: ["qwerty", "dvorak", "colemak"],
} as const;

export type TSettings = {
    mode: (typeof options.modes)[number];
    duration: (typeof options.durations)[number];
    words: (typeof options.word_counts)[number];
    language: (typeof options.languages)[number];
    layout: (typeof options.layouts)[number];
};

const defaultSettings: TSettings = {
    mode: options.modes[0],
    duration: options.durations[1],
    words: options.word_counts[2],
    language: options.languages[0],
    layout: options.layouts[0],
};

export const TestConfig = ({ settings = defaultSettings }: { settings?: TSettings }) => {
    const { user } = useUser();

    const [data, setData] = useState<TSettings>(settings);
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
