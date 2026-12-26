# @robostage/stageui

Stage UI, a biblioteca de componentes do RoboStage. Usada no RoboStage e no ShowLive.

Next.js 16 · React 19 · Tailwind 4 · daisyUI 5

## O que ela é

A identidade visual do robostage.com.br, organizada em componentes:

- **Mesmos tokens do site.** `styles.css` traz os temas `lightScheme` / `darkScheme` com os valores
  do robostage.com.br.
- **Padrões da home viram regra:** Roboto black com `tracking-tight`, kicker mono `/ SEÇÃO`,
  destaque inclinado em -1° (`bg-primary` itálico), canto recortado (`rounded-tl` + `rounded-br`),
  sombra dura de 4px (CTAs) e de 8px (cards de destaque), borda `base-300` no resto.
- **Tempero da referência:** stickers SVG (flor, engrenagem, explosão, nuvem…), o mascote **Bit**,
  bordas de seção recortadas (festonada, onda, papel rasgado), faixas em marquee e o wordmark
  gigante no rodapé. Use de 1 a 3 por seção, como acento.

## Instalação

```bash
npm install @robostage/stageui framer-motion lucide-react   # Next.js e React você já tem
npm install -D tailwindcss @tailwindcss/postcss daisyui
```

No `globals.css`:

```css
@import "tailwindcss";
@import "@robostage/stageui/styles.css";

@plugin "daisyui" {
  themes: "lightScheme" --default, "darkScheme";
}

/* Só se usar o componente Prose: npm install @tailwindcss/typography */
@plugin "@tailwindcss/typography";
```

No `app/layout.tsx`:

```tsx
import { Roboto } from "next/font/google";
import { A11Y_BOOT_SCRIPT, PERF_BOOT_SCRIPT, ConfirmProvider, ToastProvider } from "@robostage/stageui";
import "./globals.css";

const roboto = Roboto({ variable: "--font-roboto", subsets: ["latin"] });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={roboto.variable} data-theme="lightScheme" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: A11Y_BOOT_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: PERF_BOOT_SCRIPT }} />
      </head>
      <body>
        <ToastProvider>
          <ConfirmProvider>{children}</ConfirmProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
```

O `styles.css` já diz ao Tailwind onde estão as classes dos componentes: não precisa de `@source`
nem de `transpilePackages`. Sem `next/font`, defina `--font-roboto` no `:root`.

## Imports

```tsx
import { Button, SectionTitle, MissionScorer } from "@robostage/stageui"; // quase tudo
import { FormDialog, Field } from "@robostage/stageui/core/FormDialog";   // por arquivo
```

Ficam só no caminho por arquivo, porque o nome repete o de outro componente ou o uso é pontual:
`core/FormDialog`, `core/StageLink`, `core/LinkPending`, `core/NavigationProgress`, `core/Loader`,
`core/RevealOnScroll`, `decor/BackgroundStars` e `tool/panel-kit`.

## Trocar uma cópia de `components/stage` pelo pacote

```bash
npm install @robostage/stageui
node node_modules/@robostage/stageui/scripts/migrate-imports.mjs . --dry   # mostra o que muda
node node_modules/@robostage/stageui/scripts/migrate-imports.mjs .
git rm -r components/stage
```

## Desenvolvimento

```bash
git clone https://github.com/RoboStage/stageui && cd stageui
npm ci
npm run dev        # vitrine em http://localhost:3000, lendo src/ direto
npm run check      # tipos, testes e build
```

```
src/            componentes: core, decor, layout, platform, covers, tool
styles.css      temas daisyUI, utilitários stage-*, texturas e animações
textures/       imagem do papel amassado (gerada por scripts/generate-crumpled.py)
playground/     site de apresentação e catálogo em Next.js; não vai para o npm
tests/          vitest
dist/           saída do build (não versionada)
```

- **Fronteira:** `src/` só importa de si mesma e das dependências do `package.json` (`tests/boundaries.test.ts`
  confere). O que depende de dados de um app mora no app, como o `LeagueLogo` do RoboStage.
