import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { StickyWhatsApp } from "@/components/StickyWhatsApp";
import { BUSINESS } from "@/lib/business";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#075A9C",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(BUSINESS.siteUrl),
  title: {
    default: "N E Wonder Wheels | Self-Drive Car & Bike Rentals in Guwahati",
    template: "%s | N E Wonder Wheels",
  },
  description:
    "Explore Northeast India on your own terms with N E Wonder Wheels, Guwahati. Self-drive cars (Tata Curvv, Hyundai Creta, Maruti Swift Dzire) and Royal Enfield bikes (450, 440, 411) available from Silpukhuri, Guwahati.",
  keywords: [
    "N E Wonder Wheels",
    "self drive car rental Guwahati",
    "self drive bike rental Guwahati",
    "Royal Enfield rental Guwahati",
    "car rental Silpukhuri Guwahati",
    "bike rental Assam",
    "Northeast India road trip rental",
    "Tata Curvv self drive Guwahati",
    "Hyundai Creta rental Guwahati",
    "Maruti Swift Dzire self drive Guwahati",
  ],
  authors: [{ name: BUSINESS.name }],
  creator: BUSINESS.name,
  publisher: BUSINESS.name,
  icons: {
    icon: [
      { url: "/favicon.png", type: "image/png", sizes: "64x64" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "512x512", type: "image/png" },
    ],
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: BUSINESS.siteUrl,
    siteName: BUSINESS.name,
    title: "N E Wonder Wheels | Self-Drive Car & Bike Rentals in Guwahati",
    description:
      "Explore Northeast. Drive Your Own Adventure. Self-drive car and bike rentals in Guwahati, Assam. Book directly on WhatsApp.",
    images: [
      {
        url: "/images/og-share.jpg",
        width: 1200,
        height: 630,
        alt: "N E Wonder Wheels — Self-Drive Car and Bike Rentals in Northeast India",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "N E Wonder Wheels | Self-Drive Car & Bike Rentals in Guwahati",
    description:
      "Explore Northeast. Drive Your Own Adventure. Self-drive cars and Royal Enfield bikes in Guwahati, Assam.",
    images: ["/images/og-share.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AutoRental",
  name: BUSINESS.name,
  description:
    "Self-drive bike and car rental service in Guwahati, Assam for tourists, travellers, and local customers exploring Northeast India.",
  url: BUSINESS.siteUrl,
  telephone: `+91${BUSINESS.phone}`,
  email: BUSINESS.email,
  image: `${BUSINESS.siteUrl}/images/og-share.jpg`,
  logo: `${BUSINESS.siteUrl}/images/logo.png`,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${BUSINESS.address.line1}, ${BUSINESS.address.line2}`,
    addressLocality: BUSINESS.address.city,
    addressRegion: BUSINESS.address.state,
    postalCode: BUSINESS.address.postalCode,
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: BUSINESS.geo.latitude,
    longitude: BUSINESS.geo.longitude,
  },
  hasMap: BUSINESS.googleMapsSearchUrl,
  areaServed: [
    { "@type": "City", name: "Guwahati" },
    { "@type": "State", name: "Assam" },
    { "@type": "Place", name: "Northeast India" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${plusJakarta.variable}`}>
      <body className="min-h-screen flex flex-col bg-white text-[#102B45] antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Navbar />
        <main id="main-content" className="flex-1 pb-20 md:pb-0">
          {children}
        </main>
        <Footer />
        <StickyWhatsApp />
      </body>
    </html>
  );
}
