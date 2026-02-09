import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import Header from "@/components/layout/Header";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Recipe Box",
  description: "나만의 레시피 보관함",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className={`${geistSans.variable} antialiased bg-gray-50`}>
        <Header />
        <main id="main-content" className="mx-auto max-w-5xl px-4 py-8" role="main">
          {children}
        </main>
      </body>
    </html>
  );
}
