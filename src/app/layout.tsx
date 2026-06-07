import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "R&P Agency | AI-Driven Websites That Grow Your Business",
  description: "We build high-performance, AI-powered websites and applications tailored to your business needs.",
  keywords: ["web development", "AI development", "UI/UX design", "mobile apps", "digital agency", "freelance developer"],
  authors: [{ name: "R&P Agency" }],
  openGraph: {
    title: "R&P Agency | AI-Driven Websites That Grow Your Business",
    description: "We build high-performance, AI-powered websites and applications tailored to your business needs.",
    url: "https://rp-agency.com",
    siteName: "R&P Agency",
    images: [
      {
        url: "https://rp-agency.com/og-image.png",
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "R&P Agency | AI-Driven Websites That Grow Your Business",
    description: "We build high-performance, AI-powered websites and applications tailored to your business needs.",
    images: ["https://rp-agency.com/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": "R&P Agency",
    "description": "AI-Driven Digital Agency specializing in modern web and mobile applications.",
    "url": "https://rp-agency.com",
    "logo": "https://rp-agency.com/logo.png",
    "sameAs": [
      "https://github.com/rp-agency",
      "https://linkedin.com/company/rp-agency"
    ],
    "serviceType": ["Web Development", "AI Solutions", "UI/UX Design"],
    "areaServed": "Worldwide"
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className} suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
