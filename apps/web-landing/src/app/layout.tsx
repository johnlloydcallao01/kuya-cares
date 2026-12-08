import type { Metadata } from "next";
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
      <body>{children}</body>
    </html>
  );
}
