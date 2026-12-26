import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/anek-latin/wght.css";
import "@fontsource-variable/anek-tamil/wght.css";
import { PageLanguage } from "@/components/PageLanguage";
import "./globals.css";

/** Link previews need the full address of the site. Netlify gives it to the build as URL. */
const site = process.env.URL;

export const metadata: Metadata = {
  metadataBase: site ? new URL(site) : undefined,
  title: { default: "Viva Ready: mock viva and mock interview", template: "%s | Viva Ready" },
  description:
    "Practise your project viva or job interview with questions from your own report or resume. Answer in Tamil, Tanglish or English.",
  openGraph: { siteName: "Viva Ready", type: "website", locale: "en_IN" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#FFFFFF" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <PageLanguage />
        {children}
      </body>
    </html>
  );
}
