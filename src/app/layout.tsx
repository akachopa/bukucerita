import type { Metadata } from "next";
import { Fraunces, Nunito } from "next/font/google";
import "./globals.css";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "BukuCerita — Platform buku cerita AI",
    template: "%s · BukuCerita",
  },
  description:
    "Buat buku cerita bergambar yang personal, edukatif, dan aman untuk anak. Baca, bagikan, dan lanjutkan petualangannya.",
  metadataBase: new URL("https://bukucerita.local"),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={`${nunito.variable} ${fraunces.variable} h-full`}>
      <body className="min-h-full paper-grid antialiased">{children}</body>
    </html>
  );
}
