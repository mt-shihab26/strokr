import { useState } from "react";

import { Choice, Choices, Row, Section } from "./primitives";

export const GoalsSettings = () => {
    const [values, setValues] = useState({ daily: "10m", speed: "80", reminder: "21:00" });
    const update = (key: keyof typeof values) => (value: string) => setValues((current) => ({ ...current, [key]: value }));

    return (
        <Section title="Goals">
            <Row label="Daily goal" hint="Minutes of typing that keep your streak alive.">
                <Choices value={values.daily} onChange={update("daily")}>
                    <Choice value="off">off</Choice>
                    <Choice value="5m">5m</Choice>
                    <Choice value="10m">10m</Choice>
                    <Choice value="20m">20m</Choice>
                    <Choice value="30m">30m</Choice>
                </Choices>
            </Row>
            <Row label="Target speed" hint="Shown as a line on your charts.">
                <Choices value={values.speed} onChange={update("speed")}>
                    <Choice value="60">60</Choice>
                    <Choice value="80">80</Choice>
                    <Choice value="100">100</Choice>
                    <Choice value="120">120</Choice>
                </Choices>
            </Row>
            <Row
                label="Reminder"
                hint="A browser notification if you haven't practised today."
            >
                <Choices value={values.reminder} onChange={update("reminder")}>
                    <Choice value="off">off</Choice>
                    <Choice value="18:00">18:00</Choice>
                    <Choice value="21:00">21:00</Choice>
                </Choices>
            </Row>
        </Section>
    );
};
