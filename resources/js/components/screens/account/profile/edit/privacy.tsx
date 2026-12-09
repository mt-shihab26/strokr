import type { TUser } from "@/types/models";

import { useForm } from "@inertiajs/react";
import { routes } from "@/lib/routes";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

type TPrivacy = {
    show_on_leaderboard: boolean;
    public_profile: boolean;
    show_history: boolean;
};

const privacyRows: [keyof TPrivacy, string, string][] = [
    [
        "show_on_leaderboard",
        "Show me on the leaderboard",
        "Your best scores appear in public rankings.",
    ],
    ["public_profile", "Public profile", "Anyone with the link can see your stats."],
    ["show_history", "Show typing history", "Let others see your past tests, not just your bests."],
];

export const Privacy = ({ user }: { user: TUser }) => {
    const { data, setData, transform, patch, processing } = useForm<TPrivacy>({
        show_on_leaderboard: user.show_on_leaderboard,
        public_profile: user.public_profile,
        show_history: user.show_history,
    });

    const toggle = (key: keyof TPrivacy, checked: boolean) => {
        setData(key, checked);
        transform((data) => ({ ...data, [key]: checked }));
        patch(routes.profile_privacy, { preserveScroll: true });
    };

    return (
        <Card
            id="privacy"
            className="scroll-mt-28 gap-0 border border-ink-900 bg-ink-900/30 p-6 shadow-none ring-0"
        >
            <CardHeader className="px-0">
                <CardTitle className="font-sans text-base font-medium tracking-normal text-ink-100 normal-case">
                    Privacy
                </CardTitle>
            </CardHeader>
            <CardContent className="mt-6 flex flex-col gap-4 px-0">
                {privacyRows.map(([key, label, hint]) => (
                    <Label
                        key={key}
                        className="cursor-pointer justify-between gap-4 font-normal tracking-normal normal-case select-auto"
                    >
                        <span>
                            <span className="block text-sm text-ink-100">{label}</span>
                            <span className="block text-xs text-ink-500">{hint}</span>
                        </span>
                        <Switch
                            checked={data[key]}
                            disabled={processing}
                            onCheckedChange={(checked) => toggle(key, checked)}
                            className="h-5 w-9 data-checked:border-primary data-checked:bg-primary data-unchecked:border-ink-800 data-unchecked:bg-ink-800"
                        />
                    </Label>
                ))}
            </CardContent>
        </Card>
    );
};
