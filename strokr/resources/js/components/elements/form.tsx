import type { ReactNode } from "react";

export const From = ({
    onSubmit,
    children,
    className,
}: {
    onSubmit: () => void;
    children: ReactNode;
    className?: string;
}) => {
    return (
        <form
            onSubmit={(e) => {
                e.preventDefault();
                onSubmit();
            }}
            className={className}
        >
            {children}
        </form>
    );
};
