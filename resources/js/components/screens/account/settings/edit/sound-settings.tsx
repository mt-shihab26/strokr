import { SettingChoice, SettingChoices, SettingRow, SettingsSection } from "./primitives";

export const SoundSettings = () => {
    return (
        <SettingsSection title="Sound">
            <SettingRow label="Key sound" hint="Play a click on every keystroke.">
                <SettingChoices>
                    <SettingChoice>off</SettingChoice>
                    <SettingChoice selected>soft</SettingChoice>
                    <SettingChoice>click</SettingChoice>
                    <SettingChoice>typewriter</SettingChoice>
                </SettingChoices>
            </SettingRow>
            <SettingRow label="Error sound" hint="A short tone when you hit the wrong key.">
                <SettingChoices>
                    <SettingChoice selected>off</SettingChoice>
                    <SettingChoice>on</SettingChoice>
                </SettingChoices>
            </SettingRow>
            <SettingRow label="Volume" hint="Applies to all sounds.">
                <SettingChoices>
                    <SettingChoice>25%</SettingChoice>
                    <SettingChoice selected>50%</SettingChoice>
                    <SettingChoice>75%</SettingChoice>
                    <SettingChoice>100%</SettingChoice>
                </SettingChoices>
            </SettingRow>
        </SettingsSection>
    );
};
