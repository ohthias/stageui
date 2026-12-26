import type { ReactNode } from "react";
import type { Tone } from "../lib.ts";

/* ------------------------------------------------------------------ */
/*  Desenhos das capas                                                 */
/*                                                                     */
/*  Cada cor tem uma paleta fechada de sete tons escolhidos juntos:    */
/*  três da mesma família (deep, bg, mid), dois claros (soft, cream),  */
/*  um contraste (pop, do lado oposto do círculo de cores) e o véu     */
/*  escuro do texto. Os desenhos só usam essas cores, cheias, sem      */
/*  transparência: é o que garante contraste e harmonia em qualquer    */
/*  combinação de desenho e cor, no tema claro e no escuro.            */
/* ------------------------------------------------------------------ */

export type CoverPalette = {
  bg: string;
  deep: string;
  mid: string;
  soft: string;
  cream: string;
  pop: string;
  /** Base do degradê sob o texto branco (contraste acima de 7:1). */
  veil: string;
};

export const COVER_PALETTES: Record<Tone, CoverPalette> = {
  primary: { bg: "#c92f2c", deep: "#7f1722", mid: "#ec6a45", soft: "#f6bd94", cream: "#fff0dc", pop: "#1d3b66", veil: "#3d0a12" },
  secondary: { bg: "#1f489f", deep: "#12275c", mid: "#4a7cd3", soft: "#a9c8f0", cream: "#fdf2dd", pop: "#f5784f", veil: "#0a173b" },
  accent: { bg: "#f6b731", deep: "#b85a17", mid: "#ee8b2b", soft: "#fddc8b", cream: "#fff7e1", pop: "#23508a", veil: "#4a2207" },
  info: { bg: "#3a86b7", deep: "#174a6e", mid: "#74b6d6", soft: "#c3e3ec", cream: "#fff4e2", pop: "#ef6f57", veil: "#0b2a42" },
  success: { bg: "#4a7a35", deep: "#234523", mid: "#86aa4c", soft: "#cfdf9f", cream: "#faf4dc", pop: "#f0983a", veil: "#122613" },
  warning: { bg: "#dd8430", deep: "#8a3f14", mid: "#f2ab56", soft: "#fad7a0", cream: "#fff4e2", pop: "#1f5a68", veil: "#401b07" },
  neutral: { bg: "#d8cdb6", deep: "#8b7757", mid: "#b9a785", soft: "#ece4d2", cream: "#fffcf4", pop: "#bf4a31", veil: "#3a2f20" },
  ink: { bg: "#2a2520", deep: "#14110e", mid: "#665844", soft: "#bfad8c", cream: "#f3e9d4", pop: "#dd4a35", veil: "#0b0907" },
  paper: { bg: "#f3ecdd", deep: "#cdbd9c", mid: "#dfd3ba", soft: "#e9dfca", cream: "#fffdf8", pop: "#c92f2c", veil: "#3a3022" },
};

export const COVER_PATTERNS = [
  "dunes",
  "mountains",
  "arches",
  "bauhaus",
  "terrazzo",
  "leaves",
  "cutouts",
  "flow",
  "sunrise",
  "tiles",
  "bloom",
  "weave",
] as const;
export type CoverPattern = (typeof COVER_PATTERNS)[number];

/** Nomes até a v0.10. Um valor salvo com o nome antigo abre o desenho mais próximo. */
const RENAMED: Record<string, CoverPattern> = {
  grid: "tiles",
  dots: "terrazzo",
  stripes: "weave",
  waves: "dunes",
  circuit: "flow",
  gears: "bloom",
  blocks: "bauhaus",
  orbit: "arches",
  topo: "mountains",
  confetti: "cutouts",
  arena: "leaves",
  halftone: "sunrise",
};

/** Aceita qualquer texto (banco, URL) e devolve sempre um desenho que existe. */
export function resolveCoverPattern(value: string | null | undefined): CoverPattern {
  if (value && (COVER_PATTERNS as readonly string[]).includes(value)) return value as CoverPattern;
  return (value && Object.prototype.hasOwnProperty.call(RENAMED, value) && RENAMED[value]) || "dunes";
}

