import type { Metadata } from "next";
import { Instrument_Serif, Inter } from "next/font/google";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Abhinav Mishra — Founder & Director",
  description:
    "Founder of Hari Om Thalassic and CRESCENT TECHWORKS INNOVATIONS LLP, and former Director of HPAY. Building durable platforms across maritime, software, and fintech.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${inter.variable} scroll-smooth`}
    >
      <body
        suppressHydrationWarning
        className="bg-bone text-ink font-sans antialiased selection:bg-cobalt selection:text-white"
      >
        {children}
      </body>
    </html>
  );
}