import type { ReactNode } from "react";

import { RootLayout } from "@/components/layouts/root-layout";
import { SiteLayout } from "@/components/layouts/site-layout";

import laravel from "@assets/laravel.svg";
import sky from "@assets/sky.webp";

const docs = "https://laravel.com/rust/docs";

const Welcome = ({ version }: { version: string }) => {
    return (
        <SiteLayout
            title="strokr — typing speed trainer"
            description="A keyboard-first typing speed trainer with per-character feedback, charts and history."
        >
            <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-white text-[#706f6c]">
                <div
                    className="absolute inset-0 bg-cover bg-top bg-no-repeat opacity-20"
                    style={{ backgroundImage: `url(${sky})` }}
                />

                <footer className="absolute inset-x-0 bottom-6 flex items-center justify-center gap-4">
                    <img
                        src={laravel}
                        alt="Laravel"
                        title={`Laravel for Rust v${version}`}
                        className="h-6 w-auto opacity-65"
                    />
                    <a
                        href={docs}
                        target="_blank"
                        className="text-[11px] font-medium text-zinc-400 underline decoration-zinc-500/30 underline-offset-4 transition hover:decoration-zinc-500"
                    >
                        Documentation
                    </a>
                </footer>
            </div>
        </SiteLayout>
    );
};

Welcome.layout = (page: ReactNode) => <RootLayout>{page}</RootLayout>;

export default Welcome;
