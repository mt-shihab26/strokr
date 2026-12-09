import { SettingChoice, SettingChoices, SettingRow, SettingsSection } from "./primitives";

export const TestSettings = () => {
    return (
        <SettingsSection title="Test">
            <SettingRow label="Default mode" hint="What a new test starts with.">
                <SettingChoices>
                    <SettingChoice selected>time</SettingChoice>
                    <SettingChoice>words</SettingChoice>
                </SettingChoices>
            </SettingRow>
            <SettingRow label="Duration" hint="Seconds for time mode.">
                <SettingChoices>
                    <SettingChoice>15</SettingChoice>
                    <SettingChoice selected>30</SettingChoice>
                    <SettingChoice>60</SettingChoice>
                    <SettingChoice>120</SettingChoice>
                </SettingChoices>
            </SettingRow>
            <SettingRow label="Word count" hint="Words for words mode.">
                <SettingChoices>
                    <SettingChoice>10</SettingChoice>
                    <SettingChoice>25</SettingChoice>
                    <SettingChoice selected>50</SettingChoice>
                    <SettingChoice>100</SettingChoice>
                </SettingChoices>
            </SettingRow>
            <SettingRow label="Language" hint="Word list to draw from.">
                <SettingChoices>
                    <SettingChoice selected>english</SettingChoice>
                    <SettingChoice>english 1k</SettingChoice>
                    <SettingChoice>code</SettingChoice>
                </SettingChoices>
            </SettingRow>
            <SettingRow label="Keyboard layout" hint="Matches the on-screen keyboard and drills.">
                <SettingChoices>
                    <SettingChoice selected>qwerty</SettingChoice>
                    <SettingChoice>dvorak</SettingChoice>
                    <SettingChoice>colemak</SettingChoice>
                </SettingChoices>
            </SettingRow>
        </SettingsSection>
    );
};
