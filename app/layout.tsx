import type { Metadata } from "next";
import { Comfortaa, Manrope } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  variable: "--font-manrope",
  display: "swap",
});

const comfortaa = Comfortaa({
  subsets: ["latin", "cyrillic"],
  variable: "--font-comfortaa",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mbpresent-asimo.vercel.app"),
  title: "Бизнес-бранч METABOX — план заработка на нейросетях в 2027",
  description:
    "19 декабря 2026, Минск. Кирилл Молодой разберёт, как монетизировать умения в ИИ, какие инструменты использовать и с чего начать новичку. Презентация продуктов METABOX. 25 BYN для первых 50 участников.",
  openGraph: {
    title: "Бизнес-бранч METABOX — 19 декабря 2026, Минск",
    description:
      "План, как зарабатывать на нейросетях в 2027 году. Презентация продуктов METABOX и новогодние подарки от организаторов.",
    locale: "ru_BY",
    type: "website",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "План, как зарабатывать на нейросетях в 2027 году",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ru"
      className={`${manrope.variable} ${comfortaa.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <Script id="theme-init" strategy="beforeInteractive">
          {`(function(){try{if(localStorage.getItem("mb-theme")==="dark"){document.documentElement.classList.add("dark")}}catch(e){}})()`}
        </Script>
        {children}
      </body>
    </html>
  );
}
