import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const space = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://portal-to-lilverse.vercel.app"),
  
  title: "Portal to Lilverse",
  description:
    "Generate your Lilverse identity before the Robinhood Chain mint.",

  openGraph: {
    title: "Portal to Lilverse",
    description:
      "Generate your Lilverse identity before the Robinhood Chain mint.",
    url: "https://portal-to-lilverse.vercel.app",
    siteName: "Portal to Lilverse",
    images: ["/og-image.png"],
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Portal to Lilverse",
    description:
      "Generate your Lilverse identity before the Robinhood Chain mint.",
    images: ["/og-image.png"],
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
        className={`${inter.variable} ${space.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}