import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";

export const metadata: Metadata = {
  title: {
    absolute: "Page Not Found | Spa Central Massage",
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="not-found-page">
        <div className="container not-found-content">
          <p className="eyebrow">404 · PAGE NOT FOUND</p>
          <h1>This page took a wrong turn.</h1>
          <p>
            The page may have moved, but we can still help you find your way to
            a more relaxing moment.
          </p>
          <div className="not-found-actions">
            <Link className="button button-dark" href="/">
              Back to home <span aria-hidden="true">↗</span>
            </Link>
            <Link className="text-link" href="/contact">
              Contact Spa Central <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
