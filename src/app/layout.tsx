import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";

import { themeScript } from "@/components/lab/theme-script";
import { siteConfig } from "@/config/site";

import "./globals.css";
export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  applicationName: siteConfig.shortName,
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.shortName}`,
  },
  description: siteConfig.description,
  authors: [{ name: siteConfig.author }],
  creator: siteConfig.author,
  keywords: [
    "SQL",
    "SQL Server",
    "MySQL",
    "banco de dados",
    "Python",
    "IA",
    "LLMs",
    "automação",
    "desenvolvimento",
  ],
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [{ url: "/brand/favicon.svg", type: "image/svg+xml" }],
    apple: "/brand/icon-192.png",
  },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: "/",
    siteName: siteConfig.shortName,
    title: siteConfig.title,
    description: siteConfig.description,
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: ["/opengraph-image"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={GeistSans.variable}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
