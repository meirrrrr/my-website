import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Onest, Shantell_Sans } from "next/font/google";
import { profile } from "@/lib/profile";
import "./globals.css";

const sans = Onest({ subsets: ["latin"], variable: "--font-onest" });
const hand = Shantell_Sans({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-shantell" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains" });

export const metadata: Metadata = {
  title: profile.name,
  description: `Hi, I’m ${profile.name}. ${profile.intro}`,
};

export const viewport: Viewport = { themeColor: "#141311", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${hand.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
