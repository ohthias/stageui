/* Índice de toda a biblioteca. Cada linha é uma demonstração; os nomes seguintes
   da mesma linha aparecem juntos nela. tests/playground-catalog.test.ts confere
   que nenhum componente exportado ficou de fora. */

export const GROUPS = [
  {
    id: "nucleo",
    title: "Núcleo",
    about: "Botões, etiquetas, cards e títulos: as peças que aparecem em toda tela.",
    items: [["Button"], ["ButtonLink", "StageLink"], ["StickerTag"], ["StatusBadge"], ["Chip"], ["Card"], ["CardHeader"], ["PanelSection"], ["DisplayHeading"], ["SectionTitle"], ["Kicker"], ["StatBlock"]],
  },
  {
    id: "formularios",
    title: "Formulários",
    about: "Campos, escolhas e o diálogo de formulário completo.",
    items: [["Field", "Input"], ["Textarea"], ["Select"], ["SwitchRow"], ["PillChoice"], ["Stepper"], ["FormDialog", "FieldGroup", "OptionCard", "ChipGroup", "DialogNote", "ToggleRow"]],
  },
  {
    id: "dados",
    title: "Dados e estados",
    about: "Pessoas, progresso, abas e o que mostrar quando ainda não há nada.",
    items: [["TeamAvatar"], ["AvatarStack"], ["ChunkyProgress"], ["ProgressRing"], ["Tabs"], ["Accordion"], ["EmptyState"], ["SkeletonBlock"], ["Loader"], ["StageLoader"]],
  },
  {
    id: "animacoes",
    title: "Animações",
    about: "Entradas, contagens e respostas ao toque. Todas respeitam o pedido de menos movimento.",
    items: [["Reveal"], ["Stagger"], ["CountUp"], ["FlipNumber"], ["Typewriter"], ["TiltCard"], ["Magnetic"], ["Shake"], ["Parallax"], ["ScrollProgress"], ["RevealOnScroll"], ["confetti", "useCelebrate"]],
  },
  {
    id: "modais",
    title: "Modais e avisos",
    about: "Diálogos com foco preso, Esc e versão de celular, mais os avisos de canto.",
    items: [["Modal", "ModalPanel"], ["ConfirmModal", "ConfirmProvider"], ["AlertModal"], ["InputModal"], ["ResultModal"], ["StepsModal"], ["Sheet"], ["Toast", "ToastProvider"]],
  },
  {
    id: "texto",
    title: "Texto",
    about: "Escala tipográfica, destaques e layouts para artigo, documentação e notícia.",
    items: [["Heading"], ["Text"], ["Highlight"], ["Code", "Kbd"], ["Prose"], ["TextBlock"], ["SplitText"], ["Columns"], ["IconList"], ["Steps"], ["PullQuote"], ["Callout"], ["FactList"], ["Timeline"], ["MediaText"], ["ArticleHeader"], ["TableOfContents"], ["ArticleLayout"]],
  },
  {
    id: "cards",
    title: "Cards",
    about: "Cada um já sabe o assunto: partida, equipe, meta, credencial, notícia.",
    items: [["FeatureCard"], ["StatCard"], ["TeamCard"], ["DocCard"], ["QuoteCard"], ["ChecklistCard"], ["MatchCard"], ["CountdownCard"], ["AwardCard"], ["RobotCard"], ["MemberCard"], ["NewsCard"], ["ActionCard"], ["GoalCard"], ["RunCompareCard"], ["ActivityCard"], ["TaskCard"], ["MissionCard"], ["CredentialCard"], ["FlipCard"]],
  },
  {
    id: "plataforma",
    title: "Competição e painel",
    about: "Pontuador, cronômetro, ranking e as telas de quem organiza um torneio.",
    items: [["MissionScorer"], ["ScoreBar"], ["MatchTimer"], ["TimerDial", "TimerControls"], ["RubricLevelPicker"], ["LiveScoreboard"], ["RankingTable"], ["EventCard", "EventCardSkeleton"], ["SeasonCard"], ["DashboardBanner"], ["ToolFan"], ["ToolCard"], ["ProjectCard"], ["PageHeader", "PageShell", "HeaderStat"]],
  },
  {
    id: "midia",
    title: "Imagens e vídeos",
    about: "Molduras, efeitos de impressão, galeria, player e envio de arquivos.",
    items: [["StageImage"], ["Tape"], ["MediaGrid"], ["MediaHero"], ["ImageGallery"], ["StageVideo"], ["AmbientVideo"], ["VideoEmbed"], ["MediaDropzone"]],
  },
  {
    id: "capas",
    title: "Capas",
    about: "Doze desenhos em SVG. O título escolhe o desenho e a cor, sempre os mesmos.",
    items: [["Cover"], ["CoverArt"], ["TestCover"], ["DocBanner"], ["CoverPicker"], ["CoverSwatch"]],
  },
  {
    id: "decoracao",
    title: "Decoração e bordas",
    about: "Stickers, faixas, fundos e as bordas recortadas entre seções.",
    items: [["Starburst"], ["Flower"], ["Gear"], ["Cloud"], ["Blob"], ["Sparkle"], ["Bolt"], ["Squiggle"], ["Mascot"], ["Marquee"], ["AnimatedBackground"], ["BackgroundStars"], ["SectionEdge", "ScallopEdge", "WaveEdge", "TornEdge", "ZigzagEdge", "PixelEdge", "SlantEdge", "CurveEdge", "TicketEdge", "CheckerEdge", "GearEdge", "StudsEdge", "CircuitEdge", "CloudEdge", "DripEdge", "BrushEdge"]],
  },
  {
    id: "layout",
    title: "Layout e navegação",
    about: "Navbar, menus, rodapé e o que cuida do teclado e do carregamento.",
    items: [["Logo"], ["Navbar"], ["NavMenu", "NavRow", "NavBadge", "NavDisclosure"], ["ThemeToggle"], ["Section"], ["Sidebar"], ["Footer"], ["SkipLink"], ["KeyboardNav"], ["NavigationProgress"], ["Preloader"], ["PerfProbe"], ["BodyPortal"], ["PauseOffscreen"]],
  },
  {
    id: "ferramenta",
    title: "Kit ferramenta",
    about: "A versão densa e sem enfeite, para editores, tabelas e painéis de trabalho.",
    items: [["ToolButton", "ToolScope"], ["IconButton"], ["Toolbar", "ToolbarGroup", "ToolbarDivider", "ToolbarSpacer"], ["Panel"], ["ToolSection"], ["ToolInput", "ToolSelect", "PropertyRow"], ["Segmented"], ["ToolSwitch"], ["ToolTabs"], ["ToolBadge"], ["ListItem", "ListGroup"], ["InfoTile"], ["PlainCard"], ["InlineAlert"], ["ToolEmpty"], ["KeyValue"], ["DataTable"], ["ToolMenu"], ["MoveSelect"], ["ToolDialog"], ["ToolConfirmDialog"], ["ShortcutsDialog"], ["PanelCard", "IconToggle", "ActionButton", "SliderRow"]],
  },
] as const;

type Group = (typeof GROUPS)[number];
export type GroupId = Group["id"];
/** Primeiro nome de cada linha do grupo: a chave da demonstração. */
export type DemoKey<G extends GroupId> = Extract<Group, { id: G }>["items"][number][0];

/** Conta só componentes: funções e hooks (confetti, useCelebrate) ficam de fora. */
export const countOf = (row: readonly string[]) => row.filter((n) => /^[A-Z]/.test(n)).length;
export const groupOf = (id: string) => GROUPS.find((g) => g.id === id);
export const TOTAL = GROUPS.reduce((n, g) => n + g.items.reduce((m, row) => m + countOf(row), 0), 0);
