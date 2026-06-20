import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { business, seoKeywords } from "@/lib/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
});

const title = "Fouad Barber Shop | Premium Barber Williamstown & Altona North";
const description =
  "Fouad Barber Shop is a premium barber shop near Williamstown in Altona North for men's haircuts, skin fades, beard trims and sharp grooming.";

export const metadata: Metadata = {
  metadataBase: new URL("https://fouadbarbershop.com.au"),
  title,
  description,
  keywords: seoKeywords,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title,
    description,
    url: "/",
    siteName: business.name,
    images: [
      {
        url: "/foaudcustomerandowner.png",
        width: 1200,
        height: 900,
        alt: "Customer and barber at Fouad Barber Shop",
      },
    ],
    locale: "en_AU",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/foaudcustomerandowner.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-AU" className={`${inter.variable} ${cormorant.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