/** Hash estável de texto → número. */
export function hashSeed(text: string) {
  let h = 2166136261;
  for (const ch of text) h = Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0;
  return h;
}

/** Gerador pseudo-aleatório estável (mulberry32). */
export function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const W = 800;
export const H = 450;

type R = () => number;
const f = (v: number) => String(Math.round(v * 10) / 10);
const TAU = Math.PI * 2;
const disc = (x: number, y: number, r: number) => `M${f(x - r)} ${f(y)}a${f(r)} ${f(r)} 0 1 0 ${f(r * 2)} 0a${f(r)} ${f(r)} 0 1 0 ${f(-r * 2)} 0Z`;

/** Curva fechada que passa macia pelos pontos (Catmull-Rom → Bézier). */
function smooth(p: [number, number][], closed = true) {
  const at = (i: number) => (closed ? p[(i + p.length) % p.length] : p[Math.max(0, Math.min(p.length - 1, i))]);
  let d = `M${f(p[0][0])} ${f(p[0][1])}`;
  for (let i = 0; i < (closed ? p.length : p.length - 1); i++) {
    const [a, b, c, e] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`;
  }
  return closed ? `${d}Z` : d;
}

/** Junta tudo que tem a mesma cor num <path> só, na ordem em que a cor aparece. */
const layers = (list: [string, string][]): ReactNode => list.map(([fill, d], i) => <path key={i} fill={fill} d={d} />);

const ART: Record<CoverPattern, (r: R, c: CoverPalette) => ReactNode> = {
  /** Dunas: faixas de areia em degradê de tons, com um sol. */
  dunes(r, c) {
    const sunX = W * (0.6 + r() * 0.22);
    const phase = r() * TAU;
    const dune = (y: number, amp: number, k: number, len: number) => {
      const pts: [number, number][] = [];
      for (let x = -80; x <= W + 80; x += 80) pts.push([x, y + Math.sin(x / len + phase + k * 1.9) * amp + Math.sin(x / (len * 0.45) + k) * amp * 0.25]);
      return `${smooth(pts, false)}V${H}H-80Z`;
    };
    return layers([
      [c.soft, disc(sunX, 128, 92)],
      [c.cream, disc(sunX, 128, 62)],
      [c.mid, dune(200, 34, 0, 150)],
      [c.pop, dune(262, 30, 1, 170)],
      [c.soft, dune(296, 30, 1.25, 165)],
      [c.mid, dune(338, 26, 2.2, 190)],
      [c.deep, dune(392, 24, 3.1, 175)],
    ]);
  },

  /** Montanhas: planos que escurecem para a frente, com face iluminada. */
  mountains(r, c) {
    const moonX = W * (0.2 + r() * 0.5);
    const range = (peaks: number, base: number, top: number, shift: number) => {
      const step = W / peaks;
      let body = `M-60 ${H}`;
      let lit = "";
      for (let i = -1; i <= peaks; i++) {
        const x0 = i * step + shift;
        const px = x0 + step * (0.42 + r() * 0.16);
        const py = top + r() * (base - top) * 0.45;
        const x1 = x0 + step;
        body += `L${f(x0)} ${base}L${f(px)} ${f(py)}L${f(x1)} ${base}`;
        const k = (H - py) / (base - py);
        const fx = px - step * 0.06;
        lit += `M${f(px)} ${f(py)}L${f(px + (x0 - px) * k)} ${H}H${f(fx + step * 0.05)}L${f(fx + step * 0.1)} ${f(py + (H - py) * 0.5)}L${f(fx - step * 0.02)} ${f(py + (H - py) * 0.26)}Z`;
      }
      return [`${body}V${H}Z`, lit];
    };
    const far = range(5, 330, 140, -40);
    const near = range(3, 440, 200, 30);
    return layers([
      [c.soft, disc(moonX, 104, 64)],
      [c.cream, disc(moonX, 104, 44)],
      [c.mid, far[0]],
      [c.soft, far[1]],
      [c.deep, near[0]],
      [c.pop, near[1]],
    ]);
  },

  /** Arcos: arco-íris concêntricos apoiados em alturas diferentes. */
  arches(r, c) {
    const order = [c.deep, c.pop, c.cream, c.mid, c.soft];
    const out: [string, string][] = [];
    const arch = (cx: number, base: number, R: number, bands: number, turn: number) => {
      const step = R / (bands + 0.6);
      for (let i = 0; i < bands; i++) {
        const q = R - i * step;
        out.push([order[(i + turn) % order.length], `M${f(cx - q)} ${H}V${f(base)}A${f(q)} ${f(q)} 0 0 1 ${f(cx + q)} ${f(base)}V${H}Z`]);
      }
      const q = R - bands * step;
      out.push([c.bg, `M${f(cx - q)} ${H}V${f(base)}A${f(q)} ${f(q)} 0 0 1 ${f(cx + q)} ${f(base)}V${H}Z`]);
    };
    const s = Math.floor(r() * 3);
    arch(620, 290, 232, 5, 0);
    arch(196, 390, 196, 4, 1 + s);
    arch(432, 446, 112, 3, 3 + s);
    out.push([c.cream, disc(120 + r() * 180, 92, 34)]);
    return layers(out);
  },

  /** Bauhaus: grade de quartos de círculo, meias-luas e discos. */
  bauhaus(r, c) {
    const S = 100;
    const pairs: [string, string][] = [
      [c.bg, c.cream],
      [c.deep, c.mid],
      [c.soft, c.pop],
      [c.mid, c.deep],
      [c.cream, c.bg],
      [c.pop, c.soft],
      [c.bg, c.soft],
      [c.deep, c.cream],
    ];
    const out: [string, string][] = [];
    let last = -1;
    const above: number[] = [];
    for (let j = 0; j < 5; j++)
      for (let i = 0; i < 8; i++) {
        let p = Math.floor(r() * pairs.length);
        while (p === last || p === above[i]) p = (p + 3) % pairs.length;
        last = above[i] = p;
        const [back, front] = pairs[p];
        const x = i * S;
        const y = j * S - 25;
        out.push([back, `M${x} ${y}h${S}v${S}h-${S}Z`]);
        const [x1, y1] = [x + S, y + S];
        const shapes = [
          `M${x} ${y}H${x1}A${S} ${S} 0 0 1 ${x} ${y1}Z`,
          `M${x1} ${y}V${y1}A${S} ${S} 0 0 1 ${x} ${y}Z`,
          `M${x1} ${y1}H${x}A${S} ${S} 0 0 1 ${x1} ${y}Z`,
          `M${x} ${y1}V${y}A${S} ${S} 0 0 1 ${x1} ${y1}Z`,
          `M${x} ${y}H${x1}A50 50 0 0 1 ${x} ${y}ZM${x} ${y + 50}H${x1}A50 50 0 0 1 ${x} ${y + 50}Z`,
          disc(x + 50, y + 50, 34),
          `M${x} ${y1}L${x1} ${y}V${y1}Z`,
        ];
        out.push([front, shapes[Math.floor(r() * shapes.length)]]);
      }
    return layers(out);
  },

  /** Granilite: lascas de pedra bem distribuídas, em três tamanhos. */
  terrazzo(r, c) {
    const fills = [c.cream, c.deep, c.soft, c.pop, c.mid];
    const by = fills.map(() => "");
    const placed: [number, number, number][] = [];
    for (let i = 0; i < 900 && placed.length < 120; i++) {
      const R = placed.length < 16 ? 34 + r() * 16 : placed.length < 54 ? 15 + r() * 10 : 5 + r() * 6;
      const x = r() * W;
      const y = r() * H;
      if (placed.some(([a, b, q]) => Math.hypot(a - x, b - y) < q + R + 7)) continue;
      const k = placed.length % 11 === 3 ? 3 : [0, 1, 2, 4][placed.length % 4];
      placed.push([x, y, R]);
      const sides = 5 + Math.floor(r() * 3);
      const turn = r() * TAU;
      const flat = 0.62 + r() * 0.3;
      for (let s = 0; s < sides; s++) {
        const a = (s / sides) * TAU + r() * 0.35;
        const q = R * (0.82 + r() * 0.2);
        const [u, v] = [Math.cos(a) * q, Math.sin(a) * q * flat];
        by[k] += `${s ? "L" : "M"}${f(x + u * Math.cos(turn) - v * Math.sin(turn))} ${f(y + u * Math.sin(turn) + v * Math.cos(turn))}`;
      }
      by[k] += "Z";
    }
    return by.map((d, i) => <path key={i} d={d} fill={fills[i]} stroke={fills[i]} strokeWidth={4} strokeLinejoin="round" />);
  },

  /** Folhagem: ramos grandes entrando pelas bordas. */
  leaves(r, c) {
    const leaf = (x: number, y: number, a: number, L: number, w: number) => {
      const [u, v] = [Math.cos(a), Math.sin(a)];
      const p = (t: number, s: number) => `${f(x + u * L * t - v * w * s)} ${f(y + v * L * t + u * w * s)}`;
      return `M${p(0, 0)}C${p(0.25, 0.9)} ${p(0.7, 0.8)} ${p(1, 0)}C${p(0.7, -0.8)} ${p(0.25, -0.9)} ${p(0, 0)}Z`;
    };
    const branch = (x: number, y: number, a: number, L: number, pairs: number, fill: string, stem: string, key: string) => {
      let d = "";
      const [u, v] = [Math.cos(a), Math.sin(a)];
      for (let i = 0; i < pairs; i++) {
        const t = 0.16 + (i / pairs) * 0.8;
        const size = L * 0.34 * (1 - t * 0.5);
        const [px, py] = [x + u * L * t, y + v * L * t];
        d += leaf(px, py, a + 0.82, size, size * 0.2) + leaf(px, py, a - 0.82, size, size * 0.2);
      }
      d += leaf(x + u * L * 0.92, y + v * L * 0.92, a, L * 0.24, L * 0.06);
      return (
        <g key={key}>
          <path d={d} fill={fill} />
          <path d={`M${f(x)} ${f(y)}L${f(x + u * L)} ${f(y + v * L)}`} stroke={stem} strokeWidth={4} strokeLinecap="round" />
        </g>
      );
    };
    const j = () => (r() - 0.5) * 0.24;
    return (
      <>
        <path d={disc(W * 0.52, H * 0.44, 118)} fill={c.soft} />
        {branch(-30, 330, -0.62 + j(), 420, 6, c.deep, c.bg, "a")}
        {branch(830, 90, 2.62 + j(), 430, 6, c.mid, c.bg, "b")}
        {branch(250, 500, -1.28 + j(), 330, 6, c.pop, c.bg, "c")}
        {branch(610, 500, -1.75 + j(), 350, 6, c.cream, c.mid, "d")}
        {branch(-20, 20, 0.5 + j(), 240, 5, c.mid, c.bg, "e")}
        {branch(850, 420, -2.7 + j(), 250, 5, c.deep, c.bg, "f")}
      </>
    );
  },

  /** Recortes: formas de papel cortado à tesoura, sobre blocos de cor. */
  cutouts(r, c) {
    const blob = (x: number, y: number, R: number, lobes: number, depth: number) => {
      const pts: [number, number][] = [];
      const turn = r() * TAU;
      const m = lobes * 4;
      for (let i = 0; i < m; i++) {
        const a = turn + (i / m) * TAU;
        const q = R * (1 + (i % 4 < 2 ? depth : -depth) + (r() - 0.5) * 0.1);
        pts.push([x + Math.cos(a) * q, y + Math.sin(a) * q]);
      }
      return smooth(pts);
    };
    const cut = 230 + r() * 70;
    return layers([
      [c.soft, `M0 0H${f(cut)}L${f(cut - 26)} 238H0Z`],
      [c.deep, `M${f(cut + 236)} 0H${W}V252L${f(cut + 250)} 236Z`],
      [c.mid, `M${f(cut - 26)} 238L${f(cut + 250)} 236L${f(cut + 236)} ${H}H${f(cut - 12)}Z`],
      [c.bg, blob(cut * 0.48, 118, 78, 6, 0.24)],
      [c.cream, blob(cut + 112, 116, 74, 5, 0.3)],
      [c.pop, blob(cut + 372, 122, 88, 7, 0.26)],
      [c.cream, blob(cut * 0.46, 346, 82, 7, 0.28)],
      [c.deep, blob(cut + 112, 344, 70, 4, 0.32)],
      [c.soft, blob(cut + 372, 350, 84, 6, 0.26)],
      [c.bg, disc(cut + 372, 350, 20)],
      [c.soft, disc(cut * 0.48, 118, 19)],
      [c.deep, disc(cut + 372, 122, 20)],
    ]);
  },

  /** Fluxo: fitas paralelas que correm juntas, como mármore ou madeira. */
  flow(r, c) {
    const fills = [c.deep, c.bg, c.mid, c.bg, c.soft, c.cream, c.pop, c.deep, c.bg, c.mid, c.soft, c.bg, c.deep];
    const p1 = r() * TAU;
    const p2 = r() * TAU;
    const edge = (k: number): [number, number][] => {
      const pts: [number, number][] = [];
      for (let x = -80; x <= W + 80; x += 55) {
        const t = x / W;
        pts.push([x, -110 + k * 52 + Math.sin(t * 4.6 + p1 + k * 0.13) * 62 + Math.sin(t * 9 + p2 - k * 0.22) * 20 + t * 40]);
      }
      return pts;
    };
    return layers(fills.map((fill, k) => [fill, `${smooth(edge(k), false)}V${H}H-80Z`]));
  },

  /** Nascer do sol: raios largos e discos sobre o horizonte. */
  sunrise(r, c) {
    const cx = W * (0.36 + r() * 0.28);
    const cy = 318;
    const rays = 26;
    const turn = r() * 0.2;
    let a = "";
    for (let i = 0; i < rays; i += 2) {
      const [s, e] = [turn + (i / rays) * TAU, turn + ((i + 1) / rays) * TAU];
      a += `M${f(cx)} ${cy}L${f(cx + Math.cos(s) * 900)} ${f(cy + Math.sin(s) * 900)}L${f(cx + Math.cos(e) * 900)} ${f(cy + Math.sin(e) * 900)}Z`;
    }
    let ripples = "";
    for (let i = 0; i < 5; i++) {
      const w = 178 - i * 30;
      const y = 338 + i * 21;
      ripples += `M${f(cx - w)} ${y}H${f(cx + w)}a4.5 4.5 0 0 1 0 9H${f(cx - w)}a4.5 4.5 0 0 1 0 -9Z`;
    }
    return layers([
      [c.mid, a],
      [c.soft, disc(cx, cy, 186)],
      [c.pop, disc(cx, cy, 146)],
      [c.cream, disc(cx, cy, 104)],
      [c.deep, `M0 ${cy}H${W}V${H}H0Z`],
      [c.soft, ripples],
    ]);
  },

  /** Azulejos: dois módulos que se completam nos cantos. */
  tiles(r, c) {
    const S = 100;
    const swap = r() > 0.5;
    let petals = "";
    let corners = "";
    let rings = "";
    let dots = "";
    let alt = "";
    for (let j = 0; j < 5; j++)
      for (let i = 0; i < 8; i++) {
        const x = i * S;
        const y = j * S - 25;
        const [mx, my] = [x + 50, y + 50];
        if ((i + j) % 2) {
          alt += `M${x} ${y}h${S}v${S}h-${S}Z`;
          for (const [px, py, sx, sy] of [
            [x, y, 1, 1],
            [x + S, y, -1, 1],
            [x + S, y + S, -1, -1],
            [x, y + S, 1, -1],
          ])
            corners += `M${px} ${py}H${px + 40 * sx}A40 40 0 0 ${sx * sy > 0 ? 1 : 0} ${px} ${py + 40 * sy}Z`;
          rings += disc(mx, my, 15);
        } else {
          for (const [dx, dy] of [
            [1, 1],
            [-1, 1],
            [-1, -1],
            [1, -1],
          ])
            petals += `M${mx} ${my}C${mx + 8 * dx} ${my + 40 * dy} ${mx + 26 * dx} ${my + 46 * dy} ${mx + 46 * dx} ${my + 46 * dy}C${mx + 46 * dx} ${my + 26 * dy} ${mx + 40 * dx} ${my + 8 * dy} ${mx} ${my}Z`;
          dots += disc(mx, my, 10);
        }
      }
    return layers([
      [swap ? c.deep : c.cream, alt],
      [c.soft, petals],
      [swap ? c.mid : c.deep, corners],
      [c.pop, rings + dots],
    ]);
  },

  /** Flores: pétalas grandes e chapadas, algumas saindo da moldura. */
  bloom(r, c) {
    const flower = (x: number, y: number, R: number, petals: number, fill: string, core: string, eye: string, key: number) => {
      const turn = r() * TAU;
      let d = "";
      for (let i = 0; i < petals; i++) {
        const a = turn + (i / petals) * TAU;
        const w = (Math.PI / petals) * 0.94;
        const at = (q: number, b: number) => `${f(x + Math.cos(a + b) * R * q)} ${f(y + Math.sin(a + b) * R * q)}`;
        d += `M${f(x)} ${f(y)}L${at(0.62, -w)}C${at(1.02, -w * 1.05)} ${at(1.08, -w * 0.4)} ${at(1, 0)}C${at(1.08, w * 0.4)} ${at(1.02, w * 1.05)} ${at(0.62, w)}Z`;
      }
      return (
        <g key={key}>
          <path d={d} fill={fill} />
          <path d={disc(x, y, R * 0.3)} fill={core} />
          <path d={disc(x, y, R * 0.13)} fill={eye} />
        </g>
      );
    };
    const j = () => (r() - 0.5) * 34;
    return [
      flower(150 + j(), 120 + j(), 142, 8, c.cream, c.pop, c.cream, 0),
      flower(640 + j(), 330 + j(), 168, 9, c.mid, c.cream, c.deep, 1),
      flower(410 + j(), 150 + j(), 104, 7, c.deep, c.soft, c.deep, 2),
      flower(330 + j(), 392 + j(), 122, 8, c.soft, c.deep, c.cream, 3),
      flower(690 + j(), 62 + j(), 98, 8, c.pop, c.cream, c.pop, 4),
      flower(60 + j(), 392 + j(), 92, 7, c.mid, c.deep, c.soft, 5),
    ];
  },

  /** Trama: fitas largas que passam por cima e por baixo. */
  weave(r, c) {
    const S = 80;
    const G = 7;
    const o = Math.floor(r() * 4);
    const warp = [c.mid, c.cream, c.mid, c.pop];
    const weft = [c.deep, c.soft];
    const under = warp.map(() => "");
    const over = warp.map(() => "");
    const across = weft.map(() => "");
    for (let i = -2; i < 12; i++) {
      const k = (i + 4 + o) % 4;
      under[k] += `M${i * S + G} -160h${S - G * 2}v800h-${S - G * 2}Z`;
      // Trechos em que a fita vertical passa por cima.
      for (let j = -2; j < 8; j++) if ((i + j) % 2) over[k] += `M${i * S + G} ${j * S}h${S - G * 2}v${S}h-${S - G * 2}Z`;
    }
    for (let j = -2; j < 8; j++) across[(j + 2) % 2] += `M-160 ${j * S + G}h1120v${S - G * 2}h-1120Z`;
    const out = layers([...warp.map((w, k): [string, string] => [w, under[k]]), ...weft.map((w, k): [string, string] => [w, across[k]]), ...warp.map((w, k): [string, string] => [w, over[k]])]);
    return <g transform={`rotate(-14 ${W / 2} ${H / 2}) translate(0 -40)`}>{out}</g>;
  },
};

export function drawCover(pattern: CoverPattern, palette: CoverPalette, seed: string): ReactNode {
  return ART[pattern](rng(hashSeed(seed + pattern)), palette);
}
