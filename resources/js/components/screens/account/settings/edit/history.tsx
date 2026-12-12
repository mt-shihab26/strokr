import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";

import { useState } from "react";

import { Button } from "@/components/ui/button";

export const History = ({ onReset }: { onReset: () => void }) => {
    const [open, setOpen] = useState(false);

    const handleReset = () => {
        onReset();
        setOpen(false);
    };

    return (
        <section className="flex flex-wrap items-center justify-between gap-4 border border-destructive/30 bg-destructive/5 p-4">
            <div>
                <p className="text-sm font-medium text-destructive">Reset settings</p>
                <p className="text-xs text-ink-300">Puts every setting back to its default.</p>
            </div>
            <Dialog open={open} onOpenChange={setOpen}>
                <DialogTrigger
                    render={
                        <button className="cursor-pointer border border-destructive/40 px-4 py-2 text-sm text-destructive hover:bg-destructive/10">
                            Reset settings
                        </button>
                    }
                />
                <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                        <DialogTitle>Reset all settings?</DialogTitle>
                        <DialogDescription>
                            Every setting goes back to its default. Your tests aren't affected.
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                        <DialogClose
                            render={
                                <Button variant="ghost" className="cursor-pointer">
                                    Cancel
                                </Button>
                            }
                        />
                        <Button
                            variant="destructive"
                            className="cursor-pointer"
                            onClick={handleReset}
                        >
                            Reset settings
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </section>
    );
};
