import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import "./globals.css";
import { NuveraProvider } from "@/context/NuveraContext";

export const metadata: Metadata = {
  title: "Nuvera — Calm Workday Wellness & Screen Relief",
  description:
    "Small breaks for your body, eyes, and mind. No streaks, no guilt — gentle screen-relief pauses designed for desk workers.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#F7F5F0",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Inter:wght@400;500;600;700&family=Manrope:wght@500;600;700&family=Source+Sans+3:wght@400;600&display=swap"
        />
      </head>
      <body className="min-h-full bg-[#E6E3DC] text-[#242824] font-sans selection:bg-[#365C4C]/20">
        <Suspense fallback={<div className="min-h-dvh bg-[#F7F5F0]" />}>
          <NuveraProvider>{children}</NuveraProvider>
        </Suspense>
      </body>
    </html>
  );
}
