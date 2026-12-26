"use client";

import { MousePointer2, Play, Redo2, Route, Save, Undo2 } from "lucide-react";
import { useState } from "react";
import { Button, ChecklistCard, DashboardBanner, DataTable, EventCard, GoalCard, IconButton, KeyValue, LiveScoreboard, MatchCard, MatchTimer, MissionScorer, NewsCard, Panel, PropertyRow, QuoteCard, RankingTable, ScoreBar, Segmented, StageImage, Tabs, TaskCard, ToolButton, ToolInput, ToolScope, Toolbar, ToolbarDivider, ToolbarSpacer, confetti, scoreTask, useToast, type Mission, type TaskValue } from "@robostage/stageui";
import { MISSION, RANKING, RUNS } from "../catalog/shared";

const SECOND: Mission = { id: "M07", name: "Ponte móvel", mission: "A ponte está abaixada?", type: ["switch"], points: 20, "sub-mission": [{ submission: "Quantos carros passaram?", type: ["range", 0, 3], points: 10 }] };
const total = (m: Mission, v: TaskValue[]) => scoreTask(m, v[0]) + (m["sub-mission"] ?? []).reduce((s, t, i) => s + scoreTask(t, v[i + 1]), 0);

function Tournament() {
  return (
    <div className="space-y-6">
      <LiveScoreboard round="Round 2" clock="1:12" left={{ team: "Equipe Alfa", score: 285, table: "Mesa A" }} right={{ team: "Mecatrônicos", score: 240, table: "Mesa B" }} />
      <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <div className="min-w-0"><RankingTable title="Classificação" rows={RANKING} /></div>
        <div className="space-y-5">
          <MatchCard round="Round 3" table="Mesa A" time="14:40" status="soon" home={{ team: "Garra Norte" }} away={{ team: "Circuito 7" }} />
          <MatchCard round="Round 1" table="Mesa B" time="14:00" status="done" home={{ team: "Circuito 7", score: 245 }} away={{ team: "Garra Norte", score: 255 }} />
        </div>
      </div>
    </div>
  );
}
function Scorer() {
  const [a, setA] = useState<TaskValue[]>([1, 2, null]);
  const [b, setB] = useState<TaskValue[]>([null, null]);
  const { addToast } = useToast();
  const sum = total(MISSION, a) + total(SECOND, b);
  const put = (set: typeof setA) => (i: number, v: TaskValue) => set((o) => o.map((x, j) => (j === i ? v : x)));
  return (
    <div className="grid items-start gap-8 lg:grid-cols-[1.7fr_1fr]">
      <div className="min-w-0 space-y-6">
        <div className="grid items-start gap-6 pr-3 pt-3 md:grid-cols-2">
          <MissionScorer mission={MISSION} values={a} onChange={put(setA)} />
          <MissionScorer mission={SECOND} values={b} onChange={put(setB)} />
        </div>
        <ScoreBar
          className="flex-wrap"
          total={sum}
          max={140}
          onReset={() => { setA([null, null, null]); setB([null, null]); }}
          onSave={() => { confetti(undefined, 60); addToast(`Round com ${sum} pontos (demonstração).`, "success"); }}
        />
      </div>
      <MatchTimer />
    </div>
  );
}
function TeamPanel() {
  const [items, setItems] = useState([{ id: "1", label: "Bateria cheia", done: true }, { id: "2", label: "Anexos na caixa" }, { id: "3", label: "Programa 3 selecionado" }]);
  const [done, setDone] = useState(false);
  return (
    <div className="space-y-6">
      <DashboardBanner greeting="Bom dia" name="Ana" phrase="O próximo treino é às 15h." date="Sexta, 12 de março" stats={[{ label: "Média", value: 285 }, { label: "Tarefas", value: 4 }]} />
      <div className="grid items-start gap-6 md:grid-cols-2 lg:grid-cols-3">
        <ChecklistCard title="Antes do round" items={items} onChange={(v) => setItems(v as typeof items)} />
        <div className="space-y-4">
          <TaskCard title="Refazer o cabo do sensor" priority="alta" assignees={["Ana", "Beto"]} due="amanhã" subtasks={[1, 3]} done={done} onToggleDone={() => setDone((d) => !d)} />
          <TaskCard title="Imprimir suporte da garra" priority="média" assignees={["Caio"]} due="sexta" tags={["Mecânica"]} />
        </div>
        <GoalCard title="Média do time" value={285} max={350} unit="pts" deadline="o regional" />
      </div>
    </div>
  );
}
function Portal() {
  return (
    <div className="space-y-6">
      <NewsCard layout="featured" title="Final fica para a última mesa" excerpt="Três pontos separaram o primeiro do segundo lugar." image="/media/podio.webp" kind="evento" date="12 mar" readingTime="3 min" href="#aplicacoes" />
      <div className="grid items-start gap-6 md:grid-cols-3">
        <EventCard event={{ title: "Etapa regional", date: new Date(2027, 7, 14), location: "Campinas, SP", modality: "FLL", teams: 32, status: "open" }} />
        <QuoteCard quote="Treino bom é o que dá para repetir." author="Bit" role="Mascote" tone="accent" />
        <StageImage src="/media/mesa.webp" alt="Ilustração de uma mesa de competição vista de cima" frame="polaroid" tape tilt={2} ratio="4/3" caption="Mesa de treino" />
      </div>
    </div>
  );
}
function Editor() {
  const [mode, setMode] = useState("editar");
  const [sel, setSel] = useState("2");
  const run = RUNS.find((r) => r.id === sel)!;
  return (
    <ToolScope className="overflow-hidden rounded-lg border border-base-300 bg-base-100">
      <Toolbar>
        <IconButton label="Desfazer" icon={<Undo2 />} />
        <IconButton label="Refazer" icon={<Redo2 />} />
        <ToolbarDivider />
        <IconButton label="Selecionar" icon={<MousePointer2 />} />
        <IconButton label="Desenhar rota" icon={<Route />} active />
        <Segmented label="Modo" value={mode} onChange={setMode} options={[{ value: "editar", label: "Editar" }, { value: "simular", label: "Simular" }]} />
        <ToolbarSpacer />
        <ToolButton icon={<Play />}>Rodar</ToolButton>
        <ToolButton variant="primary" icon={<Save />}>Salvar</ToolButton>
      </Toolbar>
      <div className="grid gap-4 p-4 lg:grid-cols-[1.4fr_1fr]">
        <div className="min-w-0 space-y-4">
          <StageImage src="/media/mesa.webp" alt="Ilustração da mesa com a rota do robô" effect="none" ratio="16/9" />
          <DataTable rows={RUNS} rowKey={(r) => r.id} selectedKey={sel} onRowClick={(r) => setSel(r.id)} columns={[{ key: "saida", header: "Saída", sortValue: (r) => r.saida }, { key: "tempo", header: "Tempo (s)", align: "right", sortValue: (r) => r.tempo }, { key: "pontos", header: "Pontos", align: "right", sortValue: (r) => r.pontos }]} />
        </div>
        <Panel title={run.saida}>
          <div key={sel} className="space-y-3">
            <PropertyRow label="Velocidade"><ToolInput defaultValue={60} suffix="%" aria-label="Velocidade" /></PropertyRow>
            <PropertyRow label="Giro"><ToolInput defaultValue={90} suffix="°" aria-label="Giro" /></PropertyRow>
            <KeyValue items={[{ label: "Tempo", value: `${run.tempo} s` }, { label: "Pontos", value: run.pontos }]} />
          </div>
        </Panel>
      </div>
    </ToolScope>
  );
}

