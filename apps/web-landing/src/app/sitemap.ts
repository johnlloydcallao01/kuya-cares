import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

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
  return publicRoutes.map((path) => ({
    url: path === "/" ? SITE_URL.origin : new URL(path, SITE_URL).toString(),
  }));
}
