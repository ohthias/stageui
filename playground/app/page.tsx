import {
  AwardCard,
  ButtonLink,
  Callout,
  Chip,
  COVER_PATTERNS,
  COVER_TONES,
  CoverArt,
  DocBanner,
  EDGES,
  Gear,
  Marquee,
  Mascot,
  MatchCard,
  Section,
  SectionEdge,
  SectionTitle,
  Starburst,
  StatCard,
  StatusBadge,
  StickerTag,
  TestCover,
  cn,
  textureClass,
  type EdgeVariant,
  type Texture,
} from "@robostage/stageui";
import { Trophy } from "lucide-react";
import pkg from "../../package.json";
import { Actions, CoverDemo, FormDemo, PerfSwitch, ToolDemo, TopBar } from "./demos";

const NAV = [
  ["texturas", "Texturas"],
  ["bordas", "Bordas"],
  ["capas", "Capas"],
  ["acoes", "Ações"],
  ["formularios", "Formulários"],
  ["cards", "Cards"],
  ["ferramenta", "Kit ferramenta"],
] as const;

const SURFACES = [
  ["bg-base-100 text-base-content", "base-100"],
  ["bg-accent text-accent-content", "accent"],
  ["bg-primary text-primary-content", "primary"],
  ["bg-secondary text-secondary-content", "secondary"],
  ["stage-night", "night"],
] as const;

const TEXTURES: [Exclude<Texture, "none">, string][] = [
  ["noise", "Grão de impressão"],
  ["paper", "Papel de algodão"],
  ["both", "Papel + grão"],
  ["crumpled", "Papel amassado"],
];

const EDGE_COLORS = ["var(--color-accent)", "var(--color-primary)", "var(--color-secondary)", "var(--stage-night)"];

