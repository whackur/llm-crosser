import React, { useState, useMemo } from "react";
import { useTranslation } from "react-i18next";
import { PlusIcon } from "../ui/Icons";
import type { PromptTemplate } from "@/src/types/settings";
import { TemplateForm, isTemplateFormValid, type TemplateFormState } from "./TemplateForm";
import { TemplateListItem } from "./TemplateListItem";

interface PromptTemplateEditorProps {
  templates: PromptTemplate[];
  onSave: (templates: PromptTemplate[]) => void;
}

const EMPTY_FORM: TemplateFormState = { name: "", template: "" };

function reorder(list: PromptTemplate[]): PromptTemplate[] {
  return list.map((item, i) => ({ ...item, order: i }));
}

export const PromptTemplateEditor: React.FC<PromptTemplateEditorProps> = ({
  templates,
  onSave,
}) => {
  const { t } = useTranslation();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [form, setForm] = useState<TemplateFormState>(EMPTY_FORM);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const sorted = useMemo(() => [...templates].sort((a, b) => a.order - b.order), [templates]);

  const handleAdd = () => {
    setEditingId(null);
    setIsAdding(true);
    setForm(EMPTY_FORM);
  };

  const handleEdit = (item: PromptTemplate) => {
    setIsAdding(false);
    setDeletingId(null);
    setEditingId(item.id);
    setForm({ name: item.name, template: item.template });
  };

  const handleCancel = () => {
    setEditingId(null);
    setIsAdding(false);
    setForm(EMPTY_FORM);
  };

  const handleSaveNew = () => {
    if (!isTemplateFormValid(form)) return;

    const newTemplate: PromptTemplate = {
      id: crypto.randomUUID(),
      name: form.name.trim(),
      template: form.template.trim(),
      order: templates.length,
    };

    onSave(reorder([...templates, newTemplate]));
    setIsAdding(false);
    setForm(EMPTY_FORM);
  };

  const handleSaveEdit = () => {
    if (!editingId || !isTemplateFormValid(form)) return;

    const updated = templates.map((t) =>
      t.id === editingId ? { ...t, name: form.name.trim(), template: form.template.trim() } : t,
    );

    onSave(updated);
    setEditingId(null);
    setForm(EMPTY_FORM);
  };

  const handleDelete = (id: string) => {
    const filtered = templates.filter((t) => t.id !== id);
    onSave(reorder(filtered));
    setDeletingId(null);
    if (editingId === id) {
      setEditingId(null);
      setForm(EMPTY_FORM);
    }
  };

  const handleMove = (index: number, offset: -1 | 1) => {
    const list = [...sorted];
    const [moved] = list.splice(index, 1);
    if (!moved) return;
    list.splice(index + offset, 0, moved);
    onSave(reorder(list));
  };

  const renderForm = (onSubmit: () => void) => (
    <TemplateForm form={form} onChange={setForm} onSubmit={onSubmit} onCancel={handleCancel} />
  );

  return (
    <div className="space-y-2">
      {sorted.map((item, index) =>
        editingId === item.id ? (
          <React.Fragment key={item.id}>{renderForm(handleSaveEdit)}</React.Fragment>
        ) : (
          <TemplateListItem
            key={item.id}
            item={item}
            index={index}
            isLast={index === sorted.length - 1}
            isDeleting={deletingId === item.id}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onRequestDelete={setDeletingId}
            onCancelDelete={() => setDeletingId(null)}
            onMoveUp={(i) => handleMove(i, -1)}
            onMoveDown={(i) => handleMove(i, 1)}
          />
        ),
      )}

      {isAdding ? (
        renderForm(handleSaveNew)
      ) : (
        <button
          type="button"
          onClick={handleAdd}
          className="flex items-center justify-center gap-2 w-full px-4 py-2.5 text-sm font-medium text-text-secondary hover:text-primary rounded-xl border border-dashed border-border hover:border-primary/50 cursor-pointer transition-colors"
        >
          <PlusIcon className="w-4 h-4" />
          {t("settings.addTemplate")}
        </button>
      )}
    </div>
  );
};
