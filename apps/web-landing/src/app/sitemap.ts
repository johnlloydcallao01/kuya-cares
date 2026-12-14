import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
import { LOCAL_SERVICE_PAGES } from "@/lib/site-data";

const publicRoutes = [
  "/",
  "/services",
  "/pricing",
  "/service-areas",
  "/contact",
  "/faq",
  "/about",
  "/privacy-policy",
  "/terms",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...publicRoutes.map((path) => ({
      url: path === "/" ? SITE_URL.origin : new URL(path, SITE_URL).toString(),
    })),
    ...LOCAL_SERVICE_PAGES.map((page) => ({
      url: new URL(`/service-areas/${page.slug}`, SITE_URL).toString(),
    })),
  ];
}
