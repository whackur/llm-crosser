import type { ContentExtractor } from "../types/site";
import type { ConversationData } from "./content-extractor";
import { postToSiteFrame } from "./site-frame-finder";

const EXTRACT_TIMEOUT_MS = 5000;

/** Asks a site's frame for its conversation; resolves null on timeout or when no frame is mounted. */
export function requestConversation(
  site: { name: string; url: string },
  contentExtractor: ContentExtractor,
): Promise<ConversationData | null> {
  return new Promise((resolve) => {
    const finish = (data: ConversationData | null) => {
      clearTimeout(timeoutId);
      window.removeEventListener("message", handleMessage);
      resolve(data);
    };

    const handleMessage = (event: MessageEvent) => {
      if (event.data?.type !== "EXTRACTED_CONTENT" || event.data.siteName !== site.name) return;
      finish(event.data.success ? (event.data.data as ConversationData) : null);
    };

    const timeoutId = setTimeout(() => finish(null), EXTRACT_TIMEOUT_MS);
    window.addEventListener("message", handleMessage);

    const sent = postToSiteFrame(site.url, {
      type: "EXTRACT_CONTENT_VIA_POST",
      siteName: site.name,
      contentExtractor,
    });
    if (!sent) finish(null);
  });
}
