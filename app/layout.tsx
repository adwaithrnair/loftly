import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: {
    template: "%s | Loftly",
    default: "Loftly — Too much stuff? Give it room to breathe.",
  },
  description:
    "On-demand personal storage and digital inventory for your home in India. Pack, we pick up, photograph, store safely at ₹500/box/month.",
  keywords: ["self storage", "personal storage", "box storage", "storage India", "Loftly", "digital inventory"],
  authors: [{ name: "Loftly" }],
  openGraph: {
    title: "Loftly — Too much stuff? Give it room to breathe.",
    description:
      "On-demand personal storage and digital inventory for your home in India.",
    type: "website",
    locale: "en_IN",
    siteName: "Loftly",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Loftly — architectural isometric loft cube mark",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Loftly — Too much stuff? Give it room to breathe.",
    description:
      "On-demand personal storage and digital inventory for your home in India.",
    images: ["/og-image.png"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#09090B",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
