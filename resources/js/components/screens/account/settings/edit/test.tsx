import { useState } from "react";

import { Choice, Choices, Row, Section } from "./primitives";

export const Test = () => {
    const [values, setValues] = useState({
        mode: "time",
        duration: "30",
        words: "50",
        language: "english",
        layout: "qwerty",
    });
    const update = (key: keyof typeof values) => (value: string) =>
        setValues((current) => ({ ...current, [key]: value }));

    return (
        <Section title="Test">
            <Row label="Default mode" hint="What a new test starts with.">
                <Choices value={values.mode} onChange={update("mode")}>
                    <Choice value="time">time</Choice>
                    <Choice value="words">words</Choice>
                </Choices>
            </Row>
            <Row label="Duration" hint="Seconds for time mode.">
                <Choices value={values.duration} onChange={update("duration")}>
                    <Choice value="15">15</Choice>
                    <Choice value="30">30</Choice>
                    <Choice value="60">60</Choice>
                    <Choice value="120">120</Choice>
                </Choices>
            </Row>
            <Row label="Word count" hint="Words for words mode.">
                <Choices value={values.words} onChange={update("words")}>
                    <Choice value="10">10</Choice>
                    <Choice value="25">25</Choice>
                    <Choice value="50">50</Choice>
                    <Choice value="100">100</Choice>
                </Choices>
            </Row>
            <Row label="Language" hint="Word list to draw from.">
                <Choices value={values.language} onChange={update("language")}>
                    <Choice value="english">english</Choice>
                    <Choice value="english 1k">english 1k</Choice>
                    <Choice value="code">code</Choice>
                </Choices>
            </Row>
            <Row label="Keyboard layout" hint="Matches the on-screen keyboard and drills.">
                <Choices value={values.layout} onChange={update("layout")}>
                    <Choice value="qwerty">qwerty</Choice>
                    <Choice value="dvorak">dvorak</Choice>
                    <Choice value="colemak">colemak</Choice>
                </Choices>
            </Row>
        </Section>
    );
};
