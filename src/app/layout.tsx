import type { Metadata } from "next";
import { Geist, Geist_Mono, Outfit } from "next/font/google";
import "./globals.css";
import Scene from "@/components/3d/Scene";
import Navbar from "@/components/layout/Navbar";
import SmoothScrolling from "@/components/layout/SmoothScrolling";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "VYBE + YOU | Celebrating Myself",
  description: "The World's #1 Self Development & Mental Wellness Festival",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${outfit.variable} font-sans antialiased bg-white selection:bg-accent/30`}
      >
        <Scene />
        <SmoothScrolling>
          <div className="relative z-10">
            <div className="fixed top-0 left-0 right-0 z-[60] py-1 bg-accent text-[10px] font-bold tracking-[0.2em] text-center text-white/90">
              NEXT GATHERING — DUBAI | OCTOBER 2028
            </div>
            <Navbar />
            <main className="pt-24">
              {children}
            </main>
          </div>
        </SmoothScrolling>
      </body>
    </html>
  );
}
