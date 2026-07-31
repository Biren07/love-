import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "A Special Surprise For You ❤️ | Forever & Always",
  description: "An award-winning cinematic romantic proposal website built with Next.js 16, Three.js, and Framer Motion.",
  keywords: ["Romance", "Proposal", "Love Story", "Next.js 16", "Interactive 3D"],
  authors: [{ name: "Your Love" }],
  openGraph: {
    title: "A Special Surprise For You ❤️",
    description: "An unforgettable romantic journey made just for you.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`dark scroll-smooth ${inter.variable}`}>
      <body className="bg-[#09090B] text-white antialiased selection:bg-[#FF4D6D] selection:text-white font-sans">
        {children}
      </body>
    </html>
  );
}
