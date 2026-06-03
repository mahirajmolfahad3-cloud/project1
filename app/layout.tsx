// app/layout.tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

// Load Google Fonts
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Global metadata for SEO and social sharing
export const metadata: Metadata = {
  title: "InsightFlowAI", // Browser tab title
  description: "Welcome to My Awesome Website, built with Next.js!", // Meta description
  keywords: ["Next.js", "Vercel", "Web Development", "Awesome Website"], // SEO keywords
  authors: [{ name: "Mahir Ajmol Fahad", url: "https://yourwebsite.com" }], // Author info
  creator: "Mahir Ajmol Fahad", // Content creator
  publisher: "InsightFlow AI", // Publisher info
  themeColor: "#ffffff", // Browser theme color
  openGraph: {
    title: "My Awesome Website",
    description: "Welcome to My Awesome Website, built with Next.js!",
    url: "https://myawesomewebsite.com", // replace with your domain
    siteName: "My Awesome Website",
    images: [
      {
        url: "/og-image.png", // Open Graph image (optional)
        width: 1200,
        height: 630,
        alt: "My Awesome Website",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "My Awesome Website",
    description: "Welcome to My Awesome Website, built with Next.js!",
    site: "@yourTwitterHandle",
    creator: "@yourTwitterHandle",
    images: ["/og-image.png"], // Twitter image
  },
  icons: {
    icon: "/favicon.ico", // Browser favicon
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
