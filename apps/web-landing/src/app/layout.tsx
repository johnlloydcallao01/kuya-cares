import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Spa Central Massage | Home & Hotel Massage in Metro Manila",
    template: "%s | Spa Central Massage",
  },
  description:
    "Professional home, condo and hotel massage appointments across Metro Manila. Serving Taguig, Makati, Pasay, Pasig and nearby cities since 2011.",
  openGraph: {
    title: "Spa Central Massage | Home & Hotel Massage in Metro Manila",
    description:
      "Relax at home, in your condo or hotel with a professional outcall massage appointment across Metro Manila.",
    type: "website",
    locale: "en_PH",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-PH" data-scroll-behavior="smooth">
      <head>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-03XQ0YR85T"
          strategy="beforeInteractive"
        />
        <Script id="google-tag" strategy="beforeInteractive">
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
