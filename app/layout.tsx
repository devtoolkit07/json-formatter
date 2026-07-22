import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/ui/Header";
import Footer from "@/components/ui/Footer";
import Analytics from "@/components/Analytics";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://json-formatter.example.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "JSON Formatter & Validator — Free Online Tool",
    template: "%s | JSON Formatter",
  },
  description:
    "Format, validate, and beautify JSON online for free. Instant syntax error detection, collapsible tree view, and one-click copy/download. Nothing is uploaded — all processing happens in your browser.",
  keywords: [
    "json formatter",
    "json validator",
    "json beautifier",
    "json pretty print",
    "online json formatter",
    "json minifier",
  ],
  openGraph: {
    title: "JSON Formatter & Validator — Free Online Tool",
    description:
      "Format, validate, and beautify JSON online for free. Instant error detection and a collapsible tree view, 100% client-side.",
    url: SITE_URL,
    siteName: "JSON Formatter",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "JSON Formatter & Validator — Free Online Tool",
    description: "Format, validate, and beautify JSON online for free. 100% client-side, nothing is uploaded.",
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
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <Header />
        <main className="flex flex-1 flex-col">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
