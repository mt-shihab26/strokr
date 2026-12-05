import type { ComponentProps, ReactNode } from "react";

import { InputField } from "./input-field";

type TProps = Omit<ComponentProps<typeof InputField>, "type" | "onChange">;

export const TextField = ({
    onChange,
    ...props
}: TProps & { label?: ReactNode; onChange: (v: string) => void }) => {
    return <InputField type="text" onChange={(e) => onChange(String(e.target.value))} {...props} />;
};
