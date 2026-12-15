import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk, JetBrains_Mono, Inter } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono-code",
  display: "swap",
});

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "R. Nitheesh Kumar | AI & Machine Learning Engineer",
  description:
    "Personal portfolio of R. Nitheesh Kumar — Aspiring AI & Machine Learning Engineer specializing in Computer Vision, Deep Learning, Generative AI, and intelligent real-world software.",
  keywords: [
    "R. Nitheesh Kumar",
    "AI Engineer",
    "Machine Learning Engineer",
    "Computer Vision",
    "Generative AI",
    "Deep Learning",
    "YOLOv8",
    "RAG",
    "Portfolio",
  ],
  authors: [{ name: "R. Nitheesh Kumar" }],
  openGraph: {
    title: "R. Nitheesh Kumar | AI & Machine Learning Engineer",
    description:
      "Building intelligent solutions using Artificial Intelligence and Machine Learning to solve real-world problems.",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
  other: {
    "darkreader-lock": "lock",
  },
};

export const viewport: Viewport = {
  themeColor: "#211710",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen bg-[#211710] text-[#F5EFE3] antialiased selection:bg-[#D4AF37]/30 selection:text-[#F5EFE3]">
        {children}
      </body>
    </html>
  );
}
