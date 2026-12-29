import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { navItems } from "@/config/nav";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return navItems.map(({ href }) => ({
    url: `${site.url}${href === "/" ? "" : href}/`,
    changeFrequency: "monthly",
    priority: href === "/" ? 1 : 0.7,
  }));
}
