import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "MinkLoom Ltd — AI, Automation & SaaS",
    template: "%s | MinkLoom Ltd",
  },
  description:
    "MinkLoom builds intelligent software that automates how families and businesses coordinate people, tasks, and operations — through the channels they already use.",
  keywords: [
    "AI automation",
    "SaaS",
    "WhatsApp operations",
    "task management",
    "MinkLoom",
    "HomeOps",
    "BizOps",
    "household management",
    "business operations",
  ],
  authors: [{ name: "Mir Haider Ali Bijarani" }],
  creator: "MinkLoom Ltd",
  publisher: "MinkLoom Ltd",
  metadataBase: new URL("https://minkloom.com"),
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "https://minkloom.com",
    siteName: "MinkLoom Ltd",
    title: "MinkLoom Ltd — AI, Automation & SaaS",
    description:
      "MinkLoom builds intelligent software that automates how families and businesses coordinate people, tasks, and operations — through the channels they already use.",
  },
  twitter: {
    card: "summary_large_image",
    title: "MinkLoom Ltd — AI, Automation & SaaS",
    description:
      "AI-powered automation for operations. Coordinate people, tasks, and operations through WhatsApp.",
    creator: "@haiderbijarani",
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
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=DM+Sans:wght@300;400;500;600&family=JetBrains+Mono:wght@400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
