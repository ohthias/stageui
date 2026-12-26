"use client";

import { Check, Copy, Star, Trophy } from "lucide-react";
import { useState, type ReactNode } from "react";
import { AwardCard, Button, ButtonLink, ChecklistCard, ChunkyProgress, Cover, CredentialCard, Flower, Gear, GoalCard, Mascot, MatchCard, MissionScorer, PauseOffscreen, QuoteCard, Section, StageImage, StatCard, TaskCard, TestCover, Toast, cn, type TaskValue } from "@robostage/stageui";
import { MISSION } from "../catalog/shared";
import { useCopy } from "./CopyCode";
import { INSTALL } from "./links";

/** Uma coluna da parede: o conteúdo vem duas vezes e sobe metade, sem emenda. */
function Col({ children, speed, reverse, className }: { children: ReactNode; speed: number; reverse?: boolean; className?: string }) {
  return (
    <div className={cn("w-72 shrink-0 text-base-content", className)}>
      <div className="site-wall-col" data-reverse={reverse || undefined} style={{ "--wall-speed": `${speed}s` } as React.CSSProperties}>
        {[0, 1].map((i) => (
          <div key={i} className="flex flex-col gap-6 pb-6">
            {children}
          </div>
        ))}
      </div>
    </div>
  );
}

function Wall() {
  const values: TaskValue[] = [1, 2, 2];
  return (
    <PauseOffscreen aria-hidden className="relative h-[26rem] overflow-hidden lg:absolute lg:inset-y-0 lg:left-[54%] lg:h-auto lg:w-[60rem]">
      {/* inert: é uma vitrine em movimento; os componentes de verdade estão logo abaixo. */}
      <div inert className="absolute -top-24 left-0 flex rotate-6 gap-6 max-lg:-left-10">
        <Col speed={70}>
          <MatchCard round="Round 2" table="Mesa A" time="14:20" status="live" home={{ team: "Equipe Alfa", score: 285 }} away={{ team: "Mecatrônicos", score: 240 }} />
          <TestCover code="T-014" title="Saída 2 com garra" robot="Bitzinho" runs={18} best={85} />
          <Toast type="success" title="Round salvo" message="285 pontos na mesa A." />
          <StageImage src="/media/robo.webp" alt="" frame="polaroid" ratio="4/3" caption="Garra nova" priority />
        </Col>
        <Col speed={90} reverse>
          <MissionScorer mission={MISSION} values={values} onChange={() => {}} className="mr-3" />
          <AwardCard icon={<Trophy />} title="Dez seguidos" description="Treine dez dias sem falhar." progress={[7, 10]} unlocked={false} />
          <TaskCard title="Refazer o cabo do sensor" priority="alta" assignees={["Ana", "Beto"]} due="amanhã" subtasks={[1, 3]} />
          <Cover title="Plano da temporada" kicker="Projeto" />
        </Col>
        <Col speed={80} className="max-sm:hidden">
          <StatCard label="Média da equipe" value={285} unit="pts" delta={12} trend={[180, 210, 205, 240, 262, 285]} />
          <CredentialCard name="Ana Souza" team="Equipe Alfa" role="Competidora" event="Etapa regional" code="A-1024" />
          <QuoteCard quote="Treino bom é o que dá para repetir." author="Bit" role="Mascote" tone="accent" />
          <GoalCard title="Média do time" value={285} max={350} unit="pts" />
        </Col>
        <Col speed={100} reverse className="max-xl:hidden">
          <ChecklistCard title="Antes do round" items={[{ id: "1", label: "Bateria cheia", done: true }, { id: "2", label: "Anexos na caixa" }]} />
          <AwardCard icon={<Star />} title="Mesa limpa" description="Round sem penalidade." tone="accent" unlocked />
          <div className="stage-paper bg-base-100 p-5"><ChunkyProgress value={60} label="Montagem" showValue /></div>
        </Col>
      </div>
    </PauseOffscreen>
  );
}

export function Hero({ total }: { total: number }) {
  const [copied, copy] = useCopy();
  const [party, setParty] = useState(0);
  return (
    <Section tone="accent" texture="crumpled" innerClassName="overflow-hidden px-0 py-0" className="[&_[data-hero]]:text-[oklch(20%_0.015_60)]">
      <div data-hero className="relative mx-auto max-w-7xl lg:min-h-[min(46rem,calc(100svh-4rem))]">
        <div className="relative z-10 flex flex-col justify-center px-5 pb-10 pt-14 sm:px-6 lg:min-h-[min(46rem,calc(100svh-4rem))] lg:w-[52%] lg:py-20">
          <h1 className="stage-display text-[clamp(3.1rem,13.5vw,4.75rem)] lg:text-[clamp(4.25rem,6.9vw,6rem)]">
            Sua interface,{" "}
            <span className="mt-2 inline-block -rotate-2 bg-primary px-3 pb-2 pt-1 italic text-primary-content">recortada</span>{" "}
            e colada.
          </h1>
          <p className="mt-7 max-w-md text-lg font-medium leading-8 sm:text-xl">
            {total} componentes React com textura de papel e sombra dura, para Next.js, Tailwind 4 e daisyUI 5.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <ButtonLink href="/componentes" size="lg">Ver componentes</ButtonLink>
            <Button size="lg" tone="ink" onClick={() => copy(INSTALL)} iconLeft={copied ? <Check size={19} /> : <Copy size={19} />} aria-live="polite">
              {copied ? "Comando copiado" : "Copiar instalação"}
            </Button>
          </div>
        </div>
        <Wall />
        <button
          type="button"
          onClick={() => setParty((n) => n + 1)}
          aria-label="Cutucar o Bit, o mascote"
          className="absolute bottom-6 left-[46%] z-20 hidden cursor-pointer lg:block"
        >
          <span key={party} className={cn("block", party > 0 && "animate-drop")}>
            <Mascot size={128} motion="wiggle" />
          </span>
        </button>
        <Gear size={74} tone="secondary" motion="spin" className="absolute left-[47%] top-10 z-20 hidden lg:block" />
        <Flower size={58} tone="primary" className="absolute right-6 top-[27rem] z-20 hidden sm:max-lg:block" />
      </div>
    </Section>
  );
}
