import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { Toaster } from "@/components/ui/toaster"
import { Suspense } from "react"

export const metadata: Metadata = {
  title: "Pinos Roofing LLC | Protecting Homes, One Roof at a Time | Delta, CO",
  description:
    "Full roofing services in Delta, Colorado — Installation, Repair, Replacement, Gutters & Metal Siding. Professional roofing experts serving Delta and surrounding areas.",
  keywords:
    "roofing, roof installation, roof repair, roof replacement, gutter cleaning, metal siding, Delta Colorado, roofing contractor",
  openGraph: {
    title: "Pinos Roofing LLC | Delta, Colorado",
    description: "Professional roofing services — Installation, Repair, Replacement, Gutters & Metal Siding",
    type: "website",
    images: ["/logo.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pinos Roofing LLC | Delta, Colorado",
    description: "Full roofing services in Delta, Colorado",
  },
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: "Pinos Roofing LLC",
              image: "https://yourdomain.com/logo.png",
              "@id": "https://yourdomain.com",
              url: "https://yourdomain.com",
              telephone: "+1-970-555-0100",
              address: {
                "@type": "PostalAddress",
                streetAddress: "123 Main St",
                addressLocality: "Delta",
                addressRegion: "CO",
                postalCode: "81416",
                addressCountry: "US",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: 38.7425,
                longitude: -108.0687,
              },
              openingHoursSpecification: [
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
                  opens: "08:00",
                  closes: "18:00",
                },
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: "Sunday",
                  opens: "By Appointment",
                },
              ],
              sameAs: [
                "https://facebook.com/pinosroofing",
                "https://instagram.com/pinosroofing",
                "https://twitter.com/pinosroofing",
              ],
              priceRange: "$$",
              areaServed: {
                "@type": "City",
                name: "Delta",
                "@id": "https://en.wikipedia.org/wiki/Delta,_Colorado",
              },
            }),
          }}
        />
      </head>
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <Suspense fallback={<div>Loading...</div>}>
          <Navbar />
          {children}
          <Footer />
          <Toaster />
        </Suspense>
        <Analytics />
      </body>
    </html>
  )
}
