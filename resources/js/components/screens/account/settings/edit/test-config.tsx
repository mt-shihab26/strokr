import { router, useForm } from "@inertiajs/react";
import { useUser } from "@/hooks/use-user";
import { routes } from "@/lib/routes";

import { Choice, Choices, Row, Section } from "./primitives";

export const TestConfig = () => {
    const { user } = useUser();

    const { data, setData, errors, setError, clearErrors } = useForm({
        mode: "time",
        duration: "30",
        words: "50",
        language: "english",
        layout: "qwerty",
    });

    const handleSubmit = (key: keyof typeof data, value: string) => {
        setData(key, value);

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

    const modes = ["time", "words"];

    return (
        <Section title="Test">
            <Row label="Default mode" hint="What a new test starts with.">
                <Choices
                    value={data.mode}
                    onChange={(value) => handleSubmit("mode", value)}
                    error={errors.mode}
                    options={modes}
                />
            </Row>
            <Row label="Duration" hint="Seconds for time mode.">
                <Choices
                    value={data.duration}
                    onChange={(value) => handleSubmit("duration", value)}
                    error={errors.duration}
                >
                    <Choice value="15">15</Choice>
                    <Choice value="30">30</Choice>
                    <Choice value="60">60</Choice>
                    <Choice value="120">120</Choice>
                </Choices>
            </Row>
            <Row label="Word count" hint="Words for words mode.">
                <Choices
                    value={data.words}
                    onChange={(value) => handleSubmit("words", value)}
                    error={errors.words}
                >
                    <Choice value="10">10</Choice>
                    <Choice value="25">25</Choice>
                    <Choice value="50">50</Choice>
                    <Choice value="100">100</Choice>
                </Choices>
            </Row>
            <Row label="Language" hint="Word list to draw from.">
                <Choices
                    value={data.language}
                    onChange={(value) => handleSubmit("language", value)}
                    error={errors.language}
                >
                    <Choice value="english">english</Choice>
                    <Choice value="english 1k">english 1k</Choice>
                    <Choice value="code">code</Choice>
                </Choices>
            </Row>
            <Row label="Keyboard layout" hint="Matches the on-screen keyboard and drills.">
                <Choices
                    value={data.layout}
                    onChange={(value) => handleSubmit("layout", value)}
                    error={errors.layout}
                >
                    <Choice value="qwerty">qwerty</Choice>
                    <Choice value="dvorak">dvorak</Choice>
                    <Choice value="colemak">colemak</Choice>
                </Choices>
            </Row>
        </Section>
    );
};
