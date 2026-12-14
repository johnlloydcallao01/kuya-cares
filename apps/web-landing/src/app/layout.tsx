import type { Metadata } from "next";
import Script from "next/script";
import {
  ALTERNATE_NAME,
  PHONE_CONTACTS,
  SERVICE_AREAS,
  SITE_NAME,
} from "@/lib/site-data";
import { SITE_URL } from "@/lib/seo";
import "./globals.css";

const siteDescription =
  "Professional home, condo and hotel massage appointments across Metro Manila. Serving Taguig, Pasay, Makati, Pasig, Mandaluyong, Manila, San Juan and Parañaque since 2011.";

export const metadata: Metadata = {
  metadataBase: SITE_URL,
  title: {
    default: "Home Service Massage in Metro Manila | Spa Central Massage",
    template: "%s | Spa Central Massage",
  },
  description: siteDescription,
  applicationName: SITE_NAME,
  openGraph: {
    title: "Home Service Massage in Metro Manila | Spa Central Massage",
    description: siteDescription,
    siteName: SITE_NAME,
    type: "website",
    locale: "en_PH",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Spa Central Massage home and hotel massage appointments in Metro Manila",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Home Service Massage in Metro Manila | Spa Central Massage",
    description: siteDescription,
    images: ["/opengraph-image"],
  },
};

const organizationJsonLd = JSON.stringify({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}#organization`,
      name: SITE_NAME,
      alternateName: ALTERNATE_NAME,
      url: SITE_URL.toString(),
      logo: new URL("/logo.png", SITE_URL).toString(),
      areaServed: SERVICE_AREAS.map((area) => ({
        "@type": "City",
        name: area,
      })),
      contactPoint: PHONE_CONTACTS.map((phone) => ({
        "@type": "ContactPoint",
        telephone: phone.international,
        contactType: "customer service",
      })),
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}#website`,
      name: SITE_NAME,
      alternateName: ALTERNATE_NAME,
      url: SITE_URL.toString(),
      publisher: {
        "@id": `${SITE_URL}#organization`,
      },
      inLanguage: "en-PH",
    },
  ],
}).replace(/</g, "\\u003c");

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-PH" data-scroll-behavior="smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: organizationJsonLd }}
        />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-03XQ0YR85T"
          strategy="afterInteractive"
        />
        <Script id="google-tag" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){window.dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-03XQ0YR85T');
          `}
        </Script>
      </head>
      <body>{children}</body>
    </html>
  );
}
