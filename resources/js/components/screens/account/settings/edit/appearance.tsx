import { useState } from "react";

import { Choice, Choices, Row, Section } from "./primitives";

export const Appearance = () => {
    const [values, setValues] = useState({ fontSize: "medium", caret: "line" });
    const update = (key: keyof typeof values) => (value: string) =>
        setValues((current) => ({ ...current, [key]: value }));

    return (
        <Section title="Appearance">
            <Row label="Font size" hint="Size of the typing text.">
                <Choices value={values.fontSize} onChange={update("fontSize")}>
                    <Choice value="small">small</Choice>
                    <Choice value="medium">medium</Choice>
                    <Choice value="large">large</Choice>
                </Choices>
            </Row>
            <Row label="Caret" hint="Shape of the cursor.">
                <Choices value={values.caret} onChange={update("caret")}>
                    <Choice value="line">line</Choice>
                    <Choice value="block">block</Choice>
                    <Choice value="underline">underline</Choice>
                </Choices>
            </Row>
        </Section>
    );
};
