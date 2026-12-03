import { wgslVitePlugin } from "@vgpu/wgsl/loader-vite";
import { defineConfig, lazyPlugins } from "vite-plus";

import inertia from "@inertiajs/vite";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import laravel from "laravel-vite-plugin";

export default defineConfig({
    resolve: { tsconfigPaths: true },
    plugins: lazyPlugins(() => [
        laravel({
            input: "resources/js/app.tsx",
            refresh: ["resources/views/**"],
            detectTls: false,
        }),
        inertia(),
        tailwindcss(),
        react(),
        wgslVitePlugin(),
    ]),
    server: {
        host: "localhost",
        watch: {
            ignored: [
                "**/storage/**",
                "**/target/**",
                "**/.agents/**",
                "**/.claude/**",
                "**/.cursor/**",
                "**/.junie/**",
            ],
        },
    },
    test: {
        include: ["resources/js/tests/**/*.test.ts"],
        environment: "node",
        passWithNoTests: true,
    },
    lint: {
        ignorePatterns: [
            "node_modules/**",
            "public/**",
            "bootstrap/ssr/**",
            "storage/**",
            "target/**",
        ],
        options: {
            denyWarnings: true,
            typeAware: true,
            typeCheck: true,
        },
    },
    fmt: {
        printWidth: 100,
        tabWidth: 4,
        singleQuote: false,
        semi: true,
        singleAttributePerLine: false,
        htmlWhitespaceSensitivity: "css",
        ignorePatterns: ["**/*.md", "resources/views/**"],
        sortTailwindcss: { stylesheet: "resources/css/app.css" },
        overrides: [
            {
                files: ["*.yml", "*.yaml"],
                options: { tabWidth: 2 },
            },
        ],
    },
});
