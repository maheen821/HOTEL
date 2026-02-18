import type { Metadata, Viewport } from "next";
import { Playfair_Display, Lato } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const lato = Lato({
  subsets: ["latin"],
  weight: ["300", "400", "700", "900"],
  variable: "--font-lato",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Luxury Palace Hotel | Five-Star Hospitality & Elegance",
  description:
    "Experience unparalleled luxury at Luxury Palace Hotel. World-class amenities, exquisite dining, and breathtaking suites await you. Book your unforgettable stay today.",
  keywords: [
    "luxury hotel",
    "five star hotel",
    "palace hotel",
    "luxury suites",
    "fine dining",
    "spa resort",
  ],
  openGraph: {
    title: "Luxury Palace Hotel | Five-Star Hospitality & Elegance",
    description:
      "Experience unparalleled luxury at Luxury Palace Hotel. World-class amenities, exquisite dining, and breathtaking suites await you.",
    type: "website",
  },
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#1a1a18",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${lato.variable}`}>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
