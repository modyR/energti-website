import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import JsonLd from "@/components/JsonLd";
import { SITE_URL } from "@/lib/seo";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});


export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  twitter: { card: "summary_large_image" },
  title: "Energetica | Renewable Energy Solutions Lebanon",
  description:
    "Electricity is not a luxury, it's a life necessity. Energetica provides solar energy solutions, maintenance contracts, technical consultancy, and renewable energy services across Lebanon.",
  keywords: [
    "solar energy Lebanon",
    "renewable energy Tripoli",
    "photovoltaic",
    "maintenance contracts",
    "Energetica",
  ],
  openGraph: {
    title: "Energetica | Renewable Energy Solutions Lebanon",
    description:
      "Electricity is not a luxury, it's a life necessity. Professional renewable energy solutions.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable}`}>
      <body className="min-h-full flex flex-col font-sans"><JsonLd />{children}</body>
    </html>
  );
}
