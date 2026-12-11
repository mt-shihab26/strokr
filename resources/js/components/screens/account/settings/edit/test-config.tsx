import { router, useForm } from "@inertiajs/react";
import { useUser } from "@/hooks/use-user";
import { routes } from "@/lib/routes";

import { Choices, Row, Section } from "./primitives";

const options = {
    modes: ["time", "words"],
    durations: [15, 30, 60, 120],
    word_counts: [10, 25, 50, 100],
    languages: ["english", "english 1k", "code"],
    layouts: ["qwerty", "dvorak", "colemak"],
} as const;

type TOptions = {
    mode: (typeof options.modes)[number];
    duration: (typeof options.durations)[number];
    words: (typeof options.word_counts)[number];
    language: (typeof options.languages)[number];
    layout: (typeof options.layouts)[number];
};

export const TestConfig = () => {
    const { user } = useUser();

    const { data, setData, errors, setError, clearErrors } = useForm<TOptions>({
        mode: "time",
        duration: 30,
        words: 50,
        language: "english",
        layout: "qwerty",
    });

    const handleSubmit = <K extends keyof TOptions>(key: K, value: TOptions[K]) => {
        (setData as (key: keyof TOptions, value: TOptions[keyof TOptions]) => void)(key, value);

        if (!user) return;

        router.patch(
            routes.settings,
            {
                value,
            },
            {
                preserveScroll: true,
                preserveState: true,
                onError: (errors) => setError(key, errors.value),
                onSuccess: () => clearErrors(key),
            },
        );
    };

    return (
        <Section title="Test">
            <Row label="Default mode" hint="What a new test starts with.">
                <Choices
                    value={data.mode}
                    onChange={(value) => handleSubmit("mode", value)}
                    error={errors.mode}
                    options={options.modes}
                />
            </Row>
            <Row label="Duration" hint="Seconds for time mode.">
                <Choices
                    value={data.duration}
                    onChange={(value) => handleSubmit("duration", value)}
                    error={errors.duration}
                    options={options.durations}
                />
            </Row>
            <Row label="Word count" hint="Words for words mode.">
                <Choices
                    value={data.words}
                    onChange={(value) => handleSubmit("words", value)}
                    error={errors.words}
                    options={options.word_counts}
                />
            </Row>
            <Row label="Language" hint="Word list to draw from.">
                <Choices
                    value={data.language}
                    onChange={(value) => handleSubmit("language", value)}
                    error={errors.language}
                    options={options.languages}
                />
            </Row>
            <Row label="Keyboard layout" hint="Matches the on-screen keyboard and drills.">
                <Choices
                    value={data.layout}
                    onChange={(value) => handleSubmit("layout", value)}
                    error={errors.layout}
                    options={options.layouts}
                />
            </Row>
        </Section>
    );
};
