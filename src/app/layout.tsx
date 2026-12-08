import type { Metadata } from "next";
import "./globals.css";
import Script from "next/script";
export const metadata: Metadata = { title: "RuangDana — Keuangan Keluarga", description: "Kelola keuangan pribadi dan keluarga." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id"><body><Script src="https://telegram.org/js/telegram-web-app.js" strategy="beforeInteractive"/>{children}</body></html>;
}