import type { Metadata } from "next";
import { DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "DataCheck — Rule-Based Excel Validator",
  description: "Validate your Excel files against custom rules.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={cn(
          "min-h-screen font-sans antialiased",
          dmSans.variable,
          jetbrainsMono.variable
        )}
        style={{ fontFamily: "var(--font-dm-sans), sans-serif" }}
      >
        <div className="app relative z-10 max-w-[1200px] mx-auto px-6 pb-16 pt-5">
          {children}
        </div>
      </body>
    </html>
  );
}
