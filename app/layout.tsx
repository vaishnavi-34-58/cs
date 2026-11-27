import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const bodoniModa = localFont({
  src: [
    {
      path: "./fonts/bodoni-moda-latin-wght-normal.woff2",
      style: "normal",
      weight: "300 900",
    },
    {
      path: "./fonts/bodoni-moda-latin-ext-wght-normal.woff2",
      style: "normal",
      weight: "300 900",
    },
    {
      path: "./fonts/bodoni-moda-latin-wght-italic.woff2",
      style: "italic",
      weight: "300 900",
    },
    {
      path: "./fonts/bodoni-moda-latin-ext-wght-italic.woff2",
      style: "italic",
      weight: "300 900",
    },
  ],
  variable: "--font-bodoni-moda",
  display: "swap",
  fallback: ["Bodoni Moda Variable", "Bodoni Moda", "Bodoni MT", "Didot", "serif"],
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#080B2E",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Coral Swift | Connecting Global Opportunities with Delivery Excellence",
    template: "%s | Coral Swift",
  },
  description:
    "International IT and Non-IT project solutions and a structured delivery partnership platform connecting enterprise requirements with qualified delivery organizations.",
  icons: {
    icon: [{ url: "/logo.png", type: "image/png" }],
    apple: [{ url: "/logo.png", type: "image/png" }],
  },
  openGraph: {
    title: "Coral Swift | Connecting Global Opportunities with Delivery Excellence",
    description:
      "International IT and Non-IT project solutions and a structured delivery partnership platform connecting enterprise requirements with qualified delivery organizations.",
    type: "website",
    siteName: "Coral Swift",
    locale: "en_US",
    images: [
      {
        url: "/logo.png",
        width: 749,
        height: 556,
        alt: "Coral Swift Technologies",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Coral Swift | Connecting Global Opportunities with Delivery Excellence",
    description:
      "International IT and Non-IT project solutions and a structured delivery partnership platform.",
    images: ["/logo.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={bodoniModa.variable}>
      <body className="flex min-h-screen flex-col font-bodoni">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-sm focus:bg-navy focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-elevated"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
