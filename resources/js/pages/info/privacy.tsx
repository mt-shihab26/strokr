import { accessPublic } from "@/lib/access";
import { createFileRoute, Link } from "@tanstack/react-router";
import { issuesUrl } from "@/lib/links";

import { ProseLayout } from "@/components/layouts/prose-layout";

export const Route = createFileRoute("/_info/privacy")({
    beforeLoad: accessPublic,
    head: () => ({ meta: [{ title: "Privacy — strokr" }] }),
    component: Privacy,
});

function Privacy() {
    return (
        <ProseLayout
            kicker="legal"
            heading="Privacy policy"
            updated="November 24, 2026"
            sections={[
                {
                    title: "Summary",
                    body: [
                        "strokr collects as little as it can. Without an account, your tests stay in your browser and never reach our servers.",
                    ],
                },
                {
                    title: "What we store",
                    body: [
                        "If you sign in, we store your email, username and the results of tests you finish: speed, accuracy, mode and date.",
                        "We don't store the text you type in Custom mode unless you save it to your library.",
                    ],
                },
                {
                    title: "Cookies",
                    body: [
                        "We use one cookie to keep you signed in. No advertising or tracking cookies.",
                    ],
                },
                {
                    title: "Your choices",
                    body: [
                        <>
                            You can export or delete all your data from{" "}
                            <Link
                                to="/profile/edit"
                                hash="danger"
                                className="text-primary hover:underline"
                            >
                                account settings
                            </Link>{" "}
                            at any time.
                        </>,
                    ],
                },
                {
                    title: "Contact",
                    body: [
                        <>
                            Questions? Open an issue on{" "}
                            <a href={issuesUrl} className="text-primary hover:underline">
                                GitHub
                            </a>
                            .
                        </>,
                    ],
                },
            ]}
        />
    );
}
