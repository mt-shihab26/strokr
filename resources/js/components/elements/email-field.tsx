import type { ComponentProps, ReactNode } from "react";

import { InputField } from "./input-field";

type TProps = Omit<ComponentProps<typeof InputField>, "type" | "label" | "onChange">;

export const EmailField = ({
    label = "Email",
    onChange,
    ...props
}: TProps & { label?: ReactNode; onChange: (v: string) => void }) => {
    return (
        <InputField
            label={label}
            type="email"
            name="email"
            autoComplete="email"
            placeholder="you@example.com"
            onChange={(e) => onChange(String(e.target.value))}
            {...props}
        />
    );
};
