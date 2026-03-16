import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "BuildDock — Where products ship",
  description: "A portfolio of software products built by Pau García. SaaS, apps, and tools shipped from Spain.",
  openGraph: {
    title: "BuildDock — Where products ship",
    description: "A portfolio of software products built by Pau García.",
    url: "https://builddock.co",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
