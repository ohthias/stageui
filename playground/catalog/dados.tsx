"use client";

import { useState } from "react";
import { Accordion, AvatarStack, Button, ChunkyProgress, EmptyState, ProgressRing, SkeletonBlock, Tabs, TeamAvatar } from "@robostage/stageui";
import Loader from "@robostage/stageui/core/Loader";
import { DemoList, Narrow, Row, type Demo } from "./DemoList";
import { groupOf, type DemoKey } from "./names";

function TabsDemo() {
  const [v, setV] = useState("a");
  return (
    <Narrow>
      <Tabs label="Dia" value={v} onChange={setV} tabs={[{ value: "a", label: "Sexta" }, { value: "b", label: "Sábado" }, { value: "c", label: "Domingo" }]} />
      <p className="text-sm">{{ a: "Montagem e vistoria.", b: "Rounds classificatórios.", c: "Finais e premiação." }[v]}</p>
    </Narrow>
  );
}
function Progress() {
  const [v, setV] = useState(60);
  return (
    <Narrow>
      <ChunkyProgress value={v} label="Montagem" showValue />
      <ChunkyProgress value={30} tone="accent" label="Programação" showValue />
      <Button size="sm" tone="outline" onClick={() => setV((x) => (x >= 100 ? 0 : x + 20))}>Avançar</Button>
    </Narrow>
  );
}

const demos: Record<DemoKey<"dados">, Demo> = {
  TeamAvatar: {
    about: "Foto ou iniciais, com cor por equipe.",
    code: `<TeamAvatar name="Equipe Alfa" size={56} tone="primary" />`,
    el: () => <Row><TeamAvatar name="Equipe Alfa" size={64} tone="primary" /><TeamAvatar name="Mecatrônicos" size={64} tone="secondary" /><TeamAvatar name="Garra Norte" size={64} tone="accent" /></Row>,
  },
  AvatarStack: { about: "Várias pessoas em pouco espaço.", code: `<AvatarStack names={["Ana", "Beto", "Caio", "Duda", "Eva"]} max={4} />`, el: () => <Row><AvatarStack names={["Ana", "Beto", "Caio", "Duda", "Eva"]} max={4} size={44} /></Row> },
  ChunkyProgress: { about: "Barra grossa, fácil de ler de longe.", code: `<ChunkyProgress value={60} label="Montagem" showValue />`, el: Progress },
  ProgressRing: { about: "Progresso em anel.", code: `<ProgressRing value={7} max={10} label="7/10" tone="success" />`, el: () => <Row><ProgressRing value={7} max={10} size={110} label="7/10" tone="success" /><ProgressRing value={42} size={110} label="42%" tone="primary" /></Row> },
  Tabs: { about: "Troca de conteúdo, com setas do teclado.", code: `<Tabs label="Dia" value={dia} onChange={setDia} tabs={[{ value: "sex", label: "Sexta" }, …]} />`, el: TabsDemo },
  Accordion: {
    about: "Perguntas e respostas que abrem no lugar.",
    code: `<Accordion items={[{ title: "Quantas pessoas por equipe?", content: "…" }]} />`,
    el: () => <Accordion items={[{ title: "Posso trocar de mesa?", content: "Sim, até o início do round." }, { title: "O que levar?", content: "Robô, carregador e credencial." }]} />,
  },
  EmptyState: { about: "Tela vazia com um próximo passo.", code: `<EmptyState title="Nenhum teste ainda" description="…" action={<Button>Novo teste</Button>} />`, el: () => <EmptyState title="Nenhum teste ainda" description="Registre a primeira execução do robô." action={<Button>Novo teste</Button>} /> },
  SkeletonBlock: { about: "Marca o lugar enquanto os dados chegam.", code: `<SkeletonBlock className="h-24" />`, el: () => <Narrow><SkeletonBlock className="h-24" /><SkeletonBlock className="h-5 w-2/3" /></Narrow> },
  Loader: { about: "Dois arcos girando. Importe pelo arquivo.", code: `import Loader from "@robostage/stageui/core/Loader";`, el: Loader },
  StageLoader: {
    wide: true,
    flush: true,
    about: "Tela inteira de carregamento, só com CSS. Feita para o loading.tsx do Next.",
    code: `// app/loading.tsx
export default function Loading() {
  return <StageLoader title="Abrindo" messages={["Ligando motores…", "Quase lá…", "Pronto!"]} />;
}`,
    el: () => <iframe src="/quadro/carregando" title="StageLoader em tela cheia" loading="lazy" className="h-[34rem] w-full" />,
  },
};

export default function Dados() {
  return <DemoList rows={groupOf("dados")!.items} demos={demos} />;
}
