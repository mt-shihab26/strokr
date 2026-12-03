import { renderEmail } from "@/lib/server/mailer";

import { Layout } from "./layout";

export const changeEmailEmail = (to: string, url: string) => {
    return renderEmail({
        to,
        subject: "Confirm your new email for strokr",
        element: (
            <Layout
                preview="Confirm this address to use it for your strokr account"
                heading="Confirm your new email"
                action="Confirm email"
                url={url}
            >
                Someone asked to use this address for a strokr account. If it wasn't you, ignore
                this email. The link expires in 24 hours.
            </Layout>
        ),
    });
};
