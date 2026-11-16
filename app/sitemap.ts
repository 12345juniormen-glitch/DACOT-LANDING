import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const siteUrl = "https://dacot.com.br";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${siteUrl}/pt/`,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${siteUrl}/en/`,
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
