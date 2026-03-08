import type { Metadata } from "next";
import { Noto_Serif_JP, Inter } from "next/font/google";
import "./globals.css";

const notoSerifJP = Noto_Serif_JP({
  variable: "--font-noto-serif-jp",
  subsets: ["latin"],
  weight: ["200", "400"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300"],
});

export const metadata: Metadata = {
  title: "華金 | Hanakin",
  description: "金曜の夜、招待制の夜へ。Friday 20:00 — Saturday 04:00.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body
        className={`${notoSerifJP.variable} ${inter.variable} antialiased font-serif`}
      >
        {children}
      </body>
    </html>
  );
}
