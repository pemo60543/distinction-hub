import type { Metadata } from "next";
import { Playfair_Display } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "NSSCO/NSSCAS Grade 12 Distinction Hub",
  description: "Grade 12 Distinction Hub for NSSCO and NSSCAS",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={playfair.variable}>
      <body className="min-h-screen bg-background font-serif antialiased">
        {children}
      </body>
    </html>
  );
}
