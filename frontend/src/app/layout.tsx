import type { Metadata } from "next";
import { DM_Sans, Noto_Sans_Arabic } from "next/font/google";
import "./globals.css";
import { QueryProvider } from "@/providers/query-provider";

// Self-hosted at build time by next/font (no runtime request to Google, no layout shift).
// The CSS variables are used by tailwind.config.js (font-arabic, font-sans), globals.css and designSystem.ts.
const notoSansArabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-noto-arabic",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-dm-sans",
});

export const metadata: Metadata = {
  title: "دفا | DAFA — كل اللي محتاجاه الأم والبيبي في بوكس واحد",
  description:
    "بوكسات مصممة بعناية لأول أسابيع البيبي وأول أيام الأم بعد الولادة، بخامات قطن 100% طبيعي وتغليف فاخر جاهز للإهداء.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" className={`${notoSansArabic.variable} ${dmSans.variable}`}>
      <body className="bg-cream text-charcoal font-arabic antialiased min-h-screen selection:bg-rose-light selection:text-taupe-dark">
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}
