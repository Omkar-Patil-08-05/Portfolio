import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-heading",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://portfolio.example.com'),
  title: {
    default: "Omkar Patil | Computer Science Engineer",
    template: "%s | Omkar Patil"
  },
  description: "Software Engineer specializing in building scalable systems, intelligent applications, and refined user experiences.",
  keywords: ["Computer Science Engineer", "Software Engineer", "AI Engineer", "React", "Next.js", "TypeScript", "Machine Learning"],
  authors: [{ name: "Omkar Patil" }],
  creator: "Omkar Patil",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://portfolio.example.com",
    title: "Omkar Patil | Computer Science Engineer",
    description: "Building production-ready software that solves real-world problems.",
    siteName: "Omkar Patil Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Omkar Patil | Computer Science Engineer",
    description: "Building production-ready software that solves real-world problems.",
    creator: "@08omk",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

import { Navigation } from "@/components/navigation/Navigation";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={`${inter.variable} ${outfit.variable} min-h-screen antialiased flex flex-col font-sans bg-background text-foreground`}>
        <Navigation />
        {children}
      </body>
    </html>
  );
}
