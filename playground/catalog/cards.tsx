"use client";

import { Route, Star, Trophy, Wrench, Zap } from "lucide-react";
import { useState } from "react";
import { ActionCard, ActivityCard, AwardCard, ChecklistCard, CountdownCard, CredentialCard, DocCard, FeatureCard, FlipCard, GoalCard, MatchCard, MemberCard, MissionCard, NewsCard, QuoteCard, RobotCard, RunCompareCard, StatCard, TaskCard, TeamCard } from "@robostage/stageui";
import { DemoList, Narrow, Row, type Demo } from "./DemoList";
import { groupOf, type DemoKey } from "./names";

function Checklist() {
  const [items, setItems] = useState([{ id: "1", label: "Bateria cheia", done: true }, { id: "2", label: "Anexos na caixa", hint: "Garra, pá e ímã" }, { id: "3", label: "Programa 3 selecionado" }]);
  return <Narrow><ChecklistCard title="Antes do round" items={items} onChange={(v) => setItems(v as typeof items)} /></Narrow>;
}
function Task() {
  const [done, setDone] = useState(false);
  return <Narrow><TaskCard title="Refazer o cabo do sensor" priority="alta" assignees={["Ana", "Beto"]} due="amanhã" tags={["Elétrica"]} subtasks={[1, 3]} done={done} onToggleDone={() => setDone((d) => !d)} /></Narrow>;
}

