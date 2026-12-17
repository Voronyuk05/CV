import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Inter } from "next/font/google";
import "./globals.css";

const sans = Inter({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-sans",
  preload: true,
});

const mono = IBM_Plex_Mono({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-mono",
  preload: true,
});

const title = "Ivan Voroniuk — Curriculum Vitae";
const description =
  "Curriculum vitae of Ivan Voroniuk, second-year Applied Computer Science student at the Technical University of Košice.";

export const metadata: Metadata = {
  title,
  description,
  applicationName: "Ivan Voroniuk CV",
  authors: [{ name: "Ivan Voroniuk" }],
  creator: "Ivan Voroniuk",
  keywords: [
    "Ivan Voroniuk",
    "curriculum vitae",
    "TUKE",
    "Applied Computer Science",
    "React",
    "Next.js",
  ],
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title,
    description,
    type: "profile",
    firstName: "Ivan",
    lastName: "Voroniuk",
    locale: "en_US",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body>
        <a className="skip" href="#content">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
