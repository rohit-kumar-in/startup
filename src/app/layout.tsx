import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Fluxory — Premium Web, App & AI Development Agency",
  description:
    "Fluxory is a modern development studio crafting high-performance websites, mobile apps, ecommerce stores, and AI-powered automation systems for startups and businesses.",
  keywords: [
    "web development agency",
    "Next.js development",
    "React development",
    "mobile app development",
    "AI automation",
    "ecommerce development",
    "UI/UX design",
    "SaaS development",
    "Fluxory",
  ],
  authors: [{ name: "Fluxory Studio" }],
  creator: "Fluxory",
  metadataBase: new URL("https://fluxory.dev"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://fluxory.dev",
    title: "Fluxory — Premium Web, App & AI Development Agency",
    description:
      "We build high-performance digital products that scale. Modern websites, apps, and AI systems for startups and businesses.",
    siteName: "Fluxory",
  },
  twitter: {
    card: "summary_large_image",
    title: "Fluxory — Premium Web, App & AI Development Agency",
    description: "We build high-performance digital products that scale.",
    creator: "@fluxory",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-black text-white overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
