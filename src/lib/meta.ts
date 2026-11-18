import type { Metadata } from "next";
import { site } from "@/config";

/** Per-page metadata with a canonical URL and social preview. */
export function pageMeta({
  path,
  title,
  description,
  noindex = false,
}: {
  path: string;
  title?: string;
  description: string;
  noindex?: boolean;
}): Metadata {
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      siteName: site.name,
      locale: "en_AU",
      title: title ? `${title} · ${site.name}` : `${site.name} · NDIS admin assistants`,
      description,
      images: [{ url: "/og.png", width: 1200, height: 630 }],
    },
    ...(noindex ? { robots: { index: false, follow: false } } : {}),
  };
}
