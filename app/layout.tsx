import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gorrepati Lakshmi Yokshitha | Software Developer Portfolio",
  description:
    "Portfolio of Gorrepati Lakshmi Yokshitha, Computer Science and Engineering student interested in software development, AI, machine learning and full-stack development.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "Gorrepati Lakshmi Yokshitha | Portfolio",
    description: "Aspiring Software Developer · CSE Student · AI & ML Enthusiast",
    type: "website"
  }
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