- **Imports internos** são relativos e com extensão (`../lib.ts`, `./Tag.tsx`); o build troca por `.js`.
- **Componente novo:** arquivo na pasta do grupo, export em `src/index.ts` e um exemplo na vitrine.
- **`"use client"`** só em quem usa estado, efeito ou evento. O resto roda no servidor.
- O site do `playground/` fica sempre no modo completo, com texturas em qualquer aparelho. Nos apps, o `PERF_BOOT_SCRIPT` continua
  desligando as texturas em aparelhos fracos.
- **Catálogo do site:** componente novo entra em `playground/catalog/names.ts` e ganha uma demonstração no arquivo do grupo.
  `tests/playground-catalog.test.ts` falha se algum ficar de fora.

### Testar num app antes de publicar

```bash
npm pack                                   # gera robostage-stageui-<versão>.tgz
cd ../roboStage && npm install ../stageui/robostage-stageui-<versão>.tgz
```

### Publicar uma versão

1. Suba a `version` e escreva a entrada no `CHANGELOG.md`. Antes da 1.0, mudança que quebra sobe o número do
   meio (0.11 → 0.12).
2. `git tag v0.12.0 && git push origin v0.12.0`. O workflow `publish.yml` confere a versão, publica no npm e
   cria a release.

A primeira publicação é manual (`npm login && npm publish`) e liga o Trusted Publisher; o passo a passo está em
`COMO-MONTAR.md`.

## Componentes

| Grupo | Componentes |
|---|---|
| Núcleo | `Button`, `ButtonLink`, `StickerTag`, `StatusBadge`, `Chip`, `Card`, `CardHeader`, `PanelSection`, `DisplayHeading`, `SectionTitle`, `Kicker`, `StatBlock` |
| Formulário | `Field`, `Input`, `Textarea`, `Select`, `SwitchRow`, `PillChoice`, `Stepper` |
| Dados / feedback | `TeamAvatar`, `AvatarStack`, `ChunkyProgress`, `EmptyState`, `SkeletonBlock`, `Tabs`, `Accordion` |
| Animações | `Reveal`, `Stagger`, `CountUp`, `FlipNumber`, `Typewriter`, `TiltCard`, `Magnetic`, `Shake`, `ScrollProgress`, `Parallax`, `confetti()`, `useCelebrate()`, `useInView()`, `useReducedMotion()` |
| Modais | `ModalPanel`, `Modal`, `ConfirmModal`, `AlertModal`, `InputModal`, `ResultModal`, `StepsModal`, `Sheet`, `ConfirmProvider` + `useConfirm()`, `useDialogBehavior` |
| Avisos | `Toast`, `ToastProvider` + `useToast()` (`toast`, `addToast`, `promise`, `update`, `dismiss`), `TOAST_STYLES` |
| Tipografia e texto | `Heading`, `Text`, `Highlight`, `Code`, `Kbd`, `Prose`, `TextBlock`, `SplitText`, `Columns`, `IconList`, `Steps`, `PullQuote`, `Callout`, `FactList`, `Timeline`, `MediaText`, `ArticleHeader`, `TableOfContents`, `ArticleLayout` |
| Cards de informação | `FeatureCard` (o card do QuickBrick), `StatCard`, `TeamCard`, `DocCard`, `QuoteCard`, `ChecklistCard` |
| Mais cards | `MatchCard` (partida: soon/live/done), `CountdownCard`, `AwardCard` (conquista com progresso), `RobotCard`, `MemberCard`, `NewsCard` (featured/vertical/horizontal), `ActionCard`, `GoalCard` + `ProgressRing`, `RunCompareCard` (antes × depois), `ActivityCard`, `TaskCard` (quadro da equipe), `MissionCard`, `CredentialCard` (crachá), `FlipCard` (flashcard do FlashQA) |
| Mídia | `StageImage`, `Tape`, `MediaGrid` (bento · grid · scatter), `MediaHero`, `ImageGallery` (lightbox), `StageVideo`, `VideoEmbed` (YouTube/Vimeo leve), `MediaDropzone` (upload com prévia) |
| Kit ferramenta | `ToolScope`, `ToolButton`, `IconButton`, `Toolbar` (+ `Group`, `Divider`, `Spacer`), `Panel`, `ToolSection`, `ToolInput`, `ToolSelect`, `PropertyRow`, `Segmented`, `ToolSwitch`, `ToolTabs`, `ToolBadge`, `ListItem`, `ListGroup`, `InfoTile`, `PlainCard`, `InlineAlert`, `ToolEmpty`, `KeyValue`, `DataTable`, `ToolDialog` |
| Capas | `Cover`, `CoverArt`, `TestCover`, `DocBanner`, `CoverPicker`, `CoverSwatch`, `coverFromSeed()`, `COVER_PATTERNS` (12 padrões) |
| Decoração | `Starburst`, `Flower`, `Gear`, `Cloud`, `Blob`, `Sparkle`, `Bolt`, `Squiggle`, `Mascot`, `Marquee`, `AnimatedBackground` |
| Bordas de seção | `SectionEdge variant` e as 15 bordas: `ScallopEdge`, `WaveEdge`, `TornEdge`, `ZigzagEdge`, `PixelEdge`, `SlantEdge`, `CurveEdge`, `TicketEdge`, `CheckerEdge`, `GearEdge`, `StudsEdge`, `CircuitEdge`, `CloudEdge`, `DripEdge`, `BrushEdge` (registro em `EDGES`) |
| Layout | `Logo`, `Navbar`, `ThemeToggle`, `Section`, `Footer`, `Sidebar` |
| Plataforma | `MissionScorer` + `scoreTask`, `ScoreBar`, `TimerDial`, `TimerControls`, `MatchTimer`, `RubricLevelPicker`, `EventCard`, `EventCardSkeleton`, `SeasonCard`, `RankingTable`, `LiveScoreboard`, `DashboardBanner`, `ToolFan`, `ToolCard`, `ProjectCard` |

