import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "L92 Labs",
  description:
    "Open-source developer tools from L92 Labs for AI agents, webhooks, clipboard history and MCP connections.",
  icons: {
    icon: "/favicon.png",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "L92 Labs",
    description:
      "Open-source developer tools from L92 Labs for AI agents, webhooks, clipboard history and MCP connections.",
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
