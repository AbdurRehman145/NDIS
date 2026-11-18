import type { MetadataRoute } from "next";
import { site } from "@/config";
import { providers } from "@/content/providers";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/services/",
    ...providers.map((p) => `/services/${p.slug}/`),
    "/pricing/",
    "/security/",
    "/about/",
    "/faq/",
    "/contact/",
    "/privacy/",
    "/terms/",
    "/accessibility/",
  ];
  return paths.map((path) => ({ url: new URL(path, site.url).toString() }));
}
