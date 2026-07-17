import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Stop Smoke",
  description: "Acompanamiento respetuoso para dejar de fumar.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
