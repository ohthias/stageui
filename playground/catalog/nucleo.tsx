"use client";

import { ArrowRight, Bot, Plus, Trophy } from "lucide-react";
import { useState } from "react";
import { Button, ButtonLink, Card, CardHeader, Chip, DisplayHeading, Kicker, PanelSection, SectionTitle, StatBlock, StatusBadge, StickerTag } from "@robostage/stageui";
import { DemoList, Narrow, Row, type Demo } from "./DemoList";
import { groupOf, type DemoKey } from "./names";

function Chips() {
  const [on, setOn] = useState("FLL");
  return (
    <Row>
      {["FLL", "OBR", "FTC"].map((l) => (
        <Chip key={l} active={on === l} onClick={() => setOn(l)}>
          {l}
        </Chip>
      ))}
      <Chip soon>WRO</Chip>
    </Row>
  );
}

const demos: Record<DemoKey<"nucleo">, Demo> = {
  Button: {
    about: "Canto recortado e sombra dura. Sobe no hover e afunda no clique.",
    code: `<Button>Salvar round</Button>
<Button tone="secondary" iconLeft={<Plus />}>Nova equipe</Button>
<Button tone="outline">Cancelar</Button>
<Button loading>Enviando</Button>`,
    el: () => (
      <Row>
        <Button>Salvar round</Button>
        <Button tone="secondary" iconLeft={<Plus size={18} />}>Nova equipe</Button>
        <Button tone="accent">Destacar</Button>
        <Button tone="ink">Publicar</Button>
        <Button tone="outline">Cancelar</Button>
        <Button tone="ghost">Pular</Button>
        <Button loading>Enviando</Button>
        <Button shape="square" aria-label="Adicionar"><Plus size={18} /></Button>
      </Row>
    ),
  },
  ButtonLink: {
    about: "O mesmo botão, como link do Next. O ícone vira spinner enquanto a página carrega.",
    code: `<ButtonLink href="/eventos" iconRight={<ArrowRight />}>Ver eventos</ButtonLink>`,
    el: () => (
      <Row>
        <ButtonLink href="/componentes" iconRight={<ArrowRight size={18} />}>Ver componentes</ButtonLink>
        <ButtonLink href="/" tone="accent" tilt={-2}>Página inicial</ButtonLink>
      </Row>
    ),
  },
  StickerTag: {
    about: "Etiqueta colada, com inclinação opcional.",
    code: `<StickerTag tone="accent" rotate={-3}>Novo</StickerTag>`,
    el: () => (
      <Row>
        <StickerTag tone="accent" rotate={-3}>Novo</StickerTag>
        <StickerTag tone="primary" size="lg">Temporada aberta</StickerTag>
        <StickerTag tone="secondary" rotate={4}>Grátis</StickerTag>
        <StickerTag>Papel</StickerTag>
      </Row>
    ),
  },
  StatusBadge: {
    about: "Estado de evento, partida ou projeto.",
    code: `<StatusBadge status="live" />
<StatusBadge status="open">Vagas abertas</StatusBadge>`,
    el: () => (
      <Row>
        {(["live", "open", "soon", "draft", "done", "closed"] as const).map((s) => (
          <StatusBadge key={s} status={s} />
        ))}
      </Row>
    ),
  },
  Chip: { about: "Marca simples ou filtro, quando recebe onClick.", code: `<Chip active={liga === "FLL"} onClick={() => setLiga("FLL")}>FLL</Chip>`, el: Chips },
  Card: {
    about: "Superfície de papel. O destaque ganha sombra de 8 px.",
    code: `<Card featured corner texture="crumpled">…</Card>
<Card interactive>…</Card>`,
    el: () => (
      <div className="grid gap-6 sm:grid-cols-2">
        <Card featured corner texture="crumpled"><p className="text-lg font-black">Destaque</p><p className="mt-1 text-sm">Papel amassado e sombra dura.</p></Card>
        <Card interactive><p className="text-lg font-black">Interativo</p><p className="mt-1 text-sm">Passe o mouse para ver.</p></Card>
      </div>
    ),
  },
  CardHeader: {
    about: "Título, apoio, ícone e ação do card.",
    code: `<Card>
  <CardHeader title="Equipe Alfa" subtitle="8 pessoas" icon={<Bot />} action={<Button size="sm">Abrir</Button>} />
</Card>`,
    el: () => (
      <Narrow>
        <Card><CardHeader title="Equipe Alfa" subtitle="8 pessoas" icon={<Bot size={20} />} iconTone="secondary" action={<Button size="sm">Abrir</Button>} /></Card>
      </Narrow>
    ),
  },
  PanelSection: {
    about: "Bloco com título e ação, para agrupar dentro de uma tela.",
    code: `<PanelSection title="Próximos rounds" action={<Button size="xs">Ver todos</Button>}>…</PanelSection>`,
    el: () => (
      <Narrow>
        <PanelSection title="Próximos rounds" action={<Button size="xs" tone="outline">Ver todos</Button>}>
          <p className="text-sm">Round 2 às 14:20, mesa A.</p>
        </PanelSection>
      </Narrow>
    ),
  },
  DisplayHeading: {
    about: "Título grande com um trecho em bloco colorido.",
    code: `<DisplayHeading highlight="na mesa" highlightTone="secondary">Decide-se</DisplayHeading>`,
    el: () => <DisplayHeading as="h3" highlight="na mesa" highlightTone="secondary">Decide-se</DisplayHeading>,
  },
  SectionTitle: {
    about: "Abertura de seção com texto de apoio.",
    code: `<SectionTitle kicker="Agenda" title="Torneios" highlight="perto de você" description="Filtre por estado e liga." />`,
    el: () => <SectionTitle kicker="Agenda" title="Torneios" highlight="perto de você" description="Filtre por estado e liga." />,
  },
  Kicker: { about: "Linha curta acima de um título.", code: `<Kicker>Temporada</Kicker>`, el: () => <Row><Kicker>Temporada</Kicker></Row> },
  StatBlock: {
    about: "Número grande com legenda.",
    code: `<StatBlock value="285" label="pontos" tone="primary" />`,
    el: () => (
      <Row className="gap-12">
        <StatBlock value="285" label="pontos" tone="primary" />
        <StatBlock value="2:30" label="por round" />
        <StatBlock value={<Trophy size={44} />} label="recorde" tone="accent" />
      </Row>
    ),
  },
};

export default function Nucleo() {
  return <DemoList rows={groupOf("nucleo")!.items} demos={demos} />;
}
