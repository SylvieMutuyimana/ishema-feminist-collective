import { afterEach, describe, expect, it, vi } from "vitest";

import { bundledContent, readContent, type SiteContent } from "@/lib/local-api";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("public content loading", () => {
  it("uses bundled content when the local service returns the hosted app's HTML 404", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response("<!doctype html><title>Not found</title>", {
          status: 404,
          headers: { "Content-Type": "text/html" },
        }),
      ),
    );

    await expect(readContent()).resolves.toBe(bundledContent);
  });

  it("uses local file content when the service is available", async () => {
    const localContent: SiteContent = { ...bundledContent, stories: [] };
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response(JSON.stringify(localContent), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        }),
      ),
    );

    await expect(readContent()).resolves.toEqual(localContent);
  });
});
