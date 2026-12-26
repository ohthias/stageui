"use client";

import { BookOpen, Calculator, Route, Timer } from "lucide-react";
import { useState } from "react";
import { Button, DashboardBanner, EventCard, EventCardSkeleton, HeaderStat, LiveScoreboard, MatchTimer, MissionScorer, PageHeader, PageShell, ProjectCard, RankingTable, RubricLevelPicker, ScoreBar, SeasonCard, TimerControls, TimerDial, ToolCard, ToolFan, useToast, type LevelKey, type TaskValue, type Tool } from "@robostage/stageui";
import { DemoList, Narrow, Row, type Demo } from "./DemoList";
import { groupOf, type DemoKey } from "./names";
import { MISSION, RANKING } from "./shared";

const TOOLS: Tool[] = [
  { title: "Pontuador", description: "Some a mesa em segundos.", href: "#ToolFan", icon: Calculator, tone: "primary" },
  { title: "Cronômetro", description: "2:30 na tela cheia.", href: "#ToolFan", icon: Timer, tone: "accent" },
  { title: "Rotas", description: "Desenhe cada saída.", href: "#ToolFan", icon: Route, tone: "secondary" },
  { title: "Caderno", description: "Registro da equipe.", href: "#ToolFan", icon: BookOpen, tone: "success" },
];

function Scorer() {
  const [v, setV] = useState<TaskValue[]>([1, 2, null]);
  return <Narrow className="max-w-md pt-3"><MissionScorer mission={MISSION} values={v} onChange={(i, x) => setV((o) => o.map((y, j) => (j === i ? x : y)))} /></Narrow>;
}
function Bar() {
  const [t, setT] = useState(285);
  const { addToast } = useToast();
  return <ScoreBar className="flex-wrap" total={t} max={545} onReset={() => setT(0)} onSave={() => addToast("Round salvo (demonstração).", "success")} />;
}
function Dial() {
  const [run, setRun] = useState(false);
  return <div className="space-y-6"><Row><TimerDial totalTime={150} currentTime={run ? 72 : 150} label="Final" size={220} /></Row><TimerControls isRunning={run} onToggle={() => setRun((r) => !r)} onReset={() => setRun(false)} /></div>;
}
function Rubric() {
  const [l, setL] = useState<LevelKey | undefined>(3);
  return <RubricLevelPicker title="Explicação do design" descriptions={["Explicação mínima do robô", "Explicação parcial", "Explicação clara e completa"]} selected={l} onSelect={setL} />;
}
function Season() {
  const [s, setS] = useState("a");
  return <div className="grid gap-5 sm:grid-cols-2"><SeasonCard name="Fundo do mar" year="2025" image="/media/mesa.webp" selected={s === "a"} onSelect={() => setS("a")} /><SeasonCard name="Cidade viva" year="2026" tone="accent" selected={s === "b"} onSelect={() => setS("b")} /></div>;
}

const demos: Record<DemoKey<"plataforma">, Demo> = {
  MissionScorer: { about: "Marca a missão e soma na hora. Sim ou não, opções e quantidade.", code: `<MissionScorer mission={missao} values={valores} onChange={(i, v) => …} />`, el: Scorer },
  ScoreBar: { about: "Total fixo no rodapé do pontuador.", code: `<ScoreBar total={285} max={545} onReset={zerar} onSave={salvar} />`, el: Bar },
  MatchTimer: { about: "Cronômetro pronto, com os 2:30 da FLL.", code: `<MatchTimer seconds={150} label="Round FLL" />`, el: () => <MatchTimer /> },
  TimerDial: { about: "As peças do cronômetro, para montar o seu.", code: `<TimerDial totalTime={150} currentTime={72} label="Final" />
<TimerControls isRunning={on} onToggle={…} onReset={…} />`, el: Dial },
  RubricLevelPicker: { wide: true, about: "Nível de rubrica com a descrição de cada um.", code: `<RubricLevelPicker title="Explicação do design" descriptions={[…]} selected={nivel} onSelect={setNivel} />`, el: Rubric },
  LiveScoreboard: { wide: true, about: "Placar de telão.", code: `<LiveScoreboard round="Round 2" clock="1:12" left={…} right={…} />`, el: () => <LiveScoreboard round="Round 2" clock="1:12" left={{ team: "Equipe Alfa", score: 285, table: "Mesa A" }} right={{ team: "Mecatrônicos", score: 240, table: "Mesa B" }} /> },
  RankingTable: { wide: true, about: "Classificação pelo melhor round.", code: `<RankingTable title="Classificação" rows={[{ team: "Equipe Alfa", city: "Campinas", rounds: [240, 285, 260] }]} />`, el: () => <RankingTable title="Classificação" rows={RANKING} /> },
  EventCard: { wide: true, about: "Evento na agenda e o esqueleto dele.", code: `<EventCard event={{ title: "Regional", date: new Date(2027, 7, 14), location: "Campinas", modality: "FLL", teams: 32, status: "open" }} />`, el: () => <div className="grid gap-5 sm:grid-cols-2"><EventCard event={{ title: "Etapa regional", date: new Date(2027, 7, 14), location: "Campinas, SP", modality: "FLL", teams: 32, status: "open" }} /><EventCardSkeleton /></div> },
  SeasonCard: { about: "Escolha de temporada.", code: `<SeasonCard name="Fundo do mar" year="2025" selected onSelect={…} />`, el: Season },
  DashboardBanner: { wide: true, about: "Boas-vindas do painel, com números do dia.", code: `<DashboardBanner greeting="Bom dia" name="Ana" phrase="…" stats={[…]} />`, el: () => <DashboardBanner greeting="Bom dia" name="Ana" phrase="O próximo treino é às 15h." date="Sexta, 12 de março" stats={[{ label: "Média", value: 285 }, { label: "Tarefas", value: 4 }]} action={<Button>Novo treino</Button>} /> },
  ToolFan: { wide: true, about: "Atalhos abertos em leque.", code: `<ToolFan tools={ferramentas} />`, el: () => <ToolFan tools={TOOLS} /> },
  ToolCard: { about: "Um atalho sozinho.", code: `<ToolCard tool={{ title: "Pontuador", href: "/pontuador", icon: Calculator, tone: "primary", description: "…" }} />`, el: () => <Narrow><ToolCard tool={{ ...TOOLS[0], href: "#ToolCard" }} /></Narrow> },
  ProjectCard: { about: "Projeto recente e seu andamento.", code: `<ProjectCard title="Bitzinho v4" kind="Robô" progress={60} members={["Ana", "Beto"]} />`, el: () => <Narrow><ProjectCard title="Bitzinho v4" kind="Robô" updated="há 2 h" progress={60} progressLabel="Montagem" members={["Ana", "Beto", "Caio"]} tone="secondary" /></Narrow> },
  PageHeader: { wide: true, about: "Cabeçalho de tela interna.", code: `<PageShell width="lg">
  <PageHeader title="Testes" highlight="do robô" actions={<Button>Novo</Button>}>
    <HeaderStat label="Execuções" value={18} />
  </PageHeader>
</PageShell>`, el: () => <PageShell width="lg"><PageHeader title="Testes" highlight="do robô" description="Compare versões antes de mudar a rota." actions={<Button>Novo teste</Button>}><HeaderStat label="Execuções" value={18} /></PageHeader></PageShell> },
};

export default function Plataforma() {
  return <DemoList rows={groupOf("plataforma")!.items} demos={demos} />;
}
