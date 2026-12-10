import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";


const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Klesti Selimaj",
  description: "I'm a software engineer and founder of Velucid (Trading tooling) and Saturn Client (Minecraft Mod). Aged 17 years old, i was born and raised, and still live in Albania.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${jetBrainsMono.variable} h-full antialiased font-mono`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