## O que cada um substitui

| Hoje | Na Stage UI | Observação |
|---|---|---|
| `components/ui/Logo.tsx` | `Logo` | Mesma API (`logoSize`, `redirectIndex`), agora com `next/link`. |
| `components/site/home/shared.tsx` → `SectionTitle` | `SectionTitle` | Mesma API e visual; aceita também `highlightTone`. |
| `components/site/home/shared.tsx` → `AnimatedBackground` | `AnimatedBackground` | Mesmo CSS (`rs-*`). |
| `components/ui/modal/BaseModal.tsx` | `Modal` | Mesma API (`open`, `onClose`, `title`, `description`, `size`, `footer`). |
| `components/ui/Accordion.tsx` | `Accordion` | Mesma API (`items: {title, content}`), com animação. |
| `app/context/ToastContext.tsx` | `ToastProvider` + `useToast()` | Mesmo `addToast(message, type, duration)`; ganha título, ação, `promise()`, pausa no hover e barra de tempo. |
| `components/ui/modal/ModalConfirm.tsx` | `ConfirmModal` ou `useConfirm()` | Sem ref: `if (await confirm({ title })) …`; aceita ação assíncrona e `requireText`. |
| `components/ui/modal/ModalAlert.tsx` | `AlertModal` | |
| `components/ui/modal/ModalInput.tsx` | `InputModal` | Com `validate`. |
| `components/ui/modal/ModalPoints.tsx`, `components/competitions/shared/timers/CompletionModal.tsx` | `ResultModal` | Pontuação grande, detalhamento e selo de recorde. |
| `components/dashboard/create-project-modal.tsx` | `StepsModal` | Assistente em etapas. |
| `components/quickbrick/FerramentasSection.tsx` → `FerramentaCard` | `FeatureCard` | Mesmo visual e acessibilidade (link esticado, aba "Abrir ferramenta"); ganhou `tone`. |
| `components/ui/MessageCard.tsx` | `Toast` | Usava verde/vermelho fixos do Tailwind; agora usa os tokens do tema. |
| `components/ui/cards/CardDefault.tsx` | `Card` + `CardHeader` | |
| `components/ui/cards/CardSeason.tsx` | `SeasonCard` | |
| `components/ui/cards/EventCardSkeleton.tsx` | `EventCard` / `EventCardSkeleton` | |
| `components/ui/panel-kit.tsx` | `PanelSection`, `SwitchRow`, `Button` | `ToggleRow` → `SwitchRow` (usa o `toggle` do daisyUI e é acessível). |
| `components/competitions/shared/timers/TimerCircle.tsx` + `ControlBar.tsx` | `TimerDial` + `TimerControls` | |
| `components/competitions/fll/rubric/IndicatorRow.tsx` (botões de nível) | `RubricLevelPicker` | Mesmo `LEVEL_LABELS`. |
| `components/dashboard/sidebar.tsx` | `Sidebar` | Recebe `user` por props (passe o `useUser()` da Clerk). |
| `components/dashboard/banner.tsx` | `DashboardBanner` | |
| `components/dashboard/recent-projects.tsx` | `ProjectCard` | |
| Pontuador FLL | `MissionScorer` | Lê o formato de `data/leagues/fll/seasons/*.json` (`switch`, opções, `range`, sub-missões). Confira `scoreTask` com a regra do pontuador atual antes de trocar. |

