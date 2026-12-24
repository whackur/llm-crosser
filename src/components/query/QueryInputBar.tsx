import React, { useState, useEffect, useRef, useCallback, KeyboardEvent } from "react";
import { useTranslation } from "react-i18next";
import { ArrowUpIcon } from "@/src/components/ui/Icons";
import { TemplateChip } from "@/src/components/ui/TemplateChip";
import { applyTemplate } from "@/src/lib/query-template";

const MODIFIER_KEY = /Mac|iPod|iPhone|iPad/.test(navigator.platform) ? "Cmd" : "Ctrl";
const MAX_INPUT_HEIGHT_PX = 160;

interface QueryInputBarProps {
  onSend: (query: string) => void;
  initialQuery?: string;
  promptTemplates?: Array<{ id: string; name: string; template: string }>;
  disabled?: boolean;
  attachment?: React.ReactNode;
}

export const QueryInputBar: React.FC<QueryInputBarProps> = ({
  onSend,
  initialQuery = "",
  promptTemplates = [],
  disabled = false,
  attachment,
}) => {
  const { t } = useTranslation();
  const [query, setQuery] = useState(initialQuery);
  const [activeTemplateId, setActiveTemplateId] = useState<string | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (initialQuery) {
      setQuery(initialQuery);
      adjustHeight();
    }
  }, [initialQuery]);

  useEffect(() => {
    if (!disabled && textareaRef.current) {
      textareaRef.current.focus();
    }
  }, [disabled]);

  const adjustHeight = () => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = "auto";
      textarea.style.height = `${Math.min(textarea.scrollHeight, MAX_INPUT_HEIGHT_PX)}px`;
    }
  };

  const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setQuery(e.target.value);
    adjustHeight();
  };

  const activeTemplate = promptTemplates.find((tp) => tp.id === activeTemplateId);

  const handleSend = useCallback(() => {
    if (!query.trim() || disabled) return;

    let finalQuery = query;
    if (activeTemplate) {
      finalQuery = applyTemplate(activeTemplate.template, query);
    }

    onSend(finalQuery);
    setQuery("");

    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }
  }, [query, disabled, activeTemplate, onSend]);

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
      e.preventDefault();
      handleSend();
    }
  };

  const handleTemplateClick = (templateId: string) => {
    setActiveTemplateId((prev) => (prev === templateId ? null : templateId));
    textareaRef.current?.focus();
  };

  const isSendDisabled = disabled || !query.trim();

  return (
    <div className="max-w-4xl mx-auto w-full">
      {promptTemplates.length > 0 && (
        <div className="flex gap-1.5 overflow-x-auto pb-2 pt-1 scrollbar-hide">
          {promptTemplates.map((tp) => (
            <TemplateChip
              key={tp.id}
              name={tp.name}
              title={tp.template}
              isActive={activeTemplateId === tp.id}
              onClick={() => handleTemplateClick(tp.id)}
            />
          ))}
        </div>
      )}

      <div className="rounded-2xl border border-border bg-surface shadow-lg shadow-black/10 transition-colors focus-within:border-primary/60">
        <textarea
          ref={textareaRef}
          value={query}
          onChange={handleInput}
          onKeyDown={handleKeyDown}
          placeholder={
            activeTemplate
              ? t("batch.templateActivePlaceholder", { name: activeTemplate.name })
              : t("batch.inputPlaceholder")
          }
          aria-label={t("batch.inputPlaceholder")}
          disabled={disabled}
          rows={1}
          className="block w-full resize-none bg-transparent px-4 pt-3 pb-1 text-base text-text placeholder:text-text-secondary outline-none disabled:text-text-secondary"
        />

        <div className="flex items-center gap-2 px-2 pb-2">
          {attachment}
          <div className="flex-1" />
          <span className="text-xs text-text-secondary">
            {disabled ? t("batch.sending") : t("batch.sendHint", { key: MODIFIER_KEY })}
          </span>
          <button
            type="button"
            onClick={handleSend}
            disabled={isSendDisabled}
            className="p-2 rounded-lg bg-primary text-on-primary hover:bg-primary-hover cursor-pointer transition-colors disabled:bg-surface-secondary disabled:text-text-secondary disabled:cursor-not-allowed"
            title={t("batch.send")}
            aria-label={t("batch.send")}
          >
            <ArrowUpIcon className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};
