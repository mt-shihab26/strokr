import { SettingChoice, SettingChoices, SettingRow, SettingsSection } from "./primitives";

export const AppearanceSettings = () => {
    return (
        <SettingsSection title="Appearance">
            <SettingRow label="Font size" hint="Size of the typing text.">
                <SettingChoices>
                    <SettingChoice>small</SettingChoice>
                    <SettingChoice selected>medium</SettingChoice>
                    <SettingChoice>large</SettingChoice>
                </SettingChoices>
            </SettingRow>
            <SettingRow label="Caret" hint="Shape of the cursor.">
                <SettingChoices>
                    <SettingChoice selected>line</SettingChoice>
                    <SettingChoice>block</SettingChoice>
                    <SettingChoice>underline</SettingChoice>
                </SettingChoices>
            </SettingRow>
        </SettingsSection>
    );
};
