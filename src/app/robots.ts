import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/room", "/invite", "/compact", "/api", "/auth"] },
    sitemap: "https://duri-chrome-starter.vercel.app/sitemap.xml",
  };
}
