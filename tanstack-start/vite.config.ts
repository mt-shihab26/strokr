import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import { nitro } from "nitro/vite";
import { defineConfig, lazyPlugins } from "vite-plus";

import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
    resolve: { tsconfigPaths: true },
    plugins: lazyPlugins(() => [
        nitro(),
        tailwindcss(),
        tanstackStart({ router: { generatedRouteTree: "tree.gen.ts" } }),
        react(),
    ]),
    server: {
        watch: {
            ignored: [
                "**/.agents/**",
                "**/.claude/**",
                "**/.cursor/**",
                "**/.junie/**", //
            ],
        },
    },
    test: {
        include: ["tests/**/*.test.ts"],
        environment: "node",
        passWithNoTests: true,
    },
    lint: {
        ignorePatterns: [
            "node_modules/**",
            "public/**",
            ".output/**",
            ".nitro/**",
            ".tanstack/**",
            "src/tree.gen.ts",
        ],
        options: {
            denyWarnings: true,
            typeAware: true,
        },
        overrides: [
            {
                files: [
                    "src/components/**",
                    "src/hooks/**",
                    "src/rules/**",
                    "src/routes/**/*.tsx",
                    "src/lib/*.ts",
                ],
                rules: {
                    "no-restricted-imports": [
                        "error",
                        {
                            patterns: [
                                {
                                    group: [
                                        "@/lib/server/*",
                                        "@/models/*",
                                        "@/middlewares/*",
                                        "@/schemas",
                                        "@/schemas/*",
                                    ],
                                    message:
                                        "Server-only code. Call it through a server action in src/actions instead.",
                                },
                            ],
                        },
                    ],
                },
            },
        ],
    },
    fmt: {
        printWidth: 100,
        tabWidth: 4,
        singleQuote: false,
        semi: true,
        singleAttributePerLine: false,
        htmlWhitespaceSensitivity: "css",
        ignorePatterns: ["src/tree.gen.ts"],
        overrides: [
            {
                files: ["*.yml", "*.yaml"],
                options: { tabWidth: 2 },
            },
        ],
        sortTailwindcss: { stylesheet: "src/styles/main.css" },
    },
});
