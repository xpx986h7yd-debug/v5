import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Night Vision",
  description: "Distributeur de lunettes pour clubs et festivals",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className="bg-black text-white">{children}</body>
    </html>
  );
}