const demos: Record<DemoKey<"cards">, Demo> = {
  FeatureCard: { about: "Apresenta uma ferramenta, com link no card todo.", code: `<FeatureCard title="Rotas" category="Estratégia" description="…" icon={<Route />} href="/rotas" />`, el: () => <Narrow><FeatureCard title="Rotas" category="Estratégia" description="Desenhe a saída e veja o tempo previsto." icon={<Route />} href="#FeatureCard" /></Narrow> },
  StatCard: { about: "Número, variação e tendência.", code: `<StatCard label="Média" value={285} unit="pts" delta={12} trend={[180, 210, 240, 285]} />`, el: () => <Narrow><StatCard label="Média da equipe" value={285} unit="pts" delta={12} trend={[180, 210, 205, 240, 262, 285]} /></Narrow> },
  TeamCard: { about: "Cartão de visita da equipe.", code: `<TeamCard name="Equipe Alfa" number="1024" city="Campinas" tags={["FLL"]} />`, el: () => <Narrow><TeamCard name="Equipe Alfa" number="1024" city="Campinas, SP" tags={["FLL", "OBR"]} stats={[{ label: "Média", value: 285 }, { label: "Rounds", value: 18 }]} members={8} /></Narrow> },
  DocCard: { about: "Arquivo ou manual, por tipo.", code: `<DocCard title="Manual do jogo" kind="pdf" meta="32 páginas" href="/manual.pdf" />`, el: () => <Narrow><DocCard title="Manual do jogo" kind="pdf" meta="32 páginas" href="#DocCard" isNew /></Narrow> },
  QuoteCard: { about: "Depoimento em papel, levemente torto.", code: `<QuoteCard quote="…" author="Bit" tilt={-2} />`, el: () => <Narrow><QuoteCard quote="Treino bom é o que dá para repetir." author="Bit" role="Mascote" tone="accent" tilt={-2} /></Narrow> },
  ChecklistCard: { about: "Lista que conta o que já foi feito.", code: `<ChecklistCard title="Antes do round" items={itens} onChange={setItens} />`, el: Checklist },
  MatchCard: { about: "Partida marcada, ao vivo ou encerrada.", code: `<MatchCard round="Round 2" table="Mesa A" time="14:20" status="live" home={{ team: "Alfa", score: 285 }} away={…} />`, el: () => <Narrow><MatchCard round="Round 2" table="Mesa A" time="14:20" status="live" home={{ team: "Equipe Alfa", score: 285 }} away={{ team: "Mecatrônicos", score: 240 }} /></Narrow> },
  CountdownCard: { about: "Contagem regressiva para uma data.", code: `<CountdownCard title="Etapa regional" date="2027-08-14T09:00:00-03:00" location="Campinas" />`, el: () => <Narrow><CountdownCard title="Etapa regional" date="2027-08-14T09:00:00-03:00" location="Campinas, SP" /></Narrow> },
  AwardCard: { about: "Conquista aberta ou em andamento.", code: `<AwardCard icon={<Trophy />} title="Dez seguidos" progress={[7, 10]} unlocked={false} />`, el: () => <div className="grid gap-5 sm:grid-cols-2"><AwardCard icon={<Trophy />} title="Dez seguidos" description="Treine dez dias sem falhar." progress={[7, 10]} unlocked={false} /><AwardCard icon={<Star />} title="Mesa limpa" description="Round sem penalidade." tone="accent" unlocked date="12 mar" /></div> },
  RobotCard: { about: "Ficha técnica do robô.", code: `<RobotCard name="Bitzinho" version="v4" image="/robo.webp" specs={[…]} accuracy={92} />`, el: () => <Narrow><RobotCard name="Bitzinho" version="v4" image="/media/robo.webp" specs={[{ label: "Peso", value: "1,2 kg" }, { label: "Motores", value: 4 }]} accuracy={92} tags={["Sensor de distância"]} /></Narrow> },
  MemberCard: { about: "Pessoa da equipe, função e habilidades.", code: `<MemberCard name="Ana Souza" role="Mecânica" skills={["Chassi"]} />`, el: () => <Narrow><MemberCard name="Ana Souza" role="Mecânica" roleTone="secondary" skills={["Chassi", "Anexos"]} since="2024" /></Narrow> },
  NewsCard: { wide: true, about: "Notícia em pé, deitada ou em destaque.", code: `<NewsCard layout="featured" title="…" image="/podio.webp" date="12 mar" href="/noticias/1" />`, el: () => <div className="grid items-start gap-6 md:grid-cols-2"><NewsCard title="Final fica para a última mesa" excerpt="Três pontos separaram o primeiro do segundo." image="/media/podio.webp" kind="evento" date="12 mar" readingTime="3 min" href="#NewsCard" /><NewsCard layout="horizontal" title="Como calibrar o sensor de cor" image="/media/mesa.webp" kind="tutorial" date="8 mar" readingTime="5 min" href="#NewsCard" /></div> },
  ActionCard: { about: "Convite para uma única ação.", code: `<ActionCard title="Monte sua equipe" action={{ label: "Começar", href: "/equipes" }} />`, el: () => <Narrow><ActionCard title="Monte sua equipe" description="Leva dois minutos." action={{ label: "Começar", href: "#ActionCard" }} tone="secondary" /></Narrow> },
  GoalCard: { about: "Meta com quanto falta.", code: `<GoalCard title="Média do time" value={285} max={350} unit="pts" />`, el: () => <Narrow><GoalCard title="Média do time" value={285} max={350} unit="pts" deadline="o regional" /></Narrow> },
  RunCompareCard: { about: "Antes e depois de uma mudança.", code: `<RunCompareCard title="Garra nova" before={{ label: "v1", score: 85 }} after={{ label: "v2", score: 120 }} />`, el: () => <Narrow><RunCompareCard title="Garra nova" before={{ label: "v1", score: 85, time: "31 s", success: 70 }} after={{ label: "v2", score: 120, time: "24 s", success: 90 }} /></Narrow> },
  ActivityCard: { about: "O que aconteceu por último.", code: `<ActivityCard items={[{ who: "Ana", action: "salvou", target: "Saída 2", time: "agora" }]} />`, el: () => <Narrow><ActivityCard items={[{ who: "Ana", action: "salvou", target: "Saída 2", time: "agora", icon: <Zap size={14} />, tone: "accent" }, { who: "Beto", action: "trocou o anexo de", target: "Bitzinho", time: "há 1 h", icon: <Wrench size={14} />, tone: "secondary" }]} /></Narrow> },
  TaskCard: { about: "Tarefa do quadro da equipe.", code: `<TaskCard title="Refazer o cabo" priority="alta" assignees={["Ana"]} due="amanhã" />`, el: Task },
  MissionCard: { about: "Missão, valor e dificuldade.", code: `<MissionCard code="M03" name="Resgate" points={30} difficulty={2} />`, el: () => <Narrow><MissionCard code="M03" name="Resgate" points={30} difficulty={2} time="18 s" image="/media/mesa.webp" tags={["Garra"]} /></Narrow> },
  CredentialCard: { about: "Crachá do evento. O padrão no canto é só enfeite.", code: `<CredentialCard name="Ana Souza" team="Equipe Alfa" role="Competidora" event="Regional" code="A-1024" />`, el: () => <Row><CredentialCard name="Ana Souza" team="Equipe Alfa" role="Competidora" event="Etapa regional" code="A-1024" /></Row> },
  FlipCard: { about: "Pergunta na frente, resposta no verso.", code: `<FlipCard front="Quanto dura um round?" back="2 minutos e 30 segundos" />`, el: () => <Narrow><FlipCard front="Quanto dura um round da FLL?" back="2 minutos e 30 segundos" /></Narrow> },
};

export default function Cards() {
  return <DemoList rows={groupOf("cards")!.items} demos={demos} />;
}
