import type { Metadata } from "next";
import { Playfair_Display, Jost } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/components/cart/cart-provider";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import { SITE } from "@/lib/format";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Deluxe Foods — Premium Restaurant, Online Food Market & Delivery",
    template: "%s — Deluxe Foods",
  },
  description:
    "Deluxe Foods is a premium Nigerian restaurant, online food market and supply company. Dine on signature dishes, order online, and rely on our catering, wholesale supply and delivery logistics.",
  keywords: [
    "premium restaurant",
    "online food ordering",
    "food delivery Nigeria",
    "corporate catering",
    "wholesale food supply",
    "Deluxe Foods",
  ],
  openGraph: {
    type: "website",
    siteName: "Deluxe Foods",
    title: "Deluxe Foods — Premium Restaurant, Online Food Market & Delivery",
    description:
      "Signature dishes, online ordering, corporate catering and nationwide food supply — one premium brand.",
    images: [{ url: "/images/hero_dish_2.jpg", width: 1600, height: 1004, alt: "Signature Deluxe Foods dish" }],
    locale: "en_NG",
  },
  twitter: {
    card: "summary_large_image",
    title: "Deluxe Foods — Premium Restaurant & Food Market",
    description: "Signature dishes, online ordering, catering and food logistics.",
    images: ["/images/hero_dish_2.jpg"],
  },
  robots: { index: true, follow: true },
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Deluxe Foods",
  url: SITE.url,
  potentialAction: {
    "@type": "SearchAction",
    target: `${SITE.url}/shop?q={search_term_string}`,
    "query-input": "required name=search_term_string",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${playfair.variable} ${jost.variable} antialiased`}>
      <body className="flex min-h-screen flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <CartProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-brown focus:px-4 focus:py-2 focus:text-white"
          >
            Skip to content
          </a>
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
