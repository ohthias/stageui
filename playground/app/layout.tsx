import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { A11Y_BOOT_SCRIPT, ConfirmProvider, SkipLink, ToastProvider } from "@robostage/stageui";
import { TOTAL } from "../catalog/names";
import "./globals.css";

const roboto = localFont({
  variable: "--font-roboto",
  display: "swap",
  src: [
    { path: "../fonts/roboto-latin-wght-normal.woff2", weight: "100 900", style: "normal" },
    { path: "../fonts/roboto-latin-wght-italic.woff2", weight: "100 900", style: "italic" },
  ],
});

const title = "Stage UI: componentes React com textura de papel";
const description = `${TOTAL} componentes para Next.js, Tailwind CSS 4 e daisyUI 5, com papel, recorte e sombra dura. A biblioteca do RoboStage.`;

export const metadata: Metadata = {
  title: { default: title, template: "%s · Stage UI" },
  description,
  openGraph: { title, description, locale: "pt_BR", type: "website", siteName: "Stage UI" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#fabd32",
};

/** Tema salvo, aplicado antes da primeira pintura (o ThemeToggle só reaplica depois de montar). */
const THEME_BOOT_SCRIPT = `try{var t=localStorage.getItem("theme");if(t==="darkScheme"||t==="lightScheme")document.documentElement.dataset.theme=t}catch(e){}`;

/*
  data-perf="full" fixo, de propósito: este site existe para mostrar as texturas,
  então elas aparecem em qualquer aparelho. data-texture="balanced" deixa uma camada
  por vez: destaque com papel, leitura lisa. Nos apps, use o PERF_BOOT_SCRIPT, que
  liga o modo leve (sem textura) em aparelhos fracos.
*/
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={roboto.variable} data-theme="lightScheme" data-texture="balanced" data-perf="full" data-perf-source="user" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: A11Y_BOOT_SCRIPT + THEME_BOOT_SCRIPT }} />
      </head>
      <body>
        <SkipLink />
        <ToastProvider>
          <ConfirmProvider>{children}</ConfirmProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
