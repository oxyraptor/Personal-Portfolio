import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono } from "next/font/google";
import type { ReactNode } from "react";
import { InteractiveShell } from "@/components/terminal/InteractiveShell";
import { AudioProvider } from "@/lib/audio/AudioContext";
import { NowPlayingCard } from "@/components/music/NowPlayingCard";
import "./globals.css";

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0b0f12",
};

export const metadata: Metadata = {
  title: "Mandar Jadhav | Linux terminal portfolio",
  description:
    "An interactive developer portfolio featuring Rust, Python, backend, and AI/ML projects.",
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  openGraph: {
    title: "Mandar Jadhav | Linux terminal portfolio",
    description:
      "An interactive developer portfolio featuring Rust, Python, backend, and AI/ML projects.",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className="bg-bg text-text h-full">
      <body
        className={`${mono.variable} min-h-screen min-h-[100dvh] bg-bg font-mono text-text antialiased overflow-x-hidden`}
      >
        <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(127,191,208,0.08),_transparent_36%),linear-gradient(180deg,_rgba(255,255,255,0.03),_transparent_25%)]" />
        <AudioProvider>
          <NowPlayingCard />
          <InteractiveShell>{children}</InteractiveShell>
        </AudioProvider>
      </body>
    </html>
  );
}
