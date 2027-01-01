import type { Metadata, Viewport } from "next";
import { Inter_Tight, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const sans = Inter_Tight({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://noorsultandev.vercel.app"),
  title: "Noor Sultan — Full-Stack Developer & Graphic / UI Designer",
  description:
    "Noor Sultan is a Lahore-based full-stack developer and designer building fast, secure, high-converting websites: WordPress, Shopify, GoHighLevel, HubSpot and custom React builds, plus hacked-site recovery and website security.",
  keywords: [
    "Noor Sultan",
    "Full-Stack Developer",
    "Web Designer",
    "Graphic Designer",
    "UI Designer",
    "WordPress Developer",
    "Shopify Developer",
    "GoHighLevel Developer",
    "Website Security",
    "Hacked Website Recovery",
    "Lahore",
  ],
  openGraph: {
    title: "Noor Sultan — Full-Stack Developer & Graphic / UI Designer",
    description:
      "Websites that are fast, secure and built to convert — designed, built and protected end to end.",
    type: "website",
    images: ["/portrait.png"],
  },
};

export const viewport: Viewport = { themeColor: "#020617" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable} ${mono.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
