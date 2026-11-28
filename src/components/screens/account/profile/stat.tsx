export const Stat = ({ label, value, hint }: { label: string; value: string; hint?: string }) => {
    return (
        <div className="rounded-xl border border-ink-900 bg-ink-900/40 p-4">
            <p className="text-xs text-ink-500">{label}</p>
            <p className="mt-1 font-mono text-3xl font-bold text-ink-100">{value}</p>
            {hint && <p className="mt-1 text-xs text-ink-600">{hint}</p>}
        </div>
    );
};
