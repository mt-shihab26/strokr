import type { ComponentProps, ReactNode } from "react";

import { useState } from "react";

import { EyeIcon } from "@/components/icons/eye-icon";
import { EyeOffIcon } from "@/components/icons/eye-off-icon";
import { InputField } from "./input-field";

type TProps = Omit<ComponentProps<typeof InputField>, "type" | "label" | "end" | "onChange">;

export const PasswordField = ({
    label = "Password",
    onChange,
    visible: controlledVisible,
    onVisibleChange,
    ...props
}: TProps & {
    label?: ReactNode;
    onChange: (v: string) => void;
    visible?: boolean;
    onVisibleChange?: (visible: boolean) => void;
}) => {
    const [ownVisible, setOwnVisible] = useState(false);

    const visible = controlledVisible ?? ownVisible;
    const setVisible = onVisibleChange ?? setOwnVisible;
    const Icon = visible ? EyeOffIcon : EyeIcon;

    return (
        <InputField
            label={label}
            type={visible ? "text" : "password"}
            name="password"
            autoComplete="current-password"
            placeholder={visible ? "e.g. correct-horse-battery" : "••••••••"}
            end={
                <button
                    type="button"
                    aria-label={visible ? "Hide password" : "Show password"}
                    aria-pressed={visible}
                    onClick={() => setVisible(!visible)}
                    className="grid size-10 cursor-pointer place-items-center text-ink-500 hover:text-ink-300"
                >
                    <Icon className="size-4" stroke="currentColor" />
                </button>
            }
            onChange={(e) => onChange(String(e.target.value))}
            {...props}
        />
    );
};
