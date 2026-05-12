import { Inter, Montserrat, Geist } from 'next/font/google'
import type { Metadata } from "next";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
})

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter"
})

const geist = Geist({
  subsets: ["latin"],
  variable: "--fo"
})

export const metadata: Metadata = {
  title: "Chimbi website",
  description: "Creado por diomi Dev",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${montserrat.variable} ${inter.variable} h-full antialiased`}
    >
      <body className={`min-h-full flex flex-col max-w-7xl mx-auto px-4`}>{children}</body>
    </html>
  );
}
