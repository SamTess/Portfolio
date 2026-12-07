import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/contexts/LanguageContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const description = "Portfolio de Samuel Tesson, cybersecurity engineer orienté bas niveau, réseau et cloud (eBPF, Go, mTLS). Étudiant à Epitech Nantes et en MSc Cybersecurity à Heriot-Watt University.";

export const metadata: Metadata = {
  metadataBase: new URL("https://samtess.github.io"),
  title: "Samuel Tesson - Cybersecurity Engineer",
  description,
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Samuel Tesson",
    title: "Samuel Tesson - Cybersecurity Engineer",
    description,
    locale: "fr_FR",
    images: [{ url: "/logo.png" }],
  },
  twitter: {
    card: "summary",
    title: "Samuel Tesson - Cybersecurity Engineer",
    description,
    images: ["/logo.png"],
  },
  icons: {
    icon: [
      {
        url: "/logo.png",
        type: "image/png",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
