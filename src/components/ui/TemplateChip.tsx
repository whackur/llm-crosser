interface TemplateChipProps {
  name: string;
  isActive: boolean;
  onClick: () => void;
  title?: string;
}

export function TemplateChip({ name, isActive, onClick, title }: TemplateChipProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={title}
      aria-pressed={isActive}
      className={`whitespace-nowrap px-3 py-1 rounded-full text-xs font-medium border cursor-pointer transition-colors ${
        isActive
          ? "bg-primary text-on-primary border-primary"
          : "bg-surface-secondary border-border text-text-secondary hover:text-primary hover:border-primary/40"
      }`}
    >
      {name}
    </button>
  );
}
