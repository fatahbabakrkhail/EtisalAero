import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/utils/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = {
    en: absoluteUrl("/"),
    "fa-AF": absoluteUrl("/fa"),
    "x-default": absoluteUrl("/"),
  };

  return [
    {
      url: absoluteUrl("/"),
      changeFrequency: "monthly",
      priority: 1,
      alternates: { languages },
    },
    {
      url: absoluteUrl("/fa"),
      changeFrequency: "monthly",
      priority: 1,
      alternates: { languages },
    },
  ];
}
