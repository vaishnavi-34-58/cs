import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CookieConsentBanner from "@/components/CookieConsentBanner";
import { getSiteContact } from "@/lib/api";
import { getPublishedCmsList } from "@/lib/cms";

const plusJakartaSans = localFont({
  src: [
    {
      path: "./fonts/plus-jakarta-sans-latin-wght-normal.woff2",
      style: "normal",
      weight: "200 800",
    },
    {
      path: "./fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2",
      style: "normal",
      weight: "200 800",
    },
    {
      path: "./fonts/plus-jakarta-sans-latin-wght-italic.woff2",
      style: "italic",
      weight: "200 800",
    },
    {
      path: "./fonts/plus-jakarta-sans-latin-ext-wght-italic.woff2",
      style: "italic",
      weight: "200 800",
    },
  ],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
  fallback: [
    "Plus Jakarta Sans Variable",
    "Plus Jakarta Sans",
    "-apple-system",
    "BlinkMacSystemFont",
    "Segoe UI",
    "Roboto",
    "Helvetica Neue",
    "Arial",
    "sans-serif",
  ],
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
    "International IT and Non-IT project solutions and a structured delivery collaboration platform connecting enterprise requirements with qualified delivery organizations.",
  icons: {
    icon: [{ url: "/logo.png", type: "image/png" }],
    apple: [{ url: "/logo.png", type: "image/png" }],
  },
  openGraph: {
    title: "Coral Swift | Connecting Global Opportunities with Delivery Excellence",
    description:
      "International IT and Non-IT project solutions and a structured delivery collaboration platform connecting enterprise requirements with qualified delivery organizations.",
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
      "International IT and Non-IT project solutions and a structured delivery collaboration platform.",
    images: ["/logo.png"],
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [siteContactRes, cmsNav, cmsServices] = await Promise.all([
    getSiteContact(),
    getPublishedCmsList("navigation"),
    getPublishedCmsList("service"),
  ]);

  return (
    <html lang="en" className={plusJakartaSans.variable}>
      <body className="flex min-h-screen flex-col font-sans">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-sm focus:bg-navy focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-elevated"
        >
          Skip to main content
        </a>
        <Header cmsNav={cmsNav} cmsServices={cmsServices} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer siteContact={siteContactRes} />
        <CookieConsentBanner />
      </body>
    </html>
  );
}
