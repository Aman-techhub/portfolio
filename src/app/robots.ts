import type { MetadataRoute } from "next";

const siteUrl = "https://portfolio-ebon-eight-ud3l5cw2ql.vercel.app";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
