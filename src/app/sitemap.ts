import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/utils/site-url";
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: absoluteUrl("/"), changeFrequency: "monthly", priority: 1 }];
}
