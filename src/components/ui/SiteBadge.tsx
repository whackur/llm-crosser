const SITE_LOGOS: Record<string, string> = {
  ChatGPT: "/icons/sites/chatgpt.png",
  Gemini: "/icons/sites/gemini.png",
  Grok: "/icons/sites/grok.png",
  Perplexity: "/icons/sites/perplexity.png",
  Qwen: "/icons/sites/qwen.png",
  "z.ai": "/icons/sites/zai.png",
};

/** Logos are bundled so that showing a site never requests a third-party favicon. */
export function SiteBadge({
  siteName,
  className = "w-5 h-5",
}: {
  siteName: string;
  className?: string;
}) {
  const logo = SITE_LOGOS[siteName];

  return (
    <span
      aria-hidden="true"
      className={`${className} inline-flex items-center justify-center rounded-md overflow-hidden bg-white text-xs font-bold text-neutral-800 uppercase ring-1 ring-border shrink-0 select-none`}
    >
      {logo ? <img src={logo} alt="" className="w-full h-full object-contain" /> : siteName[0]}
    </span>
  );
}
