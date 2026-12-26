"use client";

import type { ComponentType } from "react";
import { AnimatedBackground, Blob, Bolt, Cloud, EDGES, Flower, Gear, Marquee, Mascot, SectionEdge, Sparkle, Squiggle, Starburst, type EdgeVariant, type StickerProps } from "@robostage/stageui";
import { BackgroundStars } from "@robostage/stageui/decor/BackgroundStars";
import { DemoList, Row, type Demo } from "./DemoList";
import { groupOf, type DemoKey } from "./names";

const sticker = (name: string, about: string, C: ComponentType<StickerProps>, motion: StickerProps["motion"]): Demo => ({
  about,
  code: `<${name} size={96} tone="accent" motion="${motion}" />`,
  el: () => <Row className="gap-8"><C size={96} tone="accent" motion={motion} /><C size={64} tone="primary" rotate={-12} /><C size={48} tone="secondary" /></Row>,
});
const COLORS = ["var(--color-accent)", "var(--color-primary)", "var(--color-secondary)", "var(--stage-night)"];

const demos: Record<DemoKey<"decoracao">, Demo> = {
  Starburst: { about: "Explosão de preço, nota ou recorde.", code: `<Starburst size={120} tone="accent">285</Starburst>`, el: () => <Row className="gap-8"><Starburst size={130} tone="accent"><span className="text-3xl font-black">285</span></Starburst><Starburst size={90} tone="primary" points={12} motion="spin" /></Row> },
  Flower: sticker("Flower", "Flor de papel.", Flower, "spin"),
  Gear: sticker("Gear", "Engrenagem, com número de dentes ajustável.", Gear, "spin"),
  Cloud: sticker("Cloud", "Nuvem recortada.", Cloud, "float"),
  Blob: sticker("Blob", "Mancha orgânica.", Blob, "wiggle"),
  Sparkle: sticker("Sparkle", "Brilho de quatro pontas.", Sparkle, "wiggle"),
  Bolt: sticker("Bolt", "Raio.", Bolt, "wiggle"),
  Squiggle: { about: "Rabisco para sublinhar ou separar.", code: `<Squiggle size={160} tone="primary" />`, el: () => <Row className="gap-8"><Squiggle size={160} tone="primary" /><Squiggle size={110} tone="secondary" rotate={-8} /></Row> },
  Mascot: { about: "Bit, o robô da casa.", code: `<Mascot size={120} motion="wiggle" />`, el: () => <Row className="gap-8"><Mascot size={130} motion="wiggle" /><Mascot size={80} tone="accent" rotate={-8} /></Row> },
  Marquee: { wide: true, flush: true, about: "Faixa que corre e para quando você passa o mouse.", code: `<Marquee items={["Treine", "Pontue", "Vença"]} tone="primary" tilt={-1} />`, el: () => <div className="space-y-4 py-10"><Marquee items={["Treine", "Pontue", "Analise", "Vença", "Repita", "Ajuste"]} tone="primary" /><Marquee items={["Montagem", "Código", "Estratégia", "Torcida", "Mesa", "Pódio"]} tone="accent" reverse speed={40} /></div> },
  AnimatedBackground: { flush: true, about: "Dois halos e uma grade de pontos ao fundo.", code: `<section className="relative isolate"><AnimatedBackground />…</section>`, el: () => <div className="relative isolate grid h-64 place-items-center overflow-hidden bg-base-100"><AnimatedBackground /><p className="text-2xl font-black">Fundo vivo</p></div> },
  BackgroundStars: { flush: true, about: "Céu de pontos para páginas de erro. Importe pelo arquivo.", code: `import { BackgroundStars } from "@robostage/stageui/decor/BackgroundStars";`, el: () => <div className="stage-night relative isolate grid h-64 place-items-center overflow-hidden"><BackgroundStars /><p className="relative text-2xl font-black">404</p></div> },
  SectionEdge: {
    wide: true,
    about: "Dezesseis bordas. A textura continua da seção para o recorte, sem emenda.",
    code: `<Section tone="night" edgeTop="gear" edgeBottom="torn">…</Section>
<SectionEdge variant="drip" color="var(--color-primary)" direction="down" />`,
    el: () => (
      <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
        {(Object.keys(EDGES) as EdgeVariant[]).map((v, i) => (
          <div key={v}>
            <p className="mb-2 font-mono text-sm">{v}</p>
            <SectionEdge variant={v} color={COLORS[i % 4]} />
            <div className="stage-texture -mt-px h-8" style={{ background: COLORS[i % 4] }} />
            <SectionEdge variant={v} color={COLORS[i % 4]} direction="down" className="-mt-px" />
          </div>
        ))}
      </div>
    ),
  },
};

export default function Decoracao() {
  return <DemoList rows={groupOf("decoracao")!.items} demos={demos} />;
}
