import { useTranslation } from "react-i18next";
import { browser } from "wxt/browser";
import { useSettings } from "@/src/hooks/useSettings";
import { useSiteConfig } from "@/src/hooks/useSiteConfig";
import { SettingsSection } from "@/src/components/settings/SettingsSection";
import { SiteToggleList } from "@/src/components/settings/SiteToggleList";
import { PromptTemplateEditor } from "@/src/components/settings/PromptTemplateEditor";
import { ThemeSelector } from "@/src/components/settings/ThemeSelector";
import LanguageSelector from "@/src/components/settings/LanguageSelector";
import { Spinner } from "@/src/components/ui/Spinner";

export default function SettingsPage() {
  const { t } = useTranslation();
  const { settings, updateSettings, setSiteEnabled } = useSettings();
  const { siteConfigs, loading: configLoading } = useSiteConfig();

  if (!settings || configLoading) {
    return (
      <div className="p-5 flex justify-center">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="p-5 max-w-3xl mx-auto animate-in fade-in duration-300">
      <h1 className="text-xl font-bold tracking-tight mb-5 text-text">{t("settings.title")}</h1>

      <SettingsSection
        title={t("settings.searchEngines")}
        description={t("settings.searchEnginesDesc")}
      >
        <SiteToggleList
          sites={siteConfigs}
          enabledSites={settings.enabledSites}
          onToggle={(siteName, enabled) => void setSiteEnabled(siteName, enabled)}
        />
      </SettingsSection>

      <SettingsSection title={t("settings.theme")} description={t("settings.themeDesc")}>
        <ThemeSelector
          currentTheme={settings.theme}
          onThemeChange={(theme) => void updateSettings({ theme })}
        />
      </SettingsSection>

      <SettingsSection title={t("settings.language")} description={t("settings.languageDesc")}>
        <LanguageSelector
          currentLanguage={settings.language}
          onLanguageChange={(language) => void updateSettings({ language })}
        />
      </SettingsSection>

      <SettingsSection
        title={t("settings.promptTemplates")}
        description={t("settings.promptTemplatesDesc")}
        placeholderHint={t("settings.promptTemplatesHint")}
      >
        <PromptTemplateEditor
          templates={settings.promptTemplates}
          onSave={(promptTemplates) => void updateSettings({ promptTemplates })}
        />
      </SettingsSection>

      <SettingsSection
        title={t("settings.exportAllTemplates")}
        description={t("settings.exportAllTemplatesDesc")}
        placeholderHint={t("settings.exportAllTemplatesHint")}
      >
        <PromptTemplateEditor
          templates={settings.exportAllTemplates}
          onSave={(exportAllTemplates) => void updateSettings({ exportAllTemplates })}
        />
      </SettingsSection>

      <SettingsSection
        title={t("settings.defaultExportName")}
        description={t("settings.defaultExportNameDesc")}
      >
        <input
          type="text"
          value={settings.defaultExportName}
          onChange={(e) => void updateSettings({ defaultExportName: e.target.value })}
          placeholder={t("settings.defaultExportNamePlaceholder")}
          aria-label={t("settings.defaultExportName")}
          className="w-full max-w-sm px-3 py-2.5 bg-surface border border-border rounded-lg text-sm text-text placeholder:text-text-secondary"
        />
      </SettingsSection>

      <p className="pt-4 border-t border-border text-xs text-text-secondary">
        LLM Crosser v{browser.runtime.getManifest().version}
      </p>
    </div>
  );
}
