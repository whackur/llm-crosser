import { ChevronDownIcon } from "@/src/components/ui/Icons";
import type { LanguageCode } from "@/src/types/settings";

const LANGUAGES = [
  { code: "en", name: "English", nativeName: "English" },
  { code: "ko", name: "Korean", nativeName: "한국어" },
  { code: "ja", name: "Japanese", nativeName: "日本語" },
  { code: "zh", name: "Chinese", nativeName: "中文" },
  { code: "pt", name: "Portuguese", nativeName: "Português" },
  { code: "ru", name: "Russian", nativeName: "Русский" },
  { code: "fr", name: "French", nativeName: "Français" },
] as const satisfies ReadonlyArray<{ code: LanguageCode; name: string; nativeName: string }>;

interface LanguageSelectorProps {
  currentLanguage: LanguageCode;
  onLanguageChange: (language: LanguageCode) => void;
}

export default function LanguageSelector({
  currentLanguage,
  onLanguageChange,
}: LanguageSelectorProps) {
  return (
    <div className="relative group max-w-xs">
      <select
        value={currentLanguage}
        onChange={(e) => onLanguageChange(e.target.value as LanguageCode)}
        className="w-full px-4 py-2.5 rounded-lg border border-border bg-surface text-text text-sm transition-colors appearance-none cursor-pointer hover:border-primary/50 pr-10"
      >
        {LANGUAGES.map((lang) => (
          <option key={lang.code} value={lang.code}>
            {lang.nativeName} ({lang.name})
          </option>
        ))}
      </select>
      <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-text-secondary group-hover:text-primary transition-colors">
        <ChevronDownIcon className="w-4 h-4" />
      </div>
    </div>
  );
}
