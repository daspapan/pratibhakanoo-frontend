import type { Metadata, Viewport } from "next";
import { LanguageProvider } from "@/context/LanguageContext";
import { PlayerProvider } from "@/context/PlayerContext";
import { CartProvider } from "@/context/CartContext";
// Baloo 2 covers both Latin and Devanagari, so English and Hindi match.
// Self-hosted from npm: no build-time call to Google Fonts.
import "@fontsource-variable/baloo-2";
// Nunito for body text: rounded and very readable. Baloo 2 stays for headings.
import "@fontsource-variable/nunito";
import "./globals.css";
import Script from "next/script";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.pratibhakanoo.com"),
  title: "Story with Pratibha · Kuckle rhymes, bedtime stories & the Story Club",
  description:
    "Sing-along Kuckle rhymes and voiced bedtime stories for kids aged 1 to 8, in English and Hindi, by former primary school principal Pratibha Kanoo. Join the Bedtime Story Club, pre-order 30 Kuckle Rhymes, or book a storytelling session.",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, "max-image-preview": "large" },
  openGraph: {
    title: "Story with Pratibha",
    description: "Stories & rhymes for kids in English and Hindi.",
    url: "/",
    siteName: "Story with Pratibha",
    type: "website",
    images: [{ url: "/images/og-image.jpg", width: 1200, height: 630 }],
  },
};

export const viewport: Viewport = {
  themeColor: "#DFF3FF",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col">
        <Script src="https://www.googletagmanager.com/gtag/js?id=GTM-PSP6CWL3" strategy="afterInteractive" />
        <Script id="ga4" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'GTM-PSP6CWL3');`}
        </Script>
        <LanguageProvider>
          <PlayerProvider>
            <CartProvider>{children}</CartProvider>
          </PlayerProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
