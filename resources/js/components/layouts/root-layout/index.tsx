import type { ReactNode } from "react";

import { useFlash } from "@/hooks/use-flash";

import { Header } from "./header";
import { Footer } from "./footer";

export const RootLayout = ({ children }: { children: ReactNode }) => {
    useFlash();
    return (
        <div className="mx-auto flex min-h-screen max-w-5xl flex-col px-6">
            <Header />
            <main id="main" className="flex flex-1 flex-col justify-center gap-8 pb-16">
                {children}
            </main>
            <Footer />
        </div>
    );
};