## Notas sobre os cards

- **`CredentialCard`:** o padrão no canto é decorativo, não é um QR Code legível. Para check-in, troque por um QR
  real (por exemplo, a biblioteca `qrcode`).
- **`CountdownCard`:** o servidor e o primeiro render mostram `--` e o relógio começa depois de montar, para não
  divergir na hidratação. O leitor de tela recebe a frase completa ("Faltam 15 dias, 17 horas…").
- **`FlipCard`:** vira no clique, no Enter/Espaço e no hover com mouse; sem JS, vira no hover e no foco.

## Modais e avisos

Coloque os providers uma vez no layout:

```tsx
<ToastProvider position="bottom-right">
  <ConfirmProvider>{children}</ConfirmProvider>
</ToastProvider>
```

```tsx
const { toast, addToast, promise } = useToast();
addToast("Equipe adicionada.", "success");                         // API atual
toast({ type: "error", message: "Teste excluído.", action: { label: "Desfazer", onClick: restore } });
await promise(saveRound(), { loading: "Salvando…", success: "Round salvo!", error: "Falhou." });

const confirm = useConfirm();
if (await confirm({ title: "Excluir teste?", requireText: "EXCLUIR" })) { … }
```

Todos os modais aceitam `inline`: desenham o painel parado na página, sem fundo escuro nem trava de
rolagem (vitrine, documentação, telas de exemplo). O `ModalPanel` é só o painel, para compor do zero.

Todos os modais (fora do modo `inline`) travam a rolagem da página, prendem o Tab dentro do painel, fecham com Esc, devolvem o
foco ao fechar e viram bottom sheet no celular. Use `data-autofocus` para escolher o primeiro campo focado.

## Kit ferramenta (QuickBrick, StageBook, LabTest)

Versão institucional e funcional para telas de trabalho: sem sticker, sem textura, sem inclinação, sem sombra
dura; alturas de 28–36 px, raio pequeno, foco visível. A marca fica no vermelho do botão primário e na Roboto.

```tsx
<ToolScope>                       {/* desliga texturas (data-texture="off") */}
  <Toolbar>
    <IconButton label="Rota (R)" icon={<Route />} active />
    <ToolbarSpacer />
    <ToolButton variant="primary" icon={<Save />}>Salvar</ToolButton>
  </Toolbar>
  <Panel title="Propriedades">
    <PropertyRow label="Velocidade"><ToolInput suffix="%" /></PropertyRow>
  </Panel>
  <DataTable columns={cols} rows={saidas} rowKey={(r) => r.id} onRowClick={select} />
</ToolScope>
```

**Quando usar:** vitrine (sticker, textura, sombra dura) em páginas públicas, home e dashboard; kit ferramenta onde
a pessoa trabalha por muito tempo — editor, tabelas, painéis de propriedades, documentos. O `DataTable` ordena por
coluna (com `aria-sort`) e a linha é selecionável por teclado. O `ToolDialog` tem o mesmo comportamento acessível do
`Modal` (foco preso, Esc, devolve o foco) e aceita `inline`.

