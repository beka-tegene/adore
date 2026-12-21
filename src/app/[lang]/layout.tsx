import type { Metadata, Viewport } from "next";
import {
  Bellefair,
  Hanken_Grotesk,
  Noto_Sans_Ethiopic,
  Noto_Serif_Ethiopic,
} from "next/font/google";

import { SiteFooter } from "@/components/site-footer";
import { locales } from "@/i18n/config";
import { getI18n } from "@/i18n/dictionary";

import "../globals.css";

const bellefair = Bellefair({
  variable: "--font-bellefair",
  subsets: ["latin"],
  weight: "400",
});

const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
});

// Ethiopic files download only on pages that contain Amharic or Tigrinya text.
const ethiopicSans = Noto_Sans_Ethiopic({
  variable: "--font-ethiopic-sans",
  subsets: ["ethiopic"],
  preload: false,
});

const ethiopicSerif = Noto_Serif_Ethiopic({
  variable: "--font-ethiopic-serif",
  subsets: ["ethiopic"],
  weight: "300",
  preload: false,
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return {
    title: { default: t.meta.title, template: "%s | Adore" },
    description: t.meta.description,
  };
}

export const viewport: Viewport = { themeColor: "#30231d" };

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const { locale, t } = await getI18n();

  return (
    <html
      lang={locale}
      className={`${bellefair.variable} ${hanken.variable} ${ethiopicSans.variable} ${ethiopicSerif.variable} antialiased`}
    >
      <body className="flex min-h-svh flex-col">
        <a
          href="#main"
          className="sr-only z-50 bg-ivory px-5 py-3 text-wood focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          {t.a11y.skip}
        </a>
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
