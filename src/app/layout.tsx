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
  title: "Bazario | Fresh Groceries Delivered Fast",
  description:
    "Bazario is your trusted online grocery store. Order fresh fruits, vegetables, daily essentials, and household items with fast doorstep delivery.",
  keywords: [
    "Bazario",
    "online grocery",
    "grocery delivery",
    "fresh vegetables",
    "daily essentials",
    "e-commerce store",
  ],
  authors: [{ name: "Bazario Team" }],
  creator: "Bazario",
  metadataBase: new URL("https://bazario.vercel.app"), // change after deployment
  openGraph: {
    title: "Bazario | Fresh Groceries Delivered Fast",
    description:
      "Shop fresh groceries and daily essentials online with fast and reliable delivery.",
    url: "https://bazario.vercel.app",
    siteName: "Bazario",
    locale: "en_IN",
    type: "website",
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
