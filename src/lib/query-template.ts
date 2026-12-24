import { QUERY_PLACEHOLDER } from "./constants";

export function hasQueryPlaceholder(template: string): boolean {
  return template.includes(QUERY_PLACEHOLDER);
}

export function applyTemplate(template: string, query: string): string {
  // A replacer function keeps "$&"-style sequences in the query literal.
  return template.replace(QUERY_PLACEHOLDER, () => query);
}
