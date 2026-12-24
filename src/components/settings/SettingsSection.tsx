import type { ReactNode } from "react";
import { QUERY_PLACEHOLDER } from "@/src/lib/constants";

interface SettingsSectionProps {
  title: string;
  description: string;
  /** Rendered after the {query} placeholder token. */
  placeholderHint?: string;
  children: ReactNode;
}

export function SettingsSection({
  title,
  description,
  placeholderHint,
  children,
}: SettingsSectionProps) {
  return (
    <section className="py-6 border-t border-border first-of-type:border-t-0 first-of-type:pt-0">
      <h2 className="text-sm font-semibold mb-1 text-text">{title}</h2>
      <p className="text-xs leading-relaxed text-text-secondary mb-4 max-w-2xl">{description}</p>
      {placeholderHint && (
        <p className="mb-3 text-xs text-text-secondary leading-relaxed max-w-2xl">
          <code className="px-1.5 py-0.5 rounded bg-primary/10 font-semibold text-primary">
            {QUERY_PLACEHOLDER}
          </code>{" "}
          {placeholderHint}
        </p>
      )}
      {children}
    </section>
  );
}