## Capas e banners

```tsx
<TestCover code="T-014" title="Saída 2 · garra v2" robot="Bitzinho" runs={18} best={85} />
<DocBanner title="Reunião 14" icon="🦾" breadcrumb={["Equipe", "Caderno"]} actions={<ToolButton>Trocar capa</ToolButton>} />
<Cover title="Plano da temporada" kicker="Projeto" />      // padrão e cor saem do título
<CoverPicker value={{ pattern, tone }} onChange={save} />   // para o "Trocar capa"
```

- **12 desenhos:** `dunes`, `mountains`, `arches`, `bauhaus`, `terrazzo`, `leaves`, `cutouts`, `flow`, `sunrise`,
  `tiles`, `bloom`, `weave`.
- **Paleta fechada por cor** (`COVER_PALETTES`): três tons da mesma família, dois claros, um contraste do lado
  oposto do círculo de cores e o véu do texto. Um desenho novo em `covers/art.tsx` só deve usar essas cores.
- **Valor antigo no banco:** passe por `resolveCoverPattern(valor)`; qualquer texto vira um desenho que existe.
- **Determinísticas:** sem `pattern`/`tone`, saem do `seed` (ou do título/código) — T-014 sempre tem a mesma capa,
  no servidor e no navegador. Guarde só `{ pattern, tone }` no banco quando a pessoa escolher outra.
- **SVG puro:** sem upload nem imagem externa; o texto fica em HTML, sobre um véu na cor escura da capa (contraste
  acima de 7:1 na base). `DocBanner` aceita `image` para usar foto.

## Bordas de seção

```tsx
<Section tone="night" edgeTop="gear" edgeBottom="checker">…</Section>
<SectionEdge variant="drip" color="var(--color-primary)" direction="down" height={44} />
```

| Grupo | Variantes |
|---|---|
| Da referência | `scallop` (festonada), `wave` (onda), `torn` (papel rasgado) |
| Geométricas | `zigzag`, `pixel`, `slant` (diagonal, `flip` inverte), `curve` (e `bowl`, a tigela), `ticket` (picote de ingresso), `checker` (bandeira de chegada) |
| Robótica | `gear` (engrenagem), `studs` (pinos de encaixe), `circuit` (trilha de placa com vias) |
| Orgânicas | `cloud` (nuvem), `drip` (tinta escorrendo — use `direction="down"`), `brush` (pincelada) |

- **Contrato único:** a forma fica embaixo e aponta para cima; `direction="down"` espelha para o rodapé. Use a cor
  da própria seção.
- **Uma família só** (`decor/edge-shapes.ts`): módulo múltiplo de 8 px, altura de 16 a 56 px, tira cheia na base e
  pontas com raio curto. `height` amplia o desenho inteiro, sem deformar.
- **Qualquer largura:** as repetidas usam um número inteiro de módulos; `torn`, `brush` e `drip` são ladrilhos
  longos de tamanho fixo.
- **Segunda camada** (`echo`): a fibra do rasgo, a onda de trás. `echo={false}` desliga.
- **Não ponha `overflow-hidden` no `className` da `<Section>` com borda:** ele a corta. Use o `innerClassName`.
- **Fotos sem textura:** papel e grão nunca passam por cima de `img`, `video`, `iframe` ou `canvas` (regra em
  `styles.css`). `effect="none"` deixa a foto limpa; grão só com `effect="grain" | "halftone" | "duotone"`.
- **Sem emenda:** a borda é um bloco com a mesma cor e a mesma classe de textura da seção, recortado por máscara.
- **Determinísticas:** sem `Math.random`, então o HTML do servidor e o do navegador batem.

## Animações

Regras da casa:

1. **Nada some sem JS.** O HTML do servidor já vem no estado final (o `Reveal` só esconde depois de montar,
   o `CountUp` traz o valor final, o `Typewriter` mostra a primeira palavra).
