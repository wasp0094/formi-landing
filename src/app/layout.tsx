import type { Metadata } from "next";
import localFont from "next/font/local";
import { MotionProvider } from "@/components/MotionProvider";
import "./globals.css";

const satoshi = localFont({
  src: [
    { path: "./fonts/satoshi-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/satoshi-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/satoshi-700.woff2", weight: "700", style: "normal" },
    { path: "./fonts/satoshi-900.woff2", weight: "900", style: "normal" },
  ],
  variable: "--font-satoshi",
  display: "swap",
  preload: true,
});

const generalSans = localFont({
  src: [
    { path: "./fonts/general-sans-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/general-sans-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/general-sans-600.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-general-sans",
  display: "swap",
  preload: true,
});

const siteUrl = "https://formi.co";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Formi | Your practice. Under control.",
  description:
    "Formi turns the follow-up physiotherapists already do for free into a paid, tracked recovery programme. Now onboarding a first cohort of independent physios in India.",
  keywords: [
    "physiotherapy software",
    "practice management",
    "home exercise programme",
    "physiotherapy India",
    "rehabilitation platform",
  ],
  openGraph: {
    title: "Formi | Your practice. Under control.",
    description:
      "Practice management for physiotherapists, and a guided recovery app for their patients. Onboarding a first cohort in India.",
    url: siteUrl,
    siteName: "Formi",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Formi | Your practice. Under control.",
    description:
      "Practice management for physiotherapists, and a guided recovery app for their patients.",
  },
  // Pre-launch. The page still carries stock photography and a mailto CTA in
  // place of a real booking flow, so it should not be indexed yet. Flip both
  // to true when Formi actually launches.
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-IN"
      className={`${satoshi.variable} ${generalSans.variable} antialiased`}
    >
      <body>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
