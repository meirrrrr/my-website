import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Onest } from "next/font/google";
import { Stage } from "@/components/stage";
import { profile } from "@/lib/profile";
import "./globals.css";

const sans = Onest({ subsets: ["latin"], variable: "--font-onest" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains" });

export const metadata: Metadata = {
  // Link previews need full addresses. Change this when the site gets its own domain.
  metadataBase: new URL("https://meirrrrr.github.io"),
  title: profile.name,
  description: profile.summary,
  openGraph: { type: "website", siteName: profile.name, title: profile.name, description: profile.summary },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#161616", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body><Stage>{children}</Stage></body>
    </html>
  );
}
