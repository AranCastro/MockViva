import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/anek-latin/wght.css";
import "@fontsource-variable/anek-tamil/wght.css";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Viva Ready: mock viva and mock interview", template: "%s | Viva Ready" },
  description:
    "Practise your project viva or job interview with questions from your own report or resume. Answer in Tamil, Tanglish or English.",
};

export const viewport: Viewport = { themeColor: "#FFFFFF" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
