import { Gear, Section } from "@robostage/stageui";
import { TOTAL } from "../../catalog/names";
import { Search } from "../../site/Search";
import { SiteFooter } from "../../site/SiteFooter";
import { TopBar } from "../../site/TopBar";

export const metadata = { title: "Componentes", description: `Os ${TOTAL} componentes da Stage UI, com exemplo ao vivo e código.` };

export default function Page() {
  return (
    <>
      <TopBar />
      <main id="conteudo">
        <Section tone="accent" texture="crumpled" edgeBottom="wave" innerClassName="py-14 sm:py-20">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 text-[oklch(20%_0.015_60)]">
            <h1 className="stage-display text-5xl sm:text-8xl">Componentes</h1>
            <Gear size={120} tone="primary" motion="spin" className="hidden sm:block" />
          </div>
        </Section>
        <Section texture="paper" innerClassName="pt-28"><div className="mx-auto max-w-6xl"><Search /></div></Section>
      </main>
      <SiteFooter />
    </>
  );
}
