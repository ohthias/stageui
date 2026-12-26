import type { CSSProperties, ReactNode } from "react";
import { cn, textureClass, toneFill, type Texture, type Tone } from "../lib.ts";
import { COVER_PALETTES, COVER_PATTERNS, H, W, drawCover, hashSeed, resolveCoverPattern, type CoverPattern } from "./art.tsx";

export { COVER_PALETTES, COVER_PATTERNS, hashSeed, resolveCoverPattern, type CoverPalette, type CoverPattern } from "./art.tsx";

/* ------------------------------------------------------------------ */
/*  Capas geradas em SVG — para testes do LabTest, documentos do       */
/*  StageBook, projetos e eventos. Os desenhos ficam em art.tsx.       */
/*  · determinísticas: mesmo `seed` (ou título) = mesma capa, no       */
/*    servidor e no navegador;                                         */
/*  · sem imagem externa: leves, nítidas em qualquer tamanho;          */
/*  · texto fica fora do SVG, em HTML (acessível e traduzível).        */
/* ------------------------------------------------------------------ */

export const COVER_TONES: Tone[] = ["primary", "secondary", "accent", "success", "info", "ink"];

/** Escolhe desenho e cor a partir de um texto (ex.: título do teste). */
export function coverFromSeed(seed: string): { pattern: CoverPattern; tone: Tone } {
  const h = hashSeed(seed);
  return { pattern: COVER_PATTERNS[h % COVER_PATTERNS.length], tone: COVER_TONES[(h >>> 8) % COVER_TONES.length] };
}

/** Só o desenho (sem texto). Use como fundo de qualquer coisa. */
export function CoverArt({
  pattern,
  tone = "secondary",
  seed = "robostage",
  className,
}: {
  pattern: CoverPattern;
  tone?: Tone;
  seed?: string;
  className?: string;
}) {
  const palette = COVER_PALETTES[tone];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" className={cn("block h-full w-full", className)} aria-hidden>
      <rect width={W} height={H} fill={palette.bg} />
      {drawCover(resolveCoverPattern(pattern), palette, seed)}
    </svg>
  );
}

/* ============================================================ COVER */

export type CoverProps = {
  title?: string;
  /** Rótulo pequeno acima do título ("LabTest", "Documento"). */
  kicker?: string;
  pattern?: CoverPattern;
  tone?: Tone;
  /** Texto que define padrão/cor quando eles não são passados. Padrão: o título. */
  seed?: string;
  /** Ícone grande (ex.: emoji do documento ou ícone lucide). */
  icon?: ReactNode;
  ratio?: "16/9" | "3/2" | "4/3" | "1/1" | "4/1" | "3/1";
  /** Cantos: brand (recorte da marca) · rounded · none. */
  corners?: "brand" | "rounded" | "none";
  /** Conteúdo extra no canto inferior (chips, métricas). */
  footer?: ReactNode;
  /** Textura sobre o desenho. Padrão: papel. */
  texture?: Texture;
  className?: string;
};

const ratioCls = { "16/9": "aspect-video", "3/2": "aspect-[3/2]", "4/3": "aspect-[4/3]", "1/1": "aspect-square", "4/1": "aspect-[4/1]", "3/1": "aspect-[3/1]" };
const cornerCls = { brand: "rounded-tl-[1.5rem] rounded-br-[1.5rem]", rounded: "rounded-xl", none: "" };

/** Cover — capa genérica (arte + título opcional). */
export function Cover({ title, kicker, pattern, tone, seed, icon, ratio = "16/9", corners = "brand", footer, texture = "paper", className }: CoverProps) {
  const auto = coverFromSeed(seed ?? title ?? "robostage");
  const p = pattern ?? auto.pattern;
  const t = tone ?? auto.tone;
  const { veil } = COVER_PALETTES[t];
  const hasText = !!(title || kicker || icon || footer);
  return (
    <div className={cn("relative isolate overflow-hidden", textureClass[texture], ratioCls[ratio], cornerCls[corners], className)}>
      <CoverArt pattern={p} tone={t} seed={seed ?? title} className="absolute inset-0 -z-20" />
      {/* Véu no tom mais escuro da própria paleta: o texto fica legível sem acinzentar o desenho. */}
      {title && (
        <span
          aria-hidden
          className="absolute inset-x-0 bottom-0 -z-10 h-3/4"
          style={{ background: `linear-gradient(to top, color-mix(in srgb, ${veil} 90%, transparent), color-mix(in srgb, ${veil} 74%, transparent) 45%, color-mix(in srgb, ${veil} 24%, transparent) 76%, transparent)` }}
        />
      )}
      {hasText && (
        <div className="flex h-full flex-col justify-between p-4 text-white sm:p-5" style={{ "--cover-chip": `color-mix(in srgb, ${veil} 84%, transparent)` } as CSSProperties}>
          <div className="flex items-start justify-between gap-3">
            {kicker && <span className="stage-label rounded-tl-md rounded-br-md bg-(--cover-chip) px-2 py-1">{kicker}</span>}
            {icon && <span className="ml-auto text-3xl leading-none has-[>svg]:rounded-tl-lg has-[>svg]:rounded-br-lg has-[>svg]:bg-(--cover-chip) has-[>svg]:p-2 [&>svg]:size-6">{icon}</span>}
          </div>
          <div>
            {title && <p className="line-clamp-2 text-xl font-black leading-tight tracking-tight [text-shadow:0_1px_2px_rgb(0_0_0/.35)] sm:text-2xl">{title}</p>}
            {footer && <div className="mt-2">{footer}</div>}
          </div>
        </div>
      )}
    </div>
  );
}

