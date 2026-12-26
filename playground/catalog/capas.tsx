"use client";

import { useState } from "react";
import { COVER_PATTERNS, COVER_TONES, Cover, CoverArt, CoverPicker, CoverSwatch, DocBanner, TestCover, type CoverValue } from "@robostage/stageui";
import { DemoList, Narrow, Row, type Demo } from "./DemoList";
import { groupOf, type DemoKey } from "./names";

function Picker() {
  const [v, setV] = useState<CoverValue>({ pattern: "bauhaus", tone: "primary" });
  return <div className="grid items-start gap-8 lg:grid-cols-2"><Cover title="Plano da temporada" pattern={v.pattern} tone={v.tone} /><CoverPicker value={v} onChange={setV} /></div>;
}

const demos: Record<DemoKey<"capas">, Demo> = {
  Cover: { about: "Dê um título e a capa sai pronta.", code: `<Cover title="Plano da temporada" kicker="Projeto" />`, el: () => <Cover title="Plano da temporada" kicker="Projeto" /> },
  TestCover: { about: "Capa de teste, com código, execuções e recorde.", code: `<TestCover code="T-014" title="Saída 2" robot="Bitzinho" runs={18} best={85} />`, el: () => <TestCover code="T-014" title="Saída 2 com garra" robot="Bitzinho" runs={18} best={85} status="ativo" /> },
  CoverArt: { wide: true, about: "Só o desenho. Doze padrões em seis paletas.", code: `<CoverArt pattern="mountains" tone="secondary" />`, el: () => <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">{COVER_PATTERNS.flatMap((p) => COVER_TONES.map((t) => <div key={p + t} title={`${p}, ${t}`} className="aspect-video overflow-hidden rounded-tl-lg rounded-br-lg"><CoverArt pattern={p} tone={t} seed={p + t} /></div>))}</div> },
  DocBanner: { wide: true, about: "Topo de documento ou caderno.", code: `<DocBanner title="Reunião 14" breadcrumb={["Equipe", "Caderno"]} />`, el: () => <DocBanner title="Reunião 14" breadcrumb={["Equipe", "Caderno"]} height="h-40" /> },
  CoverPicker: { wide: true, about: "Para a pessoa trocar a própria capa.", code: `<CoverPicker value={{ pattern, tone }} onChange={salvar} />`, el: Picker },
  CoverSwatch: { about: "Miniatura para listas de escolha.", code: `<CoverSwatch pattern="bloom" tone="accent" selected />`, el: () => <Narrow><Row>{(["bloom", "tiles", "weave"] as const).map((p, i) => <CoverSwatch key={p} pattern={p} tone="accent" selected={i === 0} className="w-24" />)}</Row></Narrow> },
};

export default function Capas() {
  return <DemoList rows={groupOf("capas")!.items} demos={demos} />;
}
