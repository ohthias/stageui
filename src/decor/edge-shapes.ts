import type { CSSProperties } from "react";

/* ------------------------------------------------------------------ */
/*  Formas das bordas de seção                                         */
/*                                                                     */
/*  Regras comuns, para as 16 parecerem da mesma família:              */
/*  · módulo múltiplo de 8 px e altura de 16 a 56 px;                  */
/*  · a forma fica embaixo e aponta para cima, sobre uma tira cheia    */
/*    (`base`): nenhum vão chega a um fio de cabelo;                   */
/*  · pontas e degraus com raio curto, no lugar do canto vivo;         */
/*  · as repetidas usam `round`: entra um número inteiro de módulos,   */
/*    então a borda começa e termina igual em qualquer largura;        */
/*  · as irregulares são um ladrilho longo de tamanho fixo que fecha   */
/*    sem emenda: não esticam em tela larga nem espremem no celular.   */
/*                                                                     */
/*  Tudo é determinístico: servidor e navegador geram o mesmo HTML.    */
/* ------------------------------------------------------------------ */

export type EdgeVariant =
  | "scallop"
  | "wave"
  | "torn"
  | "zigzag"
  | "pixel"
  | "slant"
  | "curve"
  | "bowl"
  | "ticket"
  | "checker"
  | "gear"
  | "studs"
  | "circuit"
  | "cloud"
  | "drip"
  | "brush";

type Shape = {
  /** Módulo e altura de desenho, em px. */
  w: number;
  h: number;
  /** Altura da tira cheia sob a forma. */
  base: number;
  /** round = módulo curto · repeat = ladrilho longo · stretch = forma única. */
  fit: "round" | "repeat" | "stretch";
  color: string;
  /** Conteúdo do SVG (a máscara usa só a opacidade). */
  d: string;
  echo?: string;
  echoColor?: (color: string) => string;
};

const n = (v: number) => String(Math.round(v * 10) / 10);
const path = (d: string, attrs = "") => `<path d='${d}'${attrs}/>`;

/** Pseudo-aleatório estável: mesma entrada, mesma saída. */
const rand = (i: number, seed = 1) => {
  const v = Math.sin(i * 12.9898 + seed * 78.233) * 43758.5453;
  return v - Math.floor(v);
};

/** Ruído suave de -1 a 1 que fecha em `period` passos. */
function loopNoise(x: number, period: number, seed: number) {
  const i = Math.floor(x);
  const f = x - i;
  const s = f * f * (3 - 2 * f);
  const a = rand(((i % period) + period) % period, seed);
  const b = rand((((i + 1) % period) + period) % period, seed);
  return (a + (b - a) * s) * 2 - 1;
}

/* ---------------------------------------------------------- rasgo */

const TORN_W = 1200;
/** Linha do rasgo: ondulação longa + mordidas médias + fiapo da fibra. */
function tornLine(y0: number, seed: number, rough: number) {
  let d = "";
  let x = 0;
  let k = 0;
  while (x < TORN_W) {
    const t = x / TORN_W;
    const y = y0 + loopNoise(t * 11, 11, seed) * 5.4 + loopNoise(t * 38, 38, seed + 1) * 4 + loopNoise(t * 110, 110, seed + 2) * rough;
    d += `${k ? "L" : "M"}${n(x)} ${n(y)}`;
    x += 5 + rand(k, seed + 3) * 7;
    k++;
  }
  const first = d.slice(d.indexOf(" ") + 1, d.indexOf("L"));
  return `${d}L${TORN_W} ${first}V32H0Z`;
}

/* ------------------------------------------------------- pincelada */

const BRUSH_W = 1200;
function brush() {
  let d = "";
  const steps = 60;
  for (let i = 0; i <= steps; i++) {
    const t = (i % steps) / steps;
    const y = 15 + loopNoise(t * 7, 7, 21) * 3.5 + loopNoise(t * 30, 30, 22) * 1.6;
    const x = (i / steps) * BRUSH_W;
    if (!i) d = `M0 ${n(y)}`;
    else d += `L${n(x)} ${n(y)}`;
  }
  let out = path(`${d}V40H0Z`);
  // Cerdas: traços compridos que afinam nas pontas, mais ralos para cima.
  for (let i = 0; i < 64; i++) {
    const len = 60 + rand(i, 24) * 170;
    const x = (i / 64) * (BRUSH_W - len) + rand(i, 25) * 30;
    const depth = rand(i, 26);
    const y = 5 + depth * 10;
    const th = 1 + depth * 2.6;
    const bow = (rand(i, 27) - 0.5) * 3;
    out += path(
      `M${n(x)} ${n(y)}Q${n(x + len * 0.4)} ${n(y - th + bow)} ${n(x + len)} ${n(y + bow)}Q${n(x + len * 0.5)} ${n(y + th + bow)} ${n(x)} ${n(y)}Z`,
      ` opacity='${n(0.6 + depth * 0.4)}'`,
    );
  }
  return out;
}