2. **`prefers-reduced-motion` desliga tudo:** utilitários CSS, `Reveal`, contagens, parallax, inclinação e confete.
3. **Mesmos tokens em todo lugar:** `--ease-stage` (com quique: stickers e conquistas), `--ease-out` (entradas),
   `--ease-in-out` (trocas de estado) e `--duration-fast | base | slow | show` (150, 250, 500 e 900 ms).
4. **Movimento com motivo:** entrada, mudança de valor, resposta a uma ação ou celebração. Em telas de dados
   densas (pontuador, ranking ao vivo), só o número mudando.

```tsx
<Reveal effect="fade-up" delay={100}>…</Reveal>      // fade, fade-up/down, slide-left/right, pop, blur, drop
<Stagger step={80}>{itens}</Stagger>
<CountUp value={285} suffix=" pts" />
<FlipNumber value={score} minDigits={3} />            // placar do ShowLive
<Typewriter words={["robótica", "estratégia"]} />
<TiltCard><FeatureCard … /></TiltCard>
<Shake trigger={tentativas}><Field … /></Shake>
<Button onClick={(e) => confetti(e.currentTarget)}>Salvar recorde</Button>
<ScrollProgress />  <Parallax speed={0.1}>…</Parallax>
```

Utilitários CSS: `animate-spin-slow`, `animate-wiggle`, `animate-float`, `animate-live`, `animate-pop`,
`animate-drop`, `animate-rise`, `animate-shake`, `animate-blink`, `animate-marquee` e `stage-press`.

## Tipografia e texto

- **Escala:** `Heading level={1…6}` (Roboto black, tracking fechado) e `Text variant="lead | body | small | caption | mono"`.
- **Destaques:** `Highlight variant="block"` (o do hero), `"marker"` (marca-texto) e `"underline"` (sublinhado à mão).
- **Texto longo:** `Prose` usa o `@tailwindcss/typography` (já registrado no `globals.css` do RoboStage), com
  medida de 68 caracteres, títulos em black, links vermelhos, citação com barra e tabelas finas.
- **Layouts:** `TextBlock`, `SplitText` (título fixo + texto), `Columns`, `IconList`, `Steps`, `PullQuote`,
  `Callout` (`info`, `tip`, `success`, `warning`, `danger`, `rule`), `FactList`, `Timeline`, `MediaText` e
  `ArticleLayout` com `ArticleHeader` e `TableOfContents` (para notícias, docs e changelog).

## Texturas

Desenhadas atrás do conteúdo (sobre o fundo do elemento), sem capturar cliques:

- **Grão** (`stage-noise`): grão de impressão fino.
- **Papel** (`stage-paper`): papel de algodão, com relevo de fibra e luz de lado.
- **Papel amassado** (`stage-crumpled`): facetas e vincos. É a mais marcada: use em uma ou duas peças por
  página (cartaz, CTA, seção de destaque), nunca atrás de texto longo.
- **Papel + grão** (`stage-texture`).

Cada uma traz sombra e luz com transparência própria, então o fundo pode ter qualquer cor, inclusive translúcida.

Os componentes já vêm texturizados: cards, botões cheios, etiquetas, seções, modal, toast, menu
lateral, navbar, rodapé, pontuador, ranking, placar e mídias. Os stickers SVG ganharam grão no
preenchimento e borda levemente irregular (prop `texture={false}` desliga).

Controle fino:

```tsx
<Card texture="none" />               // "none" | "noise" | "paper" | "crumpled" | "both"
<Section tone="night" texture="noise" />
<Button texture={false}>Salvar</Button>
<div data-texture="strong">…</div>    // cartazes, capas, CTAs
<html data-texture="balanced">         // uma camada por vez: seções coloridas com textura, cards e campos lisos
<div data-texture="on">…</div>        // volta à textura normal dentro de um bloco
<html data-texture="off">              // desliga em tudo (ex.: telas de dados densas)
```

As intensidades ficam em variáveis CSS (`--stage-noise-opacity`, `--stage-paper-opacity`,
`--stage-crumpled-opacity`, por tema).

## Imagens e vídeos

