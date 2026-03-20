import type { Metadata } from "next";
import { Playfair_Display } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair"
});

export const metadata: Metadata = {
  title: "Evan AuCoin — Portfolio",
  description: "Portfolio of Evan AuCoin, Vibe Coder and aspiring product designer."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${playfair.variable} bg-background text-text min-h-screen`}
      >
        {children}
      </body>
    </html>
  );
}

