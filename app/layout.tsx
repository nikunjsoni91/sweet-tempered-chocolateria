import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { business } from "@/data/business";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(business.seo.siteUrl),
  title: {
    default: business.seo.titleDefault,
    template: business.seo.titleTemplate,
  },
  description: business.seo.description,
  keywords: [...business.seo.keywords],
  openGraph: {
    title: business.seo.titleDefault,
    description: business.seo.description,
    url: business.seo.siteUrl,
    siteName: business.name,
    locale: "en_AU",
    type: "website",
    images: ["/images/chocolates-shelf-1.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: business.seo.titleDefault,
    description: business.seo.description,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BakeryOrCafeOrCoffeeShop",
  name: business.name,
  description: business.seo.description,
  image: `${business.seo.siteUrl}/images/chocolates-shelf-1.jpg`,
  url: business.seo.siteUrl,
  telephone: business.contact.phone,
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: `${business.contact.addressLine1}, ${business.contact.addressLine2}`,
    addressLocality: business.location.suburb,
    addressRegion: business.location.state,
    addressCountry: "AU",
  },
  sameAs: [business.social.instagram, business.social.facebook],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-AU" className={`${fraunces.variable} ${inter.variable}`}>
      <body className="bg-noise">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
