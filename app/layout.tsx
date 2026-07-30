import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hamid Construction Test",
  description: "Professional construction company in Toronto specializing in residential and commercial building projects.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-body antialiased">
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Sora:wght@300..800&family=Work+Sans:wght@300..700&display=swap" />
        {children}
      </body>
    </html>
  );
}