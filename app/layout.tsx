import type { Metadata } from "next";
import { Caveat, Nunito_Sans } from "next/font/google";
import "./globals.css";

const caveat = Caveat({ subsets: ["latin"], variable: "--font-chalk", display: "swap" });
const nunito = Nunito_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  title: "BoardReady — a ready-to-teach lesson pack in one minute",
  description:
    "Type a topic and class. BoardReady makes chalkboard slides, a printable worksheet, and a quiz with answer key — free, no sign-up.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${caveat.variable} ${nunito.variable}`}>
      <body>{children}</body>
    </html>
  );
}
