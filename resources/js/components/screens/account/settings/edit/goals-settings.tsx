import { SettingChoice, SettingChoices, SettingRow, SettingsSection } from "./primitives";

export const GoalsSettings = () => {
    return (
        <SettingsSection title="Goals">
            <SettingRow label="Daily goal" hint="Minutes of typing that keep your streak alive.">
                <SettingChoices>
                    <SettingChoice>off</SettingChoice>
                    <SettingChoice>5m</SettingChoice>
                    <SettingChoice selected>10m</SettingChoice>
                    <SettingChoice>20m</SettingChoice>
                    <SettingChoice>30m</SettingChoice>
                </SettingChoices>
            </SettingRow>
            <SettingRow label="Target speed" hint="Shown as a line on your charts.">
                <SettingChoices>
                    <SettingChoice>60</SettingChoice>
                    <SettingChoice selected>80</SettingChoice>
                    <SettingChoice>100</SettingChoice>
                    <SettingChoice>120</SettingChoice>
                </SettingChoices>
            </SettingRow>
            <SettingRow
                label="Reminder"
                hint="A browser notification if you haven't practised today."
            >
                <SettingChoices>
                    <SettingChoice>off</SettingChoice>
                    <SettingChoice>18:00</SettingChoice>
                    <SettingChoice selected>21:00</SettingChoice>
                </SettingChoices>
            </SettingRow>
        </SettingsSection>
    );
};
