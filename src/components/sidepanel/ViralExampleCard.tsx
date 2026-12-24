import { useState, useCallback, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { ShuffleIcon } from "@/src/components/ui/Icons";
import {
  getRandomExample,
  preloadQueries,
  VIRAL_CATEGORIES,
  type ViralExample,
} from "@/src/lib/viral-examples";

export function ViralExampleCard() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const [example, setExample] = useState<ViralExample>(() => getRandomExample(lang));

  useEffect(() => {
    preloadQueries(lang).then(() => {
      setExample(getRandomExample(lang));
    });
  }, [lang]);

  const category = VIRAL_CATEGORIES[example.categoryId];

  const handleShuffle = useCallback(() => {
    setExample(getRandomExample(lang));
  }, [lang]);

  const handleTry = useCallback(() => {
    chrome.runtime.sendMessage({ type: "DETACH_BATCH_SEARCH", query: example.query });
  }, [example.query]);

  return (
    <section className="rounded-2xl border border-border bg-surface p-4">
      <div className="flex items-center justify-between gap-2 mb-2.5">
        <span className="flex items-center gap-2 text-xs font-semibold text-text-secondary">
          <span className="text-base leading-none">{category?.icon ?? "🔥"}</span>
          {category ? t(category.labelKey) : ""}
        </span>
        <button
          type="button"
          onClick={handleShuffle}
          className="flex items-center gap-1 text-xs text-text-secondary hover:text-primary transition-colors cursor-pointer"
        >
          <ShuffleIcon className="w-3 h-3" />
          {t("viral.shuffle")}
        </button>
      </div>

      <p className="text-sm leading-relaxed text-text line-clamp-4">{example.query}</p>

      <button
        type="button"
        onClick={handleTry}
        className="mt-3 text-xs font-semibold text-primary hover:text-primary-hover transition-colors cursor-pointer"
      >
        {t("viral.tryThis")} →
      </button>
    </section>
  );
}
