import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Onest } from "next/font/google";
import { profile } from "@/lib/profile";
import "./globals.css";

const sans = Onest({ subsets: ["latin"], variable: "--font-onest" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains" });

export const metadata: Metadata = {
  title: profile.name,
  description: `${profile.name}. ${profile.bio}`,
};

export const viewport: Viewport = { themeColor: "#161616", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
