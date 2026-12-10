import type { Metadata } from "next";
import { Fraunces, Geist_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  axes: ["SOFT", "WONK", "opsz"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Cochilover — Manteca de Cerdo Virgen 100% Natural",
  description:
    "Manteca de cerdo virgen elaborada sin conservantes ni aditivos químicos, 100% Natural y No Hidrogenada. Presentaciones de 500 ml, 1 Litro y 4 Litros en Caracas.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${fraunces.variable} ${jakarta.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#0c0d0f] text-[#f5efe6] selection:bg-[#d4262b] selection:text-white">
        {children}
      </body>
    </html>
  );
}
