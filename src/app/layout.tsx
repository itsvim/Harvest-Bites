import type { Metadata } from "next";
import { Cormorant_Garamond, Public_Sans } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const publicSans = Public_Sans({
  variable: "--font-public",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Harvest Bites — Functional Food Platform",
  description: "Premium direct-to-consumer functional food platform grounded in modern heritage, quiet luxury, and scientific authority.",
  keywords: ["Harvest Bites", "functional food", "biscuits", "health", "wellness", "natural ingredients"],
  authors: [{ name: "Harvest Bites" }],
  openGraph: {
    title: "Harvest Bites — Functional Food Platform",
    description: "Premium direct-to-consumer functional food platform grounded in modern heritage, quiet luxury, and scientific authority.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Harvest Bites — Functional Food Platform",
    description: "Premium direct-to-consumer functional food platform grounded in modern heritage, quiet luxury, and scientific authority.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${cormorantGaramond.variable} ${publicSans.variable} antialiased`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
