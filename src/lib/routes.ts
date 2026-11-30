export type TAccess = "guest" | "private" | "protected";

export const routes: { path: string; access: TAccess; verified?: boolean }[] = [
    { path: "/", access: "protected" },
    { path: "/about", access: "protected" },
    { path: "/privacy", access: "protected" },
    { path: "/terms", access: "protected" },
    { path: "/sitemap", access: "protected" },
    { path: "/login", access: "guest" },
    { path: "/signup", access: "guest" },
    { path: "/forgot-password", access: "guest" },
    { path: "/reset-password/$token", access: "guest" },
    { path: "/verify-email", access: "private" },
    { path: "/profile", access: "private" },
    { path: "/profile/edit", access: "private" },
];

const matches = (pattern: string, path: string) => {
    const patternParts = pattern.split("/");
    const pathParts = path.split("/");
    return (
        patternParts.length === pathParts.length &&
        patternParts.every((part, index) => part.startsWith("$") || part === pathParts[index])
    );
};

export const getRoute = (path: string) => routes.find((route) => matches(route.path, path));
