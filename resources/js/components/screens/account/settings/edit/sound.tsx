import { useState } from "react";

import { Choice, Choices, Row, Section } from "./primitives";

export const Sound = () => {
    const [values, setValues] = useState({ keySound: "soft", errorSound: "off", volume: "50%" });
    const update = (key: keyof typeof values) => (value: string) =>
        setValues((current) => ({ ...current, [key]: value }));

    return (
        <Section title="Sound">
            <Row label="Key sound" hint="Play a click on every keystroke.">
                <Choices value={values.keySound} onChange={update("keySound")}>
                    <Choice value="off">off</Choice>
                    <Choice value="soft">soft</Choice>
                    <Choice value="click">click</Choice>
                    <Choice value="typewriter">typewriter</Choice>
                </Choices>
            </Row>
            <Row label="Error sound" hint="A short tone when you hit the wrong key.">
                <Choices value={values.errorSound} onChange={update("errorSound")}>
                    <Choice value="off">off</Choice>
                    <Choice value="on">on</Choice>
                </Choices>
            </Row>
            <Row label="Volume" hint="Applies to all sounds.">
                <Choices value={values.volume} onChange={update("volume")}>
                    <Choice value="25%">25%</Choice>
                    <Choice value="50%">50%</Choice>
                    <Choice value="75%">75%</Choice>
                    <Choice value="100%">100%</Choice>
                </Choices>
            </Row>
        </Section>
    );
};