```tsx
<StageImage src="/images/competitions/fll/fll_about.jpg" alt="Equipe na mesa" frame="polaroid" tape tilt={-3} caption="Round 2" />
<StageImage src="…" alt="…" frame="card" effect="duotone" tone="secondary" badge="FLL" />
<MediaGrid layout="bento" items={[{ src, alt }, …]} />
<ImageGallery columns={4} items={[{ src, alt, caption, credit }, …]} />
<StageVideo src="/videos/round.mp4" poster="/videos/round.jpg" title="Round 2" badge="live" />
<VideoEmbed provider="youtube" id="ID_DO_VIDEO" title="Abertura do torneio" />
<MediaDropzone maxFiles={6} maxSizeMB={50} onChange={(files) => upload(files)} />
```

- **Molduras** (`frame`): `plain`, `card` (canto + sombra 8px), `polaroid`, `sticker`, `torn` (papel rasgado), `arch`.
  No vídeo: `plain`, `card`, `sticker` e `screen` (telão, para o ShowLive).
- **Efeitos** (`effect`): `none` (foto limpa, sem textura), `grain`, `halftone` (retícula), `duotone` (com `tone`).
- **StageImage** usa `next/image` com `fill`; para `src` remoto, libere o domínio em `images.remotePatterns`.
- **StageVideo** mostra os controles nativos até hidratar (funciona sem JS). Depois, controles da marca e
  atalhos com o player em foco: espaço/K, ←/→ (5 s), M, F. `ambient` = mudo, em loop, sem controles.
- **VideoEmbed** só carrega o iframe (youtube-nocookie / Vimeo dnt) no clique.
- **MediaDropzone** não envia nada: valida tipo, tamanho e quantidade, mostra as prévias e entrega
  `File[]` em `onChange`, para a tela decidir o destino (R2, anexo do StageBook…).

## Tons

`primary`, `secondary`, `accent`, `info`, `success`, `warning`, `neutral` (areia), `ink` (cor do texto),
`paper` (base-100). Mapas prontos em `lib.ts`: `toneFill`, `toneSoft` (ícone que enche no hover),
`toneText`, `toneVar` (para SVG).

## Utilitários CSS

`stage-shadow-sm | stage-shadow | stage-shadow-lg`, `stage-press` (sobe no hover, afunda no clique),
`stage-corner | -sm | -lg`, `stage-ink` (borda base-300), `stage-display`, `stage-kicker`, `stage-label`,
`stage-dots`, `stage-grid-on-color`, `stage-night` (superfície sempre escura), `stage-noise`, `stage-paper`,
`stage-texture`, `stage-halftone`, `stage-tape` e as animações
`animate-marquee`, `animate-spin-slow`, `animate-wiggle`, `animate-float`, `animate-live`, `animate-pop`
(todas desligadas com `prefers-reduced-motion`).

## Desempenho das animações

- Enfeites (stickers, mascote) animam um `<span>` (`MotionSpan`), não o `<svg>`: roda na GPU e o filtro de textura é rasterizado uma vez só.
- Fora da tela, para: `Section`, `Marquee`, `AnimatedBackground` e stickers recebem `data-paused` (um `IntersectionObserver` compartilhado). Para outro bloco, use `<PauseOffscreen>` ou `usePauseOffscreen()`.
- `Typewriter` e `CountdownCard` só rodam visíveis (o countdown também para com a aba escondida).
- `MediaHero`/`StageVideo ambient` usam `AmbientVideo`: baixa só perto da tela, pausa fora, fica no poster com "reduzir movimento".
- framer-motion via `LazyMotion` (`core/lazy-motion.tsx`): os recursos baixam depois da hidratação.
- `rs-glow` usa gradiente, não `filter: blur(90px)` (o `features/home/components/home.css` não redefine mais o desfoque).
- A pausa fora da tela usa `[data-paused]:is(…)` e `[data-paused] :is(…)`: só os elementos animados recalculam o estilo, não a seção inteira.
- `Reveal`: transição nos dois estados, não esconde o que já está na tela ao carregar, `threshold: 0`, blur de 6px, visível na impressão. `Stagger` limita o atraso a 5 passos.
- Teclado: `<KeyboardNav />` (layout raiz) dá setas/Home/End a `tablist`, `radiogroup`, `menu` e `.dropdown`. Modal novo usa `useDialogBehavior` (foco preso, Esc, foco de volta). Lista que se arrasta precisa de alternativa: `MoveSelect` ou setas.
- Menos movimento: o pedido do sistema para os enfeites e deixa o marquee 3× mais lento. `<html data-motion="full">` anima tudo; `data-motion="off"` desliga tudo.
- `BackgroundStars` é de servidor: 3 camadas de `box-shadow` com posições fixas (antes eram 100 `<div>` com `Math.random()` e erro de hidratação).
- Nunca defina um componente dentro do render de outro (`const Row = () => …` e depois `<Row />`): ele é desmontado e montado de novo a cada render. Chame como função (`{Row({ … })}`) ou mova para fora.

