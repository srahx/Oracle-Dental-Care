import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

const outfit = Outfit({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://oracledentalcare.in"),
  title: "Oracle Dental Care Birbhum, West Bengal | Best Dentist in Dubrajpur",
  description: "Professional dental clinic in Dubrajpur, Birbhum. Top-rated dentists offering Root Canal Treatment, Implants, and painless dental care near Suri.",
  manifest: "/manifest.json",
  openGraph: {
    title: "Oracle Dental Care Birbhum, West Bengal",
    description: "Professional dental clinic in Dubrajpur, Birbhum offering advanced and painless dental treatments.",
    url: "https://oracledentalcare.in",
    siteName: "Oracle Dental Care",
    images: [
      {
        url: "/posters/poster1.png",
        width: 1200,
        height: 630,
        alt: "Oracle Dental Care Clinic",
      }
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Oracle Dental Care",
    description: "Premium dental clinic for painless treatments.",
    images: ["/posters/poster1.png"],
  },
  verification: {
    google: "YgNyRI-GeK9NGEwpO1hY3lkc_kvZwfYDZEZVBff3ikY",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  "name": "Oracle Dental Care",
  "image": "/logo-premium.png",
  "url": "https://oracledentalcare.in",
  "telephone": "+917001155847",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Mansayer more, near mansayer rural hospital",
    "addressLocality": "Dubrajpur",
    "addressRegion": "West Bengal",
    "postalCode": "731123",
    "addressCountry": "IN"
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Thursday", "Friday", "Saturday", "Sunday"],
      "opens": "09:30",
      "closes": "19:00"
    }
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={outfit.className}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider attribute="data-theme" defaultTheme="light" enableSystem>
          <Navbar />
          {children}
          <Footer />
          <FloatingActions />
          <SpeedInsights />
        </ThemeProvider>
      </body>
    </html>
  );
}
