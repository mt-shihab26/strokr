import { SettingChoice, SettingChoices, SettingRow, SettingsSection } from "./primitives";

export const BehaviourSettings = () => {
    return (
        <SettingsSection title="Behaviour">
            <SettingRow
                label="Stop on error"
                hint="Block the next character until a mistake is fixed."
            >
                <SettingChoices>
                    <SettingChoice selected>off</SettingChoice>
                    <SettingChoice>letter</SettingChoice>
                    <SettingChoice>word</SettingChoice>
                </SettingChoices>
            </SettingRow>
            <SettingRow label="Quick restart" hint="Key that restarts the test.">
                <SettingChoices>
                    <SettingChoice selected>tab</SettingChoice>
                    <SettingChoice>esc</SettingChoice>
                    <SettingChoice>off</SettingChoice>
                </SettingChoices>
            </SettingRow>
            <SettingRow label="Live stats" hint="Show wpm and accuracy while typing.">
                <SettingChoices>
                    <SettingChoice selected>on</SettingChoice>
                    <SettingChoice>off</SettingChoice>
                </SettingChoices>
            </SettingRow>
            <SettingRow
                label="Focus mode"
                hint="Hide the header and footer while a test runs. Toggle any time with f."
            >
                <SettingChoices>
                    <SettingChoice selected>auto</SettingChoice>
                    <SettingChoice>always</SettingChoice>
                    <SettingChoice>off</SettingChoice>
                </SettingChoices>
            </SettingRow>
        </SettingsSection>
    );
};
