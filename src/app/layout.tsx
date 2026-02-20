import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://luxuryestates.com"),
  title: {
    default: "Luxury Estates | Premium Real Estate Platform",
    template: "%s | Luxury Estates",
  },
  description:
    "Discover luxury properties, premium homes, and exclusive real estate listings. Find your dream home with Luxury Estates - your trusted partner in premium real estate.",
  keywords: [
    "luxury real estate",
    "premium homes",
    "property listings",
    "exclusive properties",
    "buy home",
    "sell property",
    "real estate agent",
    "luxury apartments",
    "villas for sale",
    "modern homes",
  ],
  authors: [{ name: "Luxury Estates" }],
  creator: "Luxury Estates",
  publisher: "Luxury Estates",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://luxuryestates.com",
    siteName: "Luxury Estates",
    title: "Luxury Estates | Premium Real Estate Platform",
    description:
      "Discover luxury properties, premium homes, and exclusive real estate listings. Find your dream home with Luxury Estates.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Luxury Estates - Premium Real Estate",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Luxury Estates | Premium Real Estate Platform",
    description:
      "Discover luxury properties, premium homes, and exclusive real estate listings.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
