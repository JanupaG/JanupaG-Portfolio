import type { Metadata, Viewport } from "next";
import {
  Barlow_Semi_Condensed,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";

const barlowDisplay = Barlow_Semi_Condensed({
  variable: "--font-barlow-display",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Janupa Gunarathna — AI & Software Engineering",
  description:
    "Portfolio of Janupa Nesara Gunarathna, an IT undergraduate at SLIIT specializing in Artificial Intelligence, working with Python machine learning, Java Spring Boot, and SQL.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F8F8F7",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${barlowDisplay.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#F8F8F7] text-[#111113] flex flex-col selection:bg-[#111113] selection:text-[#FAFAFA]">
        {children}
      </body>
    </html>
  );
}