export default function Page() {
  return (
    <>
      <TopBar nav={NAV} version={pkg.version} />
      <main id="conteudo">
        <Section tone="accent" texture="crumpled" edgeBottom="torn" innerClassName="py-16 sm:py-24">
          <div className="mx-auto grid max-w-6xl items-center gap-10 sm:grid-cols-[1fr_auto]">
            <div>
              <StickerTag tone="primary">v{pkg.version}</StickerTag>
              <h1 className="stage-display mt-5 text-6xl text-[oklch(20%_0.015_60)] sm:text-8xl">Stage UI</h1>
              <p className="mt-5 max-w-xl text-lg font-medium">Papel, recorte e sombra dura: os componentes do RoboStage, para usar em qualquer projeto Next.js.</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <ButtonLink href="#cards">Ver componentes</ButtonLink>
              </div>
            </div>
            <div className="hidden items-end gap-4 sm:flex">
              <Starburst className="size-28" />
              <Mascot className="size-36" />
            </div>
          </div>
        </Section>

        <Section id="texturas" innerClassName="pt-28">
          <div className="mx-auto max-w-6xl">
            <SectionTitle kicker="Superfícies" title="Texturas em" highlight="qualquer cor" />
            <PerfSwitch />
            <div className="mt-8 space-y-8">
              {TEXTURES.map(([texture, name]) => (
                <div key={texture}>
                  <p className="mb-2 text-sm font-semibold">
                    {name} <code className="ml-1 text-xs opacity-60">texture=&quot;{texture}&quot;</code>
                  </p>
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
                    {SURFACES.map(([cls, label]) => (
                      <div key={label} className={cn(cls, textureClass[texture], "h-32 border border-base-300 p-3 font-mono text-xs")}>
                        {label}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Section>

        <Section id="bordas" tone="muted" edgeTop="torn">
          <div className="mx-auto max-w-6xl">
            <SectionTitle kicker="Seções" title="Bordas de" highlight="uma família só" highlightTone="secondary" />
            <div className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2">
              {(Object.keys(EDGES) as EdgeVariant[]).map((variant, i) => {
                const color = EDGE_COLORS[i % EDGE_COLORS.length];
                return (
                  <div key={variant}>
                    <code className="mb-2 block text-xs">{variant}</code>
                    <SectionEdge variant={variant} color={color} />
                    <div className="stage-texture -mt-px h-8" style={{ background: color }} />
                    <SectionEdge variant={variant} color={color} direction="down" className="-mt-px" />
                  </div>
                );
              })}
            </div>
          </div>
        </Section>

        <Section id="capas">
          <div className="mx-auto max-w-6xl">
            <SectionTitle kicker="Capas" title="Doze desenhos," highlight="seis paletas" highlightTone="accent" />
            <div className="mt-10 grid grid-cols-3 gap-3 sm:grid-cols-6">
              {COVER_PATTERNS.flatMap((pattern) =>
                COVER_TONES.map((tone) => (
                  <div key={pattern + tone} title={`${pattern} · ${tone}`} className="aspect-video overflow-hidden rounded-lg">
                    <CoverArt pattern={pattern} tone={tone} seed={pattern + tone} />
                  </div>
                )),
              )}
            </div>
            <div className="mt-12 grid gap-8 lg:grid-cols-2">
              <CoverDemo />
              <div className="space-y-6">
                <TestCover code="T-014" title="Saída 2 · garra v2" robot="Bitzinho" runs={18} best={85} />
                <DocBanner title="Reunião 14" breadcrumb={["Equipe", "Caderno"]} height="h-32" />
              </div>
            </div>
          </div>
        </Section>

        <Marquee className="bg-primary py-3 text-lg font-black uppercase italic text-primary-content" items={["Texturas", "Bordas", "Capas", "Cards", "Modais", "Avisos"]} />

        <Section id="acoes">
          <div className="mx-auto max-w-6xl">
            <SectionTitle kicker="Interação" title="Botões, modais e" highlight="avisos" />
            <Actions />
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <StatusBadge status="live" />
              <StatusBadge status="soon" />
              <StatusBadge status="done" />
              <Chip>FLL</Chip>
              <Chip active>OBR</Chip>
              <Chip soon>FTC</Chip>
              <StickerTag tone="accent">Novo</StickerTag>
            </div>
          </div>
        </Section>

        <Section id="formularios" tone="muted" edgeTop="wave" edgeBottom="wave">
          <div className="mx-auto max-w-6xl">
            <SectionTitle kicker="Entrada" title="Formulários" highlight="sem susto" highlightTone="secondary" />
            <FormDemo />
          </div>
        </Section>

        <Section id="cards">
          <div className="mx-auto max-w-6xl">
            <SectionTitle kicker="Plataforma" title="Cards com" highlight="assunto" />
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              <StatCard label="Média da equipe" value={285} unit="pts" delta={12} trend={[180, 210, 205, 240, 262, 285]} />
              <MatchCard round="Round 2" table="Mesa A" time="14:20" status="live" home={{ team: "Equipe Alfa", score: 285 }} away={{ team: "Mecatrônicos", score: 240 }} />
              <AwardCard icon={<Trophy />} title="Dez rounds seguidos" description="Treine dez dias sem falhar." progress={[7, 10]} unlocked={false} />
            </div>
            <Callout type="tip" title="Uma ou duas por página" className="mt-8">
              Stickers, sombra dura e papel amassado são acento. Em tela de trabalho, use o kit ferramenta.
            </Callout>
          </div>
        </Section>

        <Section id="ferramenta" tone="night" edgeTop="gear" innerClassName="relative overflow-hidden">
          <Gear className="absolute -right-10 top-10 size-40" />
          <div className="mx-auto max-w-6xl">
            <h2 className="stage-display text-4xl sm:text-5xl">Kit ferramenta</h2>
            <p className="mt-3 max-w-xl opacity-75">Denso e sem textura, para editores, tabelas e painéis.</p>
            <ToolDemo />
          </div>
        </Section>
      </main>
    </>
  );
}
