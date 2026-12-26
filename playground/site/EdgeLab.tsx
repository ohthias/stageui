"use client";

import { useState } from "react";
import { EDGES, Section, SectionEdge, type EdgeVariant } from "@robostage/stageui";
import { CopyCode } from "./CopyCode";

const NAMES: Record<EdgeVariant, string> = {
  torn: "Rasgo", scallop: "Festão", wave: "Onda", zigzag: "Zigue-zague", pixel: "Pixel", slant: "Diagonal", curve: "Curva", bowl: "Tigela",
  ticket: "Ingresso", checker: "Chegada", gear: "Engrenagem", studs: "Encaixe", circuit: "Circuito", cloud: "Nuvem", drip: "Tinta", brush: "Pincel",
};

/** A própria seção veste a borda escolhida, em cima e embaixo. */
export function EdgeLab() {
  const [edge, setEdge] = useState<EdgeVariant>("gear");
  return (
    <Section id="bordas" tone="night" edgeTop={edge} edgeBottom={edge} className="z-20" innerClassName="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end">
          <h2 className="stage-display text-4xl sm:text-6xl">Corte a página onde quiser.</h2>
          <p className="max-w-md text-lg leading-8 opacity-85">Escolha uma borda e olhe para o topo e o fim desta faixa. A textura acompanha o recorte.</p>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
          {(Object.keys(EDGES) as EdgeVariant[]).map((v) => (
            <button
              key={v}
              type="button"
              aria-pressed={v === edge}
              onClick={() => setEdge(v)}
              className="group cursor-pointer overflow-hidden rounded-tl-xl rounded-br-xl bg-white/10 pt-4 text-left transition-colors hover:bg-white/20 focus-visible:outline-3 focus-visible:outline-accent aria-pressed:bg-white/25 aria-pressed:outline-2 aria-pressed:outline-accent"
            >
              <SectionEdge variant={v} color="var(--color-accent)" height={24} />
              <span className="stage-noise -mt-px block bg-accent px-3 py-2 text-sm font-bold text-[oklch(20%_0.015_60)]">{NAMES[v]}</span>
            </button>
          ))}
        </div>
        <CopyCode className="mt-8 max-w-2xl bg-white/10!" code={`<Section tone="night" edgeTop="${edge}" edgeBottom="${edge}">…</Section>`} />
      </div>
    </Section>
  );
}
