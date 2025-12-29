import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://yourdomain.com"),
  title: {
    default: "Premium Website Templates | WordPress, Bootstrap & Tailwind",
    template: "%s | Premium Website Templates",
  },
  description:
    "Discover best-selling WordPress themes, Bootstrap templates, and Tailwind UI kits from ThemeForest. Build faster with premium website templates.",
  keywords: [
    "WordPress themes",
    "ThemeForest affiliate",
    "Bootstrap templates",
    "Tailwind UI",
    "premium website templates",
  ],
  openGraph: {
    title: "Premium Website Templates",
    description:
      "High-quality WordPress, Bootstrap, and Tailwind templates from ThemeForest.",
    url: "https://yourdomain.com",
    siteName: "Premium Templates",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Premium Website Templates",
    description:
      "Best WordPress, Bootstrap & Tailwind themes from ThemeForest.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
