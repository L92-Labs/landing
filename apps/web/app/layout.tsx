import type { Metadata } from "next";

import "./globals.css";
import { siteName, siteOrigin } from "./site";

const description =
  "Open-source developer tools from L92 Labs for AI agents, webhooks, clipboard history and MCP connections.";

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: siteName,
  description,
  icons: {
    icon: "/favicon.png",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    siteName,
    title: siteName,
    description,
    url: "/",
    images: ["/logo.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
