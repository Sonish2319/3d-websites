import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "@/styles/globals.css";
import { SmoothScrollProvider } from "@/components/common/SmoothScrollProvider";
import { CustomCursor } from "@/components/common/CustomCursor";
import { WineGlassLoader } from "@/components/common/WineGlassLoader";
import { AgeGateModal } from "@/components/common/AgeGateModal";
import { ToastProvider } from "@/components/common/ToastProvider";
import { Header } from "@/components/common/Header";
import { Footer } from "@/components/common/Footer";
import { BRAND } from "@/lib/constants";

const serifFont = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-serif",
  display: "swap",
});

const sansFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mustangwine.np"),
  title: "MUSTANG | Nepal Himalaya Premium Wine · Taste the Himalayas",
  description:
    "Born at 2,800m in the trans-Himalayan rain shadow of Nepal. Crafted with high-altitude precision, glacial purity, and French oak barrel refinement.",
  keywords: [
    "Mustang Wine",
    "Nepal Himalaya Wine",
    "Himalayan Red Wine",
    "High Altitude Viticulture",
    "Taste the Himalayas",
    "Kagbeni",
    "Marpha Wine",
    "Premium Wine Nepal",
  ],
  authors: [{ name: "MUSTANG Estate Nepal" }],
  creator: "MUSTANG Nepal Himalaya",
  publisher: "MUSTANG Viticulture",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://mustangwine.np",
    siteName: "MUSTANG Nepal Himalaya Wine",
    title: "MUSTANG | Nepal Himalaya Premium Wine",
    description:
      "Crafted at 2,800m in the rain shadow of the Annapurnas. Explore the pinnacle of Himalayan viticulture.",
    images: [
      {
        url: "/images/hero/mustang-lifestyle.jpg",
        width: 1200,
        height: 630,
        alt: "MUSTANG Nepal Himalaya Premium Wine against Himalayan snow peaks",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MUSTANG | Nepal Himalaya Premium Wine",
    description: "Taste the Himalayas. Forged between eight-thousand-meter giants.",
    images: ["/images/hero/mustang-lifestyle.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Winery",
  name: "MUSTANG Nepal Himalaya Wine",
  alternateName: "Mustang Wine",
  url: "https://mustangwine.np",
  logo: "https://mustangwine.np/images/ui/mustang-crest.svg",
  image: "https://mustangwine.np/images/hero/mustang-lifestyle.jpg",
  description:
    "Premium high-altitude Himalayan wine forged at 2,800m in the rain shadow of the Annapurna and Dhaulagiri mountain ranges, Nepal.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Kagbeni, Mustang",
    addressRegion: "Gandaki Province",
    addressCountry: "NP",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 28.7833,
    longitude: 83.7333,
  },
  telephone: "+977-69-440000",
  priceRange: "$$$$",
  servesCuisine: "Himalayan Reserve Wine",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html suppressHydrationWarning lang="en" className={`${serifFont.variable} ${sansFont.variable} dark has-motion`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body suppressHydrationWarning className="bg-mustang-950 text-mustang-cream-100 antialiased selection:bg-mustang-700 selection:text-mustang-cream-50 min-h-screen flex flex-col justify-between">
        <SmoothScrollProvider>
          <CustomCursor />
          <WineGlassLoader />
          <AgeGateModal />
          <ToastProvider />
          <Header />
          <main className="flex-1 w-full relative">{children}</main>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
