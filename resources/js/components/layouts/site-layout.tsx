import type { ReactNode } from "react";

import { Head } from "@inertiajs/react";

export const SiteLayout = ({
    title,
    description,
    children,
}: {
    title: string;
    description?: string;
    children: ReactNode;
}) => {
    return (
        <>
            <Head title={title}>
                {description && (
                    <meta head-key="description" name="description" content={description} />
                )}
            </Head>
            {children}
        </>
    );
};
