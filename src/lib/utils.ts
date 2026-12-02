export { cn } from "cn";

export const getText = (form: FormData, name: string) => {
    const value = form.get(name);
    return typeof value === "string" ? value : "";
};

export const getInitials = (name: string) => {
    const words = name
        .trim()
        .split(/[\s_-]+/)
        .filter(Boolean);
    const initials = words.length > 1 ? words[0][0] + words[1][0] : (words[0] ?? "").slice(0, 2);
    return initials.toUpperCase();
};

const monthYearFormat = new Intl.DateTimeFormat("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
});

export const formatMonthYear = (date: Date) => {
    return monthYearFormat.format(date);
};

export const minute = 60_000;
export const hour = 60 * minute;
