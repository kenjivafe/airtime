import "./globals.css";

import type { Metadata } from "next";
import { Fraunces, IBM_Plex_Sans } from "next/font/google";

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["600", "700"]
});

const body = IBM_Plex_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600"]
});

export const metadata: Metadata = {
  title: "Airtime",
  description: "iOS-minimal countdowns for movies and episodes"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <body className="min-h-screen antialiased [font-variant-numeric:tabular-nums]" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
