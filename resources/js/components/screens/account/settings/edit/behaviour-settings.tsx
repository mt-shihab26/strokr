import { useState } from "react";

import { Choice, Choices, Row, Section } from "./primitives";

export const BehaviourSettings = () => {
    const [values, setValues] = useState({ stop: "off", restart: "tab", stats: "on", focus: "auto" });
    const update = (key: keyof typeof values) => (value: string) => setValues((current) => ({ ...current, [key]: value }));

    return (
        <Section title="Behaviour">
            <Row
                label="Stop on error"
                hint="Block the next character until a mistake is fixed."
            >
                <Choices value={values.stop} onChange={update("stop")}>
                    <Choice value="off">off</Choice>
                    <Choice value="letter">letter</Choice>
                    <Choice value="word">word</Choice>
                </Choices>
            </Row>
            <Row label="Quick restart" hint="Key that restarts the test.">
                <Choices value={values.restart} onChange={update("restart")}>
                    <Choice value="tab">tab</Choice>
                    <Choice value="esc">esc</Choice>
                    <Choice value="off">off</Choice>
                </Choices>
            </Row>
            <Row label="Live stats" hint="Show wpm and accuracy while typing.">
                <Choices value={values.stats} onChange={update("stats")}>
                    <Choice value="on">on</Choice>
                    <Choice value="off">off</Choice>
                </Choices>
            </Row>
            <Row
                label="Focus mode"
                hint="Hide the header and footer while a test runs. Toggle any time with f."
            >
                <Choices value={values.focus} onChange={update("focus")}>
                    <Choice value="auto">auto</Choice>
                    <Choice value="always">always</Choice>
                    <Choice value="off">off</Choice>
                </Choices>
            </Row>
        </Section>
    );
};
