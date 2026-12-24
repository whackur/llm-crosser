import { useTranslation } from "react-i18next";
import { hasQueryPlaceholder } from "@/src/lib/query-template";

export interface TemplateFormState {
  name: string;
  template: string;
}

export function isTemplateFormValid({ name, template }: TemplateFormState): boolean {
  return name.trim().length > 0 && hasQueryPlaceholder(template);
}

interface TemplateFormProps {
  form: TemplateFormState;
  onChange: (form: TemplateFormState) => void;
  onSubmit: () => void;
  onCancel: () => void;
}

export function TemplateForm({ form, onChange, onSubmit, onCancel }: TemplateFormProps) {
  const { t } = useTranslation();
  const isMissingQuery = form.template.trim().length > 0 && !hasQueryPlaceholder(form.template);

  return (
    <div className="p-3.5 bg-surface rounded-xl border border-border space-y-3 animate-in fade-in slide-in-from-top-2">
      <input
        type="text"
        value={form.name}
        onChange={(e) => onChange({ ...form, name: e.target.value })}
        placeholder={t("settings.templateName")}
        aria-label={t("settings.templateName")}
        className="w-full px-3 py-2.5 rounded-lg border border-border bg-surface-secondary text-sm text-text placeholder:text-text-secondary"
      />
      <div>
        <textarea
          value={form.template}
          onChange={(e) => onChange({ ...form, template: e.target.value })}
          placeholder={t("settings.templatePlaceholder")}
          aria-label={t("settings.templateText")}
          aria-invalid={isMissingQuery}
          rows={3}
          className={`w-full px-3 py-2.5 rounded-lg border bg-surface-secondary text-sm text-text placeholder:text-text-secondary resize-none ${
            isMissingQuery ? "border-error" : "border-border"
          }`}
        />
        {isMissingQuery && (
          <p className="mt-1 text-xs text-error font-medium">
            {t("settings.templateQueryRequired")}
          </p>
        )}
      </div>
      <div className="flex gap-2 justify-end">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 text-sm text-text-secondary hover:text-text rounded-lg hover:bg-surface-secondary cursor-pointer transition-colors"
        >
          {t("common.cancel")}
        </button>
        <button
          type="button"
          onClick={onSubmit}
          disabled={!isTemplateFormValid(form)}
          className="px-4 py-2 text-sm font-semibold bg-primary text-on-primary rounded-lg hover:bg-primary-hover disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer transition-colors"
        >
          {t("settings.save")}
        </button>
      </div>
    </div>
  );
}