/* ----------------------------------------------------------- tinta */

const DRIP_W = 960;
/** [centro, meia-largura, comprimento]: ritmo escolhido à mão, curto-longo-médio. */
const DRIPS: [number, number, number][] = [
  [44, 9, 20],
  [104, 12, 38],
  [168, 8, 13],
  [236, 10, 27],
  [292, 7, 11],
  [364, 13, 43],
  [428, 9, 19],
  [500, 11, 31],
  [560, 7, 12],
  [622, 10, 24],
  [694, 12, 40],
  [752, 8, 15],
  [820, 11, 29],
  [892, 9, 17],
];
function drip() {
  const y0 = 46;
  let d = `M0 56V${y0}`;
  for (const [c, r, len] of DRIPS) {
    const f = r * 1.1; // concordância com a tira
    const top = y0 - len;
    const side = Math.min(y0 - f, top + r);
    d += `H${n(c - r - f)}Q${n(c - r)} ${y0} ${n(c - r)} ${n(side)}`;
    d += `C${n(c - r)} ${n(side - r * 1.34)} ${n(c + r)} ${n(side - r * 1.34)} ${n(c + r)} ${n(side)}`;
    d += `Q${n(c + r)} ${y0} ${n(c + r + f)} ${y0}`;
  }
  return path(`${d}H${DRIP_W}V56Z`);
}

/* ----------------------------------------------------------- nuvem */

const puffs = (list: [number, number, number][], w: number) =>
  list.map(([x, y, r]) => [x - w, x, x + w].filter((cx) => cx > -r && cx < w + r).map((cx) => `<circle cx='${cx}' cy='${y}' r='${r}'/>`).join("")).join("");

/* ------------------------------------------------------- registro */

export const EDGE_SHAPES: Record<EdgeVariant, Shape> = {
  scallop: {
    w: 32,
    h: 20,
    base: 4,
    fit: "round",
    color: "var(--stage-night)",
    d: path("M0 20V16A16 16 0 0 1 32 16V20Z"),
  },
  wave: {
    w: 160,
    h: 32,
    base: 6,
    fit: "round",
    color: "var(--color-base-100)",
    // Seno em Béziers (0,3642 do módulo): curva redonda, sem bico.
    d: path("M0 26C29 26 51 8 80 8S131 26 160 26V32H0Z"),
    echo: path("M0 4C22 2 40 18 72 20S130 6 160 4V32H0Z"),
  },
  torn: {
    w: TORN_W,
    h: 32,
    base: 4,
    fit: "repeat",
    color: "var(--color-base-200)",
    d: path(tornLine(17, 3, 1.3)),
    echo: path(tornLine(12.8, 3, 3.2)),
    // Miolo do papel: mais claro que a face, em qualquer cor.
    echoColor: (c) => `color-mix(in oklab, ${c} var(--stage-fiber-mix), #fffdf8)`,
  },
  zigzag: {
    w: 24,
    h: 16,
    base: 4,
    fit: "round",
    color: "var(--color-primary)",
    d: path("M0 16V12L10.8 1.2Q12 0 13.2 1.2L24 12V16Z"),
  },
  pixel: {
    w: 64,
    h: 28,
    base: 4,
    fit: "round",
    color: "var(--color-secondary)",
    d: path("M0 28V24H8V16H16V8H24V0H40V8H48V16H56V24H64V28Z"),
  },
  slant: {
    w: 1000,
    h: 56,
    base: 0,
    fit: "stretch",
    color: "var(--color-accent)",
    d: path("M0 56L1000 12V56Z"),
    echo: path("M0 44L1000 0V56H0Z"),
  },
  curve: {
    w: 1000,
    h: 56,
    base: 0,
    fit: "stretch",
    color: "var(--color-base-200)",
    d: path("M0 56Q500 -32 1000 56Z"),
    echo: path("M0 56V48Q500 -48 1000 48V56Z"),
  },
  bowl: {
    w: 1000,
    h: 56,
    base: 0,
    fit: "stretch",
    color: "var(--color-base-200)",
    d: path("M0 12Q500 96 1000 12V56H0Z"),
    echo: path("M0 0Q500 84 1000 0V56H0Z"),
  },
  ticket: {
    w: 32,
    h: 16,
    base: 7,
    fit: "round",
    color: "var(--color-base-100)",
    // O módulo começa no meio do furo: a divisão nunca cai no dente.
    d: path("M0 16V8A8 8 0 0 0 8 1Q8 0 9 0H23Q24 0 24 1A8 8 0 0 0 32 8V16Z"),
  },
  checker: {
    w: 24,
    h: 24,
    base: 0,
    fit: "round",
    color: "var(--stage-night)",
    d: path("M0 0H12V12H0ZM12 12H24V24H12Z"),
  },
  gear: {
    w: 48,
    h: 20,
    base: 4,
    fit: "round",
    color: "var(--color-accent)",
    d: path("M0 20V16H7Q9.4 16 10.2 13.6L13.6 2.4Q14.4 0 17 0H31Q33.6 0 34.4 2.4L37.8 13.6Q38.6 16 41 16H48V20Z"),
  },
  studs: {
    w: 40,
    h: 16,
    base: 5,
    fit: "round",
    color: "var(--color-primary)",
    d: path("M0 16V11H8V3Q8 0 11 0H29Q32 0 32 3V11H40V16Z"),
  },
  circuit: {
    w: 240,
    h: 40,
    base: 6,
    fit: "round",
    color: "var(--color-secondary)",
    d:
      path("M0 40V34H52L62 24H178L188 34H240V40Z") +
      "<g fill='none' stroke='#000' stroke-width='3' stroke-linejoin='round'>" +
      path("M24 36V20.5M96 26V20L108 8H115.5M144 26V13.5M216 36V20.5") +
      "<circle cx='24' cy='16' r='4.5'/><circle cx='120' cy='8' r='4.5'/><circle cx='144' cy='9' r='4.5' fill='#000'/><circle cx='216' cy='16' r='4.5'/></g>",
  },
  cloud: {
    w: 208,
    h: 44,
    base: 10,
    fit: "round",
    color: "var(--color-base-100)",
    d:
      puffs(
        [
          [4, 36, 20],
          [38, 32, 21],
          [78, 28, 20],
          [112, 38, 20],
          [146, 31, 18],
          [176, 36, 19],
        ],
        208,
      ) + "<path d='M0 32H208V44H0Z'/>",
    echo:
      puffs(
        [
          [12, 26, 19],
          [58, 24, 23],
          [104, 28, 19],
          [138, 23, 21],
          [180, 29, 20],
        ],
        208,
      ) + "<path d='M0 30H208V44H0Z'/>",
  },
  drip: {
    w: DRIP_W,
    h: 56,
    base: 9,
    fit: "repeat",
    color: "var(--color-primary)",
    d: drip(),
  },
  brush: {
    w: BRUSH_W,
    h: 40,
    base: 8,
    fit: "repeat",
    color: "var(--color-accent)",
    d: brush(),
  },
};

