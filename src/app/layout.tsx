import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "MinkLoom — Applied AI Studio",
    template: "%s | MinkLoom",
  },
  description:
    "MinkLoom is an applied AI studio. We weave AI into how your business actually runs — agents, automations, and operational products built and deployed as working systems, not demos.",
  keywords: [
    "applied AI studio",
    "AI agents",
    "AI automation",
    "operational AI",
    "MinkLoom",
    "AI products",
    "business automation",
    "AI systems",
  ],
  authors: [{ name: "Mir Haider Ali Bijarani" }],
  creator: "MinkLoom Ltd",
  publisher: "MinkLoom Ltd",
  metadataBase: new URL("https://minkloom.com"),
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "https://minkloom.com",
    siteName: "MinkLoom",
    title: "MinkLoom — Applied AI Studio",
    description:
      "We weave AI into how your business actually runs — agents, automations, and operational products built and deployed as working systems, not demos.",
  },
  twitter: {
    card: "summary_large_image",
    title: "MinkLoom — Applied AI Studio",
    description:
      "We weave AI into how your business actually runs. Agents, automations, and operational products — built as working systems, not demos.",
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
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500&family=Space+Mono:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
