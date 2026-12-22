import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

import { siteUrl } from "./data/site";

const bodyFont = localFont({
  src: "../../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2",
  variable: "--font-body",
  weight: "200 800",
  display: "swap",
  adjustFontFallback: "Arial",
});

const monoFont = localFont({
  src: "../../node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2",
  variable: "--font-mono",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Febin Nelson P · Software Engineer", template: "%s · Febin Nelson P" },
  description: "Portfolio of Febin Nelson P, a software engineer in Kerala, India. Explore backend work, web apps, and browser experiments.",
  authors: [{ name: "Febin Nelson P", url: siteUrl }],
  icons: { icon: "/mark.svg", apple: "/apple-touch-icon.png" },
};

export const viewport: Viewport = { themeColor: "#10110e" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" id="top">
      <body className={`${bodyFont.variable} ${monoFont.variable}`}>
        <a className="skip-link" href="#main">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