## Modo leve (aparelhos com pouca potência)

`<html data-perf="lite" | "full">`, decidido **antes da primeira pintura** pelo `PERF_BOOT_SCRIPT`
(`core/perf-script.ts`), que o `app/layout.tsx` põe no `<head>`. O `<html>` tem
`suppressHydrationWarning` porque o servidor não sabe se o aparelho é fraco.

**Quando liga sozinho (modo automático):**

- até 2 GB de RAM (`navigator.deviceMemory`) ou até 2 núcleos (`hardwareConcurrency`);
- até 4 GB **e** até 4 núcleos;
- economia de dados ligada ou rede `2g`/`slow-2g`;
- o `PerfProbe` (no layout raiz) mediu menos de ~28 fps nesta sessão. Ele existe para Safari e
  Firefox, que não informam a RAM: roda uma vez por sessão, 2,5 s depois de carregar, com a aba
  visível, e guarda o resultado em `sessionStorage` (`stage:perf:probe`).

A pessoa escolhe em *Configurações → Preferências → Desempenho* (`localStorage`, chave
`stage:perf`: `lite`, `full` ou ausente = automático). `data-perf-source` diz de onde veio:
`auto`, `probe` ou `user`.

**O que muda (só o que custa GPU/CPU; conteúdo, layout e cores ficam iguais):**

| Onde | Completo | Leve |
|---|---|---|
| `stage-noise`, `stage-paper`, `stage-crumpled`, `stage-texture` | camadas de textura | sem `::before`/`::after` |
| `backdrop-blur-*`, `.stage-tape` | desfoque de fundo | fundo sólido (use `perf-lite:bg-base-100` em barras translúcidas) |
| Stickers e sombra do papel rasgado | filtros | sem filtro |
| Enfeites em laço (spin, wiggle, float, pulse, live, glow, grid) | animam | parados |
| Marquee | ritmo normal | 1,5× mais lento (é conteúdo, continua) |
| `Reveal` / `Stagger` | entram na rolagem | conteúdo direto, sem transição |
| `TiltCard`, `Magnetic`, `Parallax` | seguem mouse/rolagem | parados |
| `confetti()` | 100% das peças | um terço |
| `AmbientVideo` | toca perto da tela | poster, sem baixar o vídeo |
| `StageLink` (links da Stage UI, Navbar, Footer, home, ligas) | pré-carrega ao entrar na tela | só busca no clique |
| `usePauseOffscreen` | troca `data-paused` | não observa (nada para pausar) |

**API:**

```tsx
import { useLowPower, isLowPower, setPerfPreference, getPerfPreference } from "@robostage/stageui";
import Link from "@robostage/stageui/core/StageLink"; // mesmo uso do next/link

const lite = useLowPower();              // reativo (false no servidor)
if (isLowPower()) amount /= 3;           // leitura direta, fora do React
setPerfPreference("auto" | "lite" | "full");
```

```html
<!-- CSS: variantes do Tailwind -->
<div class="bg-base-100/80 backdrop-blur perf-lite:bg-base-100">…</div>
<span class="perf-full:animate-spin-slow">…</span>
```

Ao criar um efeito novo e caro (filtro, desfoque, `mix-blend-mode`, animação em laço, medição
na rolagem), desligue-o no modo leve com `perf-lite:` no CSS ou `useLowPower()` no JS.
