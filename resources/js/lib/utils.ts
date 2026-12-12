export { cn } from "cn";

export const getInitials = (name: string) => {
    const words = name
        .trim()
        .split(/[\s_-]+/)
        .filter(Boolean);
    const initials = words.length > 1 ? words[0][0] + words[1][0] : (words[0] ?? "").slice(0, 2);
    return initials.toUpperCase();
};

export const getPublicFile = (path: string) => {
    return `/storage/${path}`;
};

export const formatSeconds = (seconds: number) => {
    return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
};

const monthYearFormat = new Intl.DateTimeFormat("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
});

export const formatMonthYear = (date: Date | string) => {
    return monthYearFormat.format(typeof date === "string" ? new Date(date) : date);
};

export const isServer = () => {
    return typeof window === "undefined";
};
