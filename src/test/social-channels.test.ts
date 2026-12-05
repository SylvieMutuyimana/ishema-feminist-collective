import { describe, expect, it } from "vitest";

import { SOCIAL_CHANNELS } from "@/lib/social";

// The four accounts Ishema publishes under, all @ishema_feminist.
describe("Social channels", () => {
  it("lists Instagram, Facebook, TikTok and LinkedIn", () => {
    expect(SOCIAL_CHANNELS.map((c) => c.id)).toEqual(["instagram", "facebook", "tiktok", "linkedin"]);
  });

  it("links each account to its official profile", () => {
    const urls: Record<string, string> = {};
    for (const channel of SOCIAL_CHANNELS) urls[channel.id] = channel.url;

    expect(urls["instagram"]).toBe("https://www.instagram.com/ishema_feminist/");
    expect(urls["facebook"]).toBe("https://www.facebook.com/ishema_feminist");
    expect(urls["tiktok"]).toBe("https://www.tiktok.com/@ishema_feminist");
    expect(urls["linkedin"]).toBe("https://www.linkedin.com/company/ishema-feminist-collective/");
  });

  it("keeps every account reachable over https", () => {
    for (const channel of SOCIAL_CHANNELS) {
      expect(channel.url.startsWith("https://")).toBe(true);
    }
  });
});