const APPS = [
  { value: "torneio", label: "Dia de torneio", about: "Placar no telão, classificação e próximas partidas.", el: Tournament },
  { value: "pontuador", label: "Pontuador", about: "Marque as missões, solte o cronômetro e salve o round.", el: Scorer },
  { value: "equipe", label: "Painel da equipe", about: "Tarefas, metas e a lista antes de cada round.", el: TeamPanel },
  { value: "portal", label: "Portal", about: "Notícias, agenda e fotos coladas com fita.", el: Portal },
  { value: "editor", label: "Editor", about: "O kit ferramenta, denso e liso, para trabalhar horas.", el: Editor },
];

export function Applications() {
  const [tab, setTab] = useState("torneio");
  const { el: El, about } = APPS.find((a) => a.value === tab)!;
  return (
    <>
      <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end">
        <h2 className="stage-display text-4xl sm:text-6xl">Uma biblioteca, cinco telas bem diferentes.</h2>
        <p className="max-w-md text-lg leading-8 text-base-content/75" aria-live="polite">{about}</p>
      </div>
      <div className="no-scrollbar -mx-6 mt-8 overflow-x-auto px-6 pb-3">
        <Tabs className="w-max" label="Aplicação" value={tab} onChange={setTab} tabs={APPS.map(({ value, label }) => ({ value, label }))} />
      </div>
      <div className="stage-paper stage-ink-strong stage-shadow-lg mt-4 rounded-tl-[2.5rem] rounded-br-[2.5rem] bg-base-200 p-4 sm:p-8">
        <div key={tab} className="site-swap"><El /></div>
      </div>
    </>
  );
}
