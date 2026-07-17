import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#059669",
};

export const metadata: Metadata = {
  title: {
    default: "UltraPet.Top — A Próxima Geração do Cuidado Animal",
    template: "%s | UltraPet.Top",
  },
  description:
    "Ecossistema internacional premium que funde Pet Tech, Design de Acessórios, Marketplace de Serviços e Hub de Conteúdo. Tudo para o cuidado do seu pet em um só lugar.",
  keywords: [
    "Pet Tech",
    "UltraPet",
    "Cuidado Animal",
    "Marketplace Pet",
    "Pet Gadgets",
    "Nutrição Pet",
    "Smart Feeder",
    "GPS Tracker Pet",
    "Dog Walker",
    "Veterinário",
    "Raças Cães",
    "Raças Gatos",
    "Acessórios Pet",
    "Hotel Canino",
    "Pet Shop Online",
    "Monteiro Amaro Correia",
  ],
  authors: [{ name: "Monteiro, Amaro & Correia, Lda" }],
  creator: "UltraPet Digital",
  publisher: "UltraPet Digital",
  metadataBase: new URL("https://ultrapet.top"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "pt_PT",
    alternateLocale: "pt_BR",
    url: "https://ultrapet.top",
    siteName: "UltraPet.Top",
    title: "UltraPet.Top — A Próxima Geração do Cuidado Animal",
    description:
      "Ecossistema premium: Pet Tech, Design de Acessórios, Marketplace de Serviços e Hub de Conteúdo para o seu pet.",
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