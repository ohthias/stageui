"use client";

import { useState } from "react";
import { COVER_PATTERNS, COVER_TONES, Cover, CoverArt, Field, Input, coverFromSeed, resolveCoverPattern, type CoverValue } from "@robostage/stageui";
import { CopyCode } from "./CopyCode";

export function CoverLab() {
  const [title, setTitle] = useState("Diário da temporada");
  const [pick, setPick] = useState<CoverValue | null>(null);
  const auto = coverFromSeed(title || "Sem título");
  const art = pick ?? { ...auto, pattern: resolveCoverPattern(auto.pattern) };
  return (
    <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
      <div className="min-w-0">
        <h2 className="stage-display text-4xl sm:text-6xl">Digite um título. Saia com uma capa.</h2>
        <p className="mt-5 max-w-md text-lg leading-8 text-base-content/75">O mesmo título gera sempre o mesmo desenho. Sem envio de imagem e sem sorteio.</p>
        <Field label="Título da capa" className="mt-7">
          <Input value={title} maxLength={48} onChange={(e) => { setTitle(e.target.value); setPick(null); }} />
        </Field>
        <CopyCode wrap className="mt-5" code={pick ? `<Cover title="${title}" pattern="${art.pattern}" tone="${art.tone}" />` : `<Cover title="${title}" />`} />
      </div>
      <div className="min-w-0">
        <Cover title={title || "Sem título"} pattern={art.pattern} tone={art.tone} className="stage-shadow-lg" />
        <p className="mb-3 mt-7 font-bold">Ou escolha um dos doze desenhos</p>
        <div className="grid grid-cols-6 gap-2">
          {COVER_PATTERNS.map((p, i) => {
            const tone = COVER_TONES[i % COVER_TONES.length];
            return (
              <button key={p} type="button" aria-label={`Desenho ${p}`} aria-pressed={art.pattern === p} onClick={() => setPick({ pattern: p, tone })} className="aspect-square cursor-pointer overflow-hidden rounded-tl-lg rounded-br-lg outline-offset-3 focus-visible:outline-3 focus-visible:outline-secondary aria-pressed:outline-3 aria-pressed:outline-base-content">
                <CoverArt pattern={p} tone={tone} seed={p} />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
