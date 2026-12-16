export const SOCIAL_CHANNELS = [
  {
    id: "instagram",
    name: "Instagram",
    handle: "@ishema_feminist",
    url: "https://www.instagram.com/ishema_feminist/",
    embedUrl: "https://www.instagram.com/ishema_feminist/embed/",
    description: "Community moments, feminist reflections, awareness campaigns and visual stories.",
    tone: "coral" as const,
  },
  {
    id: "facebook",
    name: "Facebook",
    handle: "@ishema_feminist",
    url: "https://www.facebook.com/ishema_feminist",
    embedUrl: null,
    description: "Community conversations, event announcements and public updates from the collective.",
    tone: "blue" as const,
  },
  {
    id: "tiktok",
    name: "TikTok",
    handle: "@ishema_feminist",
    url: "https://www.tiktok.com/@ishema_feminist",
    embedUrl: null,
    description: "Short videos, campaigns and everyday joy from across the community.",
    tone: "purple" as const,
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    handle: "Ishema Feminist Collective",
    url: "https://www.linkedin.com/company/141793966/",
    embedUrl: null,
    description: "Advocacy updates, partnerships, public health awareness and collective milestones.",
    tone: "gold" as const,
  },
] as const;

export const INSTAGRAM_URL = "https://www.instagram.com/ishema_feminist/";
export const INSTAGRAM_HANDLE = "@ishema_feminist";
export const INSTAGRAM_EMBED_URL = "https://www.instagram.com/ishema_feminist/embed/";

/** Returns an official Instagram post/reel embed URL if `rawUrl` points to a post or reel. */
export function getInstagramPostEmbedUrl(rawUrl: string): string | null {
  try {
    const parsed = new URL(rawUrl);
    if (!parsed.hostname.endsWith("instagram.com")) return null;
    const match = parsed.pathname.match(/^\/(p|reel|tv)\/([A-Za-z0-9_-]+)/);
    if (!match?.[1] || !match[2]) return null;
    return `https://www.instagram.com/${match[1]}/${match[2]}/embed/captioned/`;
  } catch {
    return null;
  }
}

export function isSafeHttpUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

/** Same validated uploaded-file URLs accepted by the local content store. */
export function isSafeContentUrl(rawUrl: string): boolean {
  return /^\/media\/[a-z0-9-]+\.(png|jpg|webp|gif|pdf)$/.test(rawUrl) || isSafeHttpUrl(rawUrl);
}

export function formatEventBadge(eventDate: string): { day: string; month: string } {
  const parts = eventDate.split("-");
  const year = Number(parts[0]);
  const monthIdx = Number(parts[1]) - 1;
  const dayNum = Number(parts[2]);
  if (!year || monthIdx < 0 || monthIdx > 11 || !dayNum) {
    return { day: "--", month: "TBA" };
  }
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return {
    day: String(dayNum).padStart(2, "0"),
    month: months[monthIdx] ?? "TBA",
  };
}
