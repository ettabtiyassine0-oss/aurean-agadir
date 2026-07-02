import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";

const displayFont = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const bodyFont = Jost({
  subsets: ["latin"],
  weight: ["200", "300", "400"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Azurean Agadir — Where the Ocean Meets Serenity",
  description:
    "A luxury resort and spa sanctuary on the Atlantic coast of Agadir, Morocco. Suites, villas, hammam rituals, and ocean-facing wellness, crafted for absolute calm.",
  keywords: [
    "luxury resort Agadir",
    "Morocco beach resort",
    "Agadir hotel",
    "Moroccan spa hammam",
    "Atlantic coast villa",
  ],
  openGraph: {
    title: "Azurean Agadir — Where the Ocean Meets Serenity",
    description:
      "A sanctuary where the Atlantic coast of Agadir and the spirit of Morocco meet in perfect stillness.",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${displayFont.variable} ${bodyFont.variable}`}>
      <body className="font-body">{children}</body>
    </html>
  );
}
