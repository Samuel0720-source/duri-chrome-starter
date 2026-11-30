import type { MetadataRoute } from "next";

const site = "https://duri-chrome-starter.vercel.app";

// Public pages only; the room, invites and APIs need a signed-in member.
export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/signup", "/login", "/privacy", "/terms"].map((path) => ({
    url: site + path,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : 0.5,
  }));
}
