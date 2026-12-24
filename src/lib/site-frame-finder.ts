import { matchesHost } from "./url-utils";

function hostnameOf(url: string): string {
  try {
    return new URL(url).hostname;
  } catch {
    return "";
  }
}

export function findSiteFrame(siteUrl: string): HTMLIFrameElement | null {
  const siteHost = hostnameOf(siteUrl);
  if (!siteHost) return null;

  for (const iframe of document.querySelectorAll<HTMLIFrameElement>("iframe")) {
    const frameHost = hostnameOf(iframe.src);
    if (frameHost && matchesHost(frameHost, siteHost)) return iframe;
  }
  return null;
}

/** Returns false when no frame for the site is mounted. */
export function postToSiteFrame(siteUrl: string, message: Record<string, unknown>): boolean {
  const frame = findSiteFrame(siteUrl);
  if (!frame) return false;
  frame.contentWindow?.postMessage(message, "*");
  return true;
}
