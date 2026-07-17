import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#059669" },
    { media: "(prefers-color-scheme: dark)", color: "#059669" },
  ],
};

export const metadata: Metadata = {
  title: {
    default: "UltraPet.Top — A Próxima Geração do Cuidado Animal",
    template: "%s | UltraPet.Top",
  },
  description:
    "Ecossistema internacional premium que funde Pet Tech, Design de Acessórios, Marketplace de Serviços e Hub de Conteúdo. Compre produtos inteligentes para o seu pet com entrega em Portugal e Brasil. Pagamento seguro via MB WAY, Multibanco, Cartão e PIX.",
  keywords: [
    "UltraPet",
    "pet shop online",
    "cuidado animal",
    "pet tech",
    "smart feeder",
    "GPS tracker pet",
    "acessórios pet premium",
    "nutrição pet",
    "marketplace pet",
    "dog walker",
    "hotel canino",
    "veterinário",
    "raças cães",
    "raças gatos",
    "pet shop Portugal",
    "pet shop Brasil",
    "comprar pet online",
    "MB WAY pet",
    "Multibanco pet",
    "PIX pet",
    "Monteiro Amaro Correia",
  ],
  authors: [{ name: "Monteiro, Amaro & Correia, Lda" }],
  creator: "UltraPet Digital",
  publisher: "UltraPet Digital",
  metadataBase: new URL("https://ultrapet.top"),
  alternates: {
    canonical: "/",
    languages: {
      "pt-PT": "/",
      "pt-BR": "/",
    },
  },
  openGraph: {
    type: "website",
    locale: "pt_PT",
    alternateLocale: "pt_BR",
    url: "https://ultrapet.top",
    siteName: "UltraPet.Top",
    title: "UltraPet.Top — A Próxima Geração do Cuidado Animal",
    description:
      "Ecossistema premium: Pet Tech, Design de Acessórios, Marketplace de Serviços e Hub de Conteúdo para o seu pet. Envio em Portugal e Brasil.",
    images: [
      {
        url: "/favicon.png",
        width: 1024,
        height: 1024,
        alt: "UltraPet.Top - A Próxima Geração do Cuidado Animal",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "UltraPet.Top — A Próxima Geração do Cuidado Animal",
    description:
      "Ecossistema premium: Pet Tech, Design, Marketplace e Conteúdo para o seu pet.",
    images: ["/favicon.png"],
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
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.png", type: "image/png", sizes: "1024x1024" },
    ],
    apple: [{ url: "/favicon.png" }],
  },
  category: "pets",
  verification: {
    google: "google-site-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <meta name="format-detection" content="telephone=no" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="theme-color" content="#059669" />
        {/* Structured Data: Organization */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "UltraPet.Top",
              legalName: "Monteiro, Amaro & Correia, Lda",
              taxId: "516454528",
              url: "https://ultrapet.top",
              logo: "https://ultrapet.top/favicon.png",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Rua Viscondes do Banho, Nº 9",
                addressLocality: "Sátão",
                postalCode: "3560-181",
                addressCountry: "PT",
              },
              contactPoint: {
                "@type": "ContactPoint",
                contactType: "customer service",
                availableLanguage: ["Portuguese", "English"],
              },
              sameAs: [
                "https://instagram.com/ultrapet",
                "https://x.com/ultrapet",
                "https://linkedin.com/company/ultrapet",
                "https://youtube.com/@ultrapet",
              ],
            }),
          }}
        />
        {/* Structured Data: WebSite + SearchAction */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "UltraPet.Top",
              url: "https://ultrapet.top",
              potentialAction: {
                "@type": "SearchAction",
                target: "https://ultrapet.top/?q={search_term_string}",
                "query-input": "required name=search_term_string",
              },
            }),
          }}
        />
        {/* Structured Data: OnlineStore */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "OnlineStore",
              name: "UltraPet.Top",
              url: "https://ultrapet.top",
              priceRange: "€€",
              currenciesAccepted: "EUR, BRL",
              paymentAccepted: "Credit Card, Debit Card, MB WAY, Multibanco, PIX, Google Pay, Apple Pay",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Sátão",
                addressCountry: "PT",
              },
            }),
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}