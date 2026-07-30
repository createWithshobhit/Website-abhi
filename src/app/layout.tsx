import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  title: "Abhisarga - Evolved Landmarks",
  description: "Bespoke pockets that seamlessly flow into larger iconic canvases.",
  icons: {
    icon: "/favicon.png",
  },
};

import Preloader from "@/components/Preloader";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning={true} className={`${playfair.variable} ${plusJakarta.variable} scroll-smooth`}>
      <body className="antialiased" suppressHydrationWarning={true}>
        <Preloader />
        {children}
      </body>
    </html>
  );
}
