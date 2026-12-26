"use client";

import { useState } from "react";
import { cn, textureClass, type Texture } from "@robostage/stageui";
import { CopyCode } from "./CopyCode";

const TEXTURES: { id: Texture; name: string; use: string }[] = [
  { id: "crumpled", name: "Papel amassado", use: "Cartaz, chamada, seção de destaque." },
  { id: "paper", name: "Papel de algodão", use: "Cards, painéis e áreas de leitura." },
  { id: "noise", name: "Grão de impressão", use: "Botões, etiquetas e faixas de cor." },
  { id: "both", name: "Papel com grão", use: "Seções coloridas e placares." },
];
const COLORS = [
  { id: "accent", name: "Amarelo", cls: "bg-accent text-[oklch(20%_0.015_60)]" },
  { id: "primary", name: "Vermelho", cls: "bg-primary text-primary-content" },
  { id: "secondary", name: "Azul", cls: "bg-secondary text-secondary-content" },
  { id: "base", name: "Papel", cls: "bg-base-100 text-base-content" },
  { id: "night", name: "Noite", cls: "stage-night" },
];

export function TextureLab() {
  const [tex, setTex] = useState(TEXTURES[0]);
  const [color, setColor] = useState(COLORS[1]);
  const [strong, setStrong] = useState(true);
  return (
    <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:gap-12">
      <div data-texture={strong ? "strong" : undefined} className="min-w-0">
        <div key={tex.id + color.id} className={cn("site-swap stage-shadow-lg grid min-h-[22rem] content-end rounded-tl-[3rem] rounded-br-[3rem] p-6 sm:min-h-[32rem] sm:p-10", color.cls, textureClass[tex.id])}>
          <p className="stage-display text-[clamp(3rem,11vw,7rem)]">{tex.name}</p>
          <p className="mt-4 text-lg font-medium">{tex.use}</p>
        </div>
      </div>
      <div className="flex min-w-0 flex-col justify-center gap-7">
        <fieldset>
          <legend className="mb-3 font-bold">Textura</legend>
          <div className="grid grid-cols-2 gap-3">
            {TEXTURES.map((t) => (
              <button
                key={t.id}
                type="button"
                aria-pressed={t.id === tex.id}
                onClick={() => setTex(t)}
                data-texture="strong"
                className={cn(
                  "min-h-20 cursor-pointer rounded-tl-2xl rounded-br-2xl p-3 text-left font-bold leading-tight outline-offset-4 transition-transform hover:-translate-y-0.5 focus-visible:outline-3 focus-visible:outline-secondary aria-pressed:outline-3 aria-pressed:outline-base-content",
                  color.cls,
                  textureClass[t.id],
                )}
              >
                {t.name}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="mb-3 font-bold">Cor</legend>
          <div className="flex flex-wrap gap-3">
            {COLORS.map((c) => (
              <button
                key={c.id}
                type="button"
                aria-label={c.name}
                title={c.name}
                aria-pressed={c.id === color.id}
                onClick={() => setColor(c)}
                className={cn("size-12 cursor-pointer rounded-tl-xl rounded-br-xl border border-base-content/25 outline-offset-4 focus-visible:outline-3 focus-visible:outline-secondary aria-pressed:outline-3 aria-pressed:outline-base-content", c.cls)}
              />
            ))}
          </div>
        </fieldset>
        <label className="flex min-h-11 cursor-pointer items-center gap-3 font-bold">
          <input type="checkbox" className="toggle toggle-primary" checked={strong} onChange={(e) => setStrong(e.target.checked)} />
          Textura forte
        </label>
        <CopyCode wrap code={`<div${strong ? ' data-texture="strong"' : ""}>\n  <Card texture="${tex.id}">…</Card>\n</div>`} />
      </div>
    </div>
  );
}
