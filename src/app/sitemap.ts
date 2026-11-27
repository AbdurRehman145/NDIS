import type { MetadataRoute } from "next";
import { site } from "@/config";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/privacy/", "/terms/", "/accessibility/"];
  return paths.map((path) => ({ url: new URL(path, site.url).toString() }));
}
