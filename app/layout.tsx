import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});


export const metadata: Metadata = {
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
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
