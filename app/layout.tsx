import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const serif = Cormorant_Garamond({
  variable: "--font-serif-src",
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  display: "swap",
});

const sans = Inter({
  variable: "--font-sans-src",
  weight: ["300", "400", "500"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "YC Cosmetics · Portal de Pedidos",
  description:
    "Portal de pedidos para salones — YC Cosmetics Group · L'Oréal Professionnel",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="es"
      className={`${serif.variable} ${sans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-crema text-tinta">
        {children}
      </body>
    </html>
  );
}
