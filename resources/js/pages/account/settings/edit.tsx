import type { TSetting } from "@/types/models";
import type { TSettingOptions } from "@/types/options";
import type { ReactNode } from "react";

import { useSettings } from "@/hooks/use-settings";

import { Choices, Row, Section } from "@/components/screens/account/settings/edit/primitives";
import { RootLayout } from "@/components/layouts/root-layout";
import { SiteLayout } from "@/components/layouts/site-layout";
import { History } from "@/components/screens/account/settings/edit/history";
import { Theme } from "@/components/screens/account/settings/edit/theme";

const Settings = ({ setting, options }: { setting: TSetting; options: TSettingOptions }) => {
    const { data, errors, handle, reset } = useSettings(setting);

    return (
        <SiteLayout title="Settings">
            <header>
                <h1 className="text-2xl font-semibold text-ink-100">Settings</h1>
                <p className="mt-1 text-sm text-ink-500">
                    Saved in your browser. Changes apply to the next test.
                </p>
            </header>
            <Section title="Test">
                <Row label="Default mode" hint="What a new test starts with.">
                    <Choices
                        value={data.mode}
                        error={errors.mode}
                        onChange={(value) => handle("mode", value)}
                        options={options.modes}
                    />
                </Row>
                <Row label="Duration" hint="Seconds for time mode.">
                    <Choices
                        value={data.duration}
                        error={errors.duration}
                        onChange={(value) => handle("duration", value)}
                        options={options.durations}
                    />
                </Row>
                <Row label="Word count" hint="Words for words mode.">
                    <Choices
                        value={data.words}
                        error={errors.words}
                        onChange={(value) => handle("words", value)}
                        options={options.word_counts}
                    />
                </Row>
                <Row label="Language" hint="Word list to draw from.">
                    <Choices
                        value={data.language}
                        error={errors.language}
                        onChange={(value) => handle("language", value)}
                        options={options.languages}
                    />
                </Row>
                <Row label="Keyboard layout" hint="Matches the on-screen keyboard and drills.">
                    <Choices
                        value={data.layout}
                        error={errors.layout}
                        onChange={(value) => handle("layout", value)}
                        options={options.layouts}
                    />
                </Row>
            </Section>
            <Section title="Behaviour">
                <Row
                    label="Stop on error"
                    hint="Block the next character until a mistake is fixed."
                >
                    <Choices
                        value={data.stop_on_error}
                        error={errors.stop_on_error}
                        onChange={(value) => handle("stop_on_error", value)}
                        options={options.stop_on_errors}
                    />
                </Row>
                <Row label="Quick restart" hint="Key that restarts the test.">
                    <Choices
                        value={data.quick_restart}
                        error={errors.quick_restart}
                        onChange={(value) => handle("quick_restart", value)}
                        options={options.quick_restarts}
                    />
                </Row>
                <Row label="Live stats" hint="Show wpm and accuracy while typing.">
                    <Choices
                        value={data.live_stats}
                        error={errors.live_stats}
                        onChange={(value) => handle("live_stats", value)}
                        options={options.live_stats}
                    />
                </Row>
                <Row
                    label="Focus mode"
                    hint="Hide the header and footer while a test runs. Toggle any time with f."
                >
                    <Choices
                        value={data.focus_mode}
                        error={errors.focus_mode}
                        onChange={(value) => handle("focus_mode", value)}
                        options={options.focus_modes}
                    />
                </Row>
            </Section>
            <Section title="Appearance">
                <Row label="Font size" hint="Size of the typing text.">
                    <Choices
                        value={data.font_size}
                        error={errors.font_size}
                        onChange={(value) => handle("font_size", value)}
                        options={options.font_sizes}
                    />
                </Row>
                <Row label="Caret" hint="Shape of the cursor.">
                    <Choices
                        value={data.caret}
                        error={errors.caret}
                        onChange={(value) => handle("caret", value)}
                        options={options.carets}
                    />
                </Row>
            </Section>
            <Section title="Goals">
                <Row label="Daily goal" hint="Minutes of typing that keep your streak alive.">
                    <Choices
                        value={data.daily_goal}
                        error={errors.daily_goal}
                        onChange={(value) => handle("daily_goal", value)}
                        options={options.daily_goals}
                    />
                </Row>
                <Row label="Target speed" hint="Shown as a line on your charts.">
                    <Choices
                        value={data.target_speed}
                        error={errors.target_speed}
                        onChange={(value) => handle("target_speed", value)}
                        options={options.target_speeds}
                    />
                </Row>
                <Row label="Reminder" hint="A browser notification if you haven't practised today.">
                    <Choices
                        value={data.reminder}
                        error={errors.reminder}
                        onChange={(value) => handle("reminder", value)}
                        options={options.reminders}
                    />
                </Row>
            </Section>
            <Section title="Sound">
                <Row label="Key sound" hint="Play a click on every keystroke.">
                    <Choices
                        value={data.key_sound}
                        error={errors.key_sound}
                        onChange={(value) => handle("key_sound", value)}
                        options={options.key_sounds}
                    />
                </Row>
                <Row label="Error sound" hint="A short tone when you hit the wrong key.">
                    <Choices
                        value={data.error_sound}
                        error={errors.error_sound}
                        onChange={(value) => handle("error_sound", value)}
                        options={options.error_sounds}
                    />
                </Row>
                <Row label="Volume" hint="Applies to all sounds.">
                    <Choices
                        value={data.volume}
                        error={errors.volume}
                        onChange={(value) => handle("volume", value)}
                        options={options.volumes}
                    />
                </Row>
            </Section>
            <Theme />
            <History onReset={reset} />
        </SiteLayout>
    );
};

Settings.layout = (page: ReactNode) => <RootLayout>{page}</RootLayout>;

export default Settings;
