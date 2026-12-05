export const minPasswordLength = 8;

export const strengthColors = [
    "bg-rose-500",
    "bg-amber-500",
    "bg-lime-500", //
    "bg-emerald-500",
];

export const getStrengthColor = (index: number) => {
    return strengthColors[index - 1];
};

export const isTooShort = (password: string): boolean => {
    return password.length > 0 && password.length < minPasswordLength;
};

export const getStrength = (password: string): number => {
    if (!password) return 0;
    const checks = [
        password.length >= minPasswordLength,
        /[a-z]/.test(password) && /[A-Z]/.test(password),
        /\d/.test(password),
        /[^A-Za-z0-9]/.test(password),
    ];
    return Math.max(1, checks.filter(Boolean).length);
};

const strengthLabels = ["Weak password", "Fair password", "Good password", "Strong password"];

export const getStrengthLabel = (index: number) => {
    return strengthLabels[index - 1];
};
