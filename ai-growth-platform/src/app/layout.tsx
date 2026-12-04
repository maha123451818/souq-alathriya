import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans_Arabic, Noto_Kufi_Arabic } from "next/font/google";
import { getDictionary } from "@/i18n/server";
import { dirOf } from "@/i18n/config";
import "./globals.css";

// Display: Kufi geometry echoes Gulf shop signage. Text: Plex for long Arabic reading.
const kufi = Noto_Kufi_Arabic({ subsets: ["arabic", "latin"], weight: ["600", "700", "800"], variable: "--font-kufi", display: "swap" });
const plex = IBM_Plex_Sans_Arabic({ subsets: ["arabic", "latin"], weight: ["400", "500", "600", "700"], variable: "--font-plex", display: "swap" });

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDictionary();
  return {
    title: { default: t.meta.title, template: `%s | ${t.common.brand}` },
    description: t.meta.description,
  };
}

export const viewport: Viewport = {
  themeColor: "#17153A",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { locale, t } = await getDictionary();
  return (
    <html lang={locale} dir={dirOf(locale)} className={`${kufi.variable} ${plex.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
        >
          {t.common.skipToContent}
        </a>
        {children}
      </body>
    </html>
  );
}