/* ======================================================== TEST COVER */

/**
 * TestCover — capa de teste do LabTest. Gera a arte a partir do código do
 * teste, então cada teste tem sempre a mesma capa, sem upload.
 */
export function TestCover({
  code,
  title,
  robot,
  runs,
  best,
  status = "ativo",
  pattern,
  tone,
  className,
}: {
  /** "T-014" */
  code: string;
  title: string;
  robot?: string;
  runs?: number;
  best?: number;
  status?: "ativo" | "pausado" | "concluído";
  pattern?: CoverPattern;
  tone?: Tone;
  className?: string;
}) {
  const statusCls = { ativo: "bg-success text-success-content", pausado: "bg-accent text-accent-content", concluído: "bg-base-100 text-base-content" }[status];
  return (
    <Cover
      seed={code}
      pattern={pattern}
      tone={tone}
      kicker={`LabTest · ${code}`}
      title={title}
      ratio="16/9"
      className={className}
      icon={<span className={cn("stage-label rounded-tl-md rounded-br-md px-2 py-1 text-xs", statusCls)}>{status}</span>}
      footer={
        (robot || runs != null || best != null) && (
          <div className="flex flex-wrap gap-1.5 font-mono text-[11px] font-bold">
            {robot && <span className="rounded-tl-md rounded-br-md bg-(--cover-chip) px-2 py-0.5">🤖 {robot}</span>}
            {runs != null && <span className="rounded-tl-md rounded-br-md bg-(--cover-chip) px-2 py-0.5">{runs} runs</span>}
            {best != null && <span className="rounded-tl-md rounded-br-md bg-(--cover-chip) px-2 py-0.5">melhor {best} pts</span>}
          </div>
        )
      }
    />
  );
}

/* ======================================================= DOC BANNER */

/**
 * DocBanner — faixa de capa no topo de um documento do StageBook,
 * com ícone sobreposto, título, trilha e metadados (como no Notion).
 * Passe `image` para usar foto em vez da arte gerada.
 */
export function DocBanner({
  title,
  icon = "📘",
  breadcrumb = [],
  meta,
  pattern,
  tone,
  seed,
  image,
  height = "h-40 sm:h-52",
  actions,
  className,
}: {
  title: string;
  icon?: ReactNode;
  breadcrumb?: string[];
  meta?: ReactNode;
  pattern?: CoverPattern;
  tone?: Tone;
  seed?: string;
  image?: string;
  height?: string;
  /** Botões sobre a capa (ex.: "Trocar capa"). Aparecem no hover/foco. */
  actions?: ReactNode;
  className?: string;
}) {
  const auto = coverFromSeed(seed ?? title);
  return (
    <header className={cn("relative", className)}>
      <div className={cn("group relative overflow-hidden rounded-t-2xl", height)}>
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={image} alt="" className="h-full w-full object-cover" />
        ) : (
          <CoverArt pattern={pattern ?? auto.pattern} tone={tone ?? auto.tone} seed={seed ?? title} />
        )}
        {actions && (
          <div className="absolute right-3 top-3 z-10 flex gap-2 opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100 [@media(hover:none)]:opacity-100">{actions}</div>
        )}
      </div>
      <div className="relative px-6 sm:px-10">
        <span className="-mt-10 grid size-20 place-items-center rounded-2xl border border-base-300 bg-base-100 text-5xl shadow-sm [&>svg]:size-10">{icon}</span>
        {breadcrumb.length > 0 && (
          <nav aria-label="Trilha" className="mt-4 flex flex-wrap items-center gap-1.5 text-xs text-base-content/55">
            {breadcrumb.map((b, i) => (
              <span key={b} className="flex items-center gap-1.5">
                {i > 0 && <span aria-hidden>/</span>}
                <span className={i === breadcrumb.length - 1 ? "font-semibold text-base-content/80" : ""}>{b}</span>
              </span>
            ))}
          </nav>
        )}
        <h1 className="mt-2 text-3xl font-black leading-tight tracking-tight sm:text-4xl">{title}</h1>
        {meta && <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-base-content/60">{meta}</div>}
      </div>
    </header>
  );
}

/** Miniatura de padrão com nome (usada no seletor). */
export function CoverSwatch({ pattern, tone, selected, className }: { pattern: CoverPattern; tone: Tone; selected?: boolean; className?: string }) {
  return (
    <span
      className={cn(
        "relative block aspect-[16/10] overflow-hidden rounded-lg ring-offset-2 ring-offset-base-100 transition",
        selected ? "ring-2 ring-primary" : "ring-1 ring-base-300 hover:ring-base-content/40",
        className,
      )}
    >
      <CoverArt pattern={pattern} tone={tone} seed={pattern} />
      {selected && <span className={cn("absolute right-1 top-1 size-3 rounded-full ring-2 ring-white", toneFill.primary)} />}
    </span>
  );
}
