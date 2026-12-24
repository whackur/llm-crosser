/** Origins of every embedded LLM site. The manifest and both content scripts derive from this. */
export const SITE_ORIGINS = [
  "https://chatgpt.com",
  "https://gemini.google.com",
  "https://grok.com",
  "https://chat.qwen.ai",
  "https://chat.z.ai",
  "https://www.perplexity.ai",
  "https://perplexity.ai",
];

export const SITE_MATCH_PATTERNS = SITE_ORIGINS.map((origin) => `${origin}/*`);