/* --------------------------------------------------------- máscara */

const cache = new Map<string, string>();

/** O SVG da forma como url(); cada combinação é montada uma vez só. */
function shapeUrl(variant: EdgeVariant, layer: "d" | "echo", down: boolean, flip: boolean) {
  const key = `${variant}.${layer}.${down}.${flip}`;
  let url = cache.get(key);
  if (!url) {
    const { w, h, d, echo } = EDGE_SHAPES[variant];
    const body = layer === "echo" ? (echo ?? d) : d;
    const t = down || flip ? `<g transform='matrix(${flip ? -1 : 1} 0 0 ${down ? -1 : 1} ${flip ? w : 0} ${down ? h : 0})'>${body}</g>` : body;
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${w} ${h}' width='${w}' height='${h}' preserveAspectRatio='none'>${t}</svg>`;
    url = `url("data:image/svg+xml,${svg.replace(/[<>#]/g, (c) => encodeURIComponent(c))}")`;
    cache.set(key, url);
  }
  return url;
}

/**
 * `span`: o bloco tem a altura da seção inteira e a forma fica só no fim dele
 * (ver `spanSection` em Edges.tsx).
 */
export function edgeMask(variant: EdgeVariant, layer: "d" | "echo", height: number, down: boolean, flip: boolean, span = false): CSSProperties {
  const s = EDGE_SHAPES[variant];
  const k = height / s.h;
  const image = [shapeUrl(variant, layer, down, flip)];
  const size = [s.fit === "stretch" ? `100% ${height}px` : `${n(s.w * k)}px ${height}px`];
  const repeat = [s.fit === "stretch" ? "no-repeat" : `${s.fit} no-repeat`];
  const y = span ? "100%" : "0";
  const position = [s.fit === "repeat" ? `50% ${y}` : `0 ${y}`];
  if (s.base) {
    // Tira cheia numa camada própria: sem fresta entre um módulo e outro.
    image.push("linear-gradient(#000,#000)");
    size.push(`100% ${n(s.base * k)}px`);
    repeat.push("no-repeat");
    position.push(!down ? "0 100%" : span ? `0 calc(100% - ${n(height - s.base * k)}px)` : "0 0");
  }
  const css = { image: image.join(","), size: size.join(","), repeat: repeat.join(","), position: position.join(",") };
  return {
    maskImage: css.image,
    maskSize: css.size,
    maskRepeat: css.repeat,
    maskPosition: css.position,
    WebkitMaskImage: css.image,
    WebkitMaskSize: css.size,
    WebkitMaskRepeat: css.repeat,
    WebkitMaskPosition: css.position,
  };
}
