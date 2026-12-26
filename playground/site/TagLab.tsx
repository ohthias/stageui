"use client";

import { Trophy } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { AwardCard, Button, MatchCard, Tabs } from "@robostage/stageui";
import { CopyCode } from "./CopyCode";

const EXAMPLES: Record<string, { label: string; code: string; el: ReactNode }> = {
  botao: { label: "Botão", code: `<Button>Inscrever equipe</Button>`, el: <Button size="lg">Inscrever equipe</Button> },
  partida: {
    label: "Partida",
    code: `<MatchCard
  round="Round 2" table="Mesa A" time="14:20"
  status="live"
  home={{ team: "Equipe Alfa", score: 285 }}
  away={{ team: "Mecatrônicos", score: 240 }}
/>`,
    el: <MatchCard round="Round 2" table="Mesa A" time="14:20" status="live" home={{ team: "Equipe Alfa", score: 285 }} away={{ team: "Mecatrônicos", score: 240 }} className="w-full max-w-sm" />,
  },
  conquista: {
    label: "Conquista",
    code: `<AwardCard
  icon={<Trophy />}
  title="Dez rounds seguidos"
  description="Treine dez dias sem falhar."
  progress={[7, 10]}
  unlocked={false}
/>`,
    el: <AwardCard icon={<Trophy />} title="Dez rounds seguidos" description="Treine dez dias sem falhar." progress={[7, 10]} unlocked={false} className="w-full max-w-sm" />,
  },
};

/** Código escrito × classes que chegam ao navegador, contadas no próprio resultado. */
export function TagLab() {
  const [tab, setTab] = useState("botao");
  const [classes, setClasses] = useState(0);
  const out = useRef<HTMLDivElement>(null);
  const { code, el } = EXAMPLES[tab];
  useEffect(() => {
    let n = 0;
    out.current?.querySelectorAll("*").forEach((e) => (n += e.classList.length));
    setClasses(n);
  }, [tab]);
  return (
    <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
      <div className="min-w-0">
        <h2 className="stage-display text-4xl sm:text-6xl">Escreva uma tag. Receba a peça pronta.</h2>
        <p className="mt-5 max-w-md text-lg leading-8 text-base-content/75">Canto, sombra, textura, foco e movimento já vêm resolvidos. Você cuida do conteúdo.</p>
        <Tabs className="mt-7" label="Exemplo" value={tab} onChange={setTab} tabs={Object.entries(EXAMPLES).map(([value, e]) => ({ value, label: e.label }))} />
      </div>
      <div className="min-w-0">
        <CopyCode code={code} className="rounded-none! rounded-tl-3xl! pl-6 [&_pre]:text-sm sm:[&_pre]:text-[15px]" />
        <div className="stage-paper stage-ink grid min-h-72 place-items-center rounded-br-3xl bg-base-200 p-6">
          <div key={tab} ref={out} className="site-swap grid w-full place-items-center">{el}</div>
        </div>
        <p className="mt-4 text-base" aria-live="polite">
          <strong className="text-2xl font-black text-primary">{classes || "…"}</strong> classes CSS neste resultado. Nenhuma escrita por você.
        </p>
      </div>
    </div>
  );
}
