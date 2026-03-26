import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "EduPlatform - O'zbekistonning eng yaxshi ta'lim platformasi",
  description:
    "Professional mentorlar bilan online kurslar, video darslar, imtihonlar va sertifikatlar. Bilimingizni oshiring!",
  keywords: ["online kurslar", "ta'lim", "learning", "uzbekistan", "darslar"],
};

export const viewport: Viewport = {
  themeColor: "#3b82f6",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uz" className="dark">
      <body className={`${inter.variable} font-sans`}>{children}</body>
    </html>
  );
}
