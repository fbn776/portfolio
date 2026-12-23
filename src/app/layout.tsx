import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { siteUrl } from "./data/site";

const sans = localFont({
  src: "../../node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2",
  variable: "--font-body",
  weight: "100 900",
  display: "swap",
});

const mono = localFont({
  src: "../../node_modules/@fontsource-variable/geist-mono/files/geist-mono-latin-wght-normal.woff2",
  variable: "--font-mono",
  weight: "100 900",
  display: "swap",
});

const note = localFont({
  src: "../../node_modules/@fontsource/caveat/files/caveat-latin-600-normal.woff2",
  variable: "--font-note",
  weight: "600",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Febin Nelson P · Software Engineer", template: "%s · Febin Nelson P" },
  description: "Software engineer in Kerala, India. Explore Febin Nelson’s backend systems, developer tools, and experiments for the web.",
  authors: [{ name: "Febin Nelson P", url: siteUrl }],
  icons: { icon: "/mark.svg", apple: "/apple-touch-icon.png" },
};

export const viewport: Viewport = { themeColor: "#f9f9f6" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" id="top">
      <body className={`${sans.variable} ${mono.variable} ${note.variable}`}>
        <a className="skip-link" href="#main">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
