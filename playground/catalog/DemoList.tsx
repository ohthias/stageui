"use client";

import { useState, type ComponentType } from "react";
import { Segmented, cn } from "@robostage/stageui";
import { CopyCode } from "../site/CopyCode";

export type Demo = {
  about: string;
  code: string;
  el: ComponentType;
  /** Ocupa a linha toda. */
  wide?: boolean;
  /** Sem respiro: o componente encosta na moldura. */
  flush?: boolean;
};

export function DemoList({ rows, demos }: { rows: readonly (readonly string[])[]; demos: Record<string, Demo> }) {
  const [texture, setTexture] = useState<"balanced" | "on">("balanced");
  return (
    <>
    <div className="mb-10 flex flex-wrap items-center gap-3 text-sm font-semibold">
      Textura nos exemplos
      <Segmented label="Textura nos exemplos" value={texture} onChange={(v) => setTexture(v as typeof texture)} options={[{ value: "balanced", label: "Equilibrada" }, { value: "on", label: "Completa" }]} />
    </div>
    <div data-texture={texture} className="grid grid-flow-row-dense grid-cols-1 gap-x-8 gap-y-14 xl:grid-cols-2">
      {rows.map(([key, ...also]) => {
        const { about, code, el: El, wide, flush } = demos[key];
        return (
          <article key={key} id={key} className={cn("flex min-w-0 scroll-mt-24 flex-col", wide && "xl:col-span-2")}>
            <h2 className="text-2xl font-black tracking-tight">
              <a href={`#${key}`} className="hover:text-primary">
                {key}
              </a>
            </h2>
            <p className="mt-1 text-base-content/75">{about}</p>
            {also.length > 0 && <p className="mt-1 break-words text-sm text-base-content/65">Junto com {also.join(", ")}.</p>}
            <div
              className={cn(
                "stage-ink mt-4 grid min-h-44 flex-1 grid-cols-1 content-center overflow-hidden rounded-tl-3xl bg-base-200",
                !flush && "p-5 sm:p-8",
              )}
            >
              <El />
            </div>
            <CopyCode code={code} className="rounded-none! rounded-br-3xl!" />
          </article>
        );
      })}
    </div>
    </>
  );
}

/** Linha de peças soltas, centralizada. */
export function Row({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("flex flex-wrap items-center justify-center gap-4", className)}>{children}</div>;
}
/** Coluna estreita e centralizada, para cards e campos. */
export function Narrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-sm space-y-4", className)}>{children}</div>;
}
