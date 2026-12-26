import type { Metadata } from "next";
import { A11Y_BOOT_SCRIPT, ConfirmProvider, PERF_BOOT_SCRIPT, SkipLink, ToastProvider } from "@robostage/stageui";
import "./globals.css";

export const metadata: Metadata = {
  title: "Stage UI",
  description: "Vitrine da biblioteca de componentes do RoboStage.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" data-theme="lightScheme" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: A11Y_BOOT_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: PERF_BOOT_SCRIPT }} />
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
