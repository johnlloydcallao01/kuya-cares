import type { Metadata } from "next";
import { SITE_NAME } from "@/lib/site-data";

export const SITE_URL = new URL("https://www.spacentralspa.com");
const SOCIAL_IMAGE = "/opengraph-image";
const SOCIAL_IMAGE_ALT =
  "Spa Central Massage offering home and hotel massage across Metro Manila";

export function createPageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE_NAME,
      locale: "en_PH",
      type: "website",
      images: [{ url: SOCIAL_IMAGE, alt: SOCIAL_IMAGE_ALT }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [SOCIAL_IMAGE],
    },
  };
}
