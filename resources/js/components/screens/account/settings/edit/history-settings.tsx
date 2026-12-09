export const HistorySettings = () => {
    return (
    <section className="flex flex-wrap items-center justify-between gap-4 border border-rose-950 bg-rose-950/20 p-4">
        <div>
            <p className="text-sm text-ink-100">Clear history</p>
            <p className="text-xs text-ink-500">Deletes every saved test. This can't be undone.</p>
        </div>
        <a href="#confirm-clear-history" className="border border-rose-900 px-4 py-2 text-sm text-rose-400 hover:bg-rose-950">Clear history</a>
        <div id="confirm-clear-history" className="fixed inset-0 z-50 hidden items-center justify-center bg-black/60 p-4">
            <div className="max-w-md border border-ink-800 bg-ink-950 p-6">
                <h2 className="text-lg font-semibold text-ink-100">Clear all history?</h2>
                <p className="mt-2 text-sm text-ink-400">This deletes all 128 saved tests and resets your personal bests. It can't be undone.</p>
                <div className="mt-6 flex justify-end gap-3">
                    <a href="#" className="px-4 py-2 text-sm text-ink-400">Cancel</a>
                    <button className="bg-rose-900 px-4 py-2 text-sm text-rose-100">Clear history</button>
                </div>
            </div>
        </div>
    </section>
    );
};
