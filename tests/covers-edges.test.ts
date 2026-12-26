import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { COVER_PALETTES, COVER_PATTERNS, CoverArt, coverFromSeed, resolveCoverPattern } from "../src/covers/Covers.tsx";
import { EDGE_SHAPES, edgeMask, type EdgeVariant } from "../src/decor/edge-shapes.ts";

const lum = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const v = parseInt(hex.slice(i, i + 2), 16) / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a: string, b: string) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};

describe("capas", () => {
  it("texto branco sobre o véu passa de 7:1 em todas as cores", () => {
    for (const [tone, p] of Object.entries(COVER_PALETTES)) expect(contrast(p.veil, "#ffffff"), tone).toBeGreaterThan(7);
  });

  it("todo desenho usa só cores da paleta e sai igual com o mesmo seed", () => {
    for (const pattern of COVER_PATTERNS)
      for (const [tone, palette] of Object.entries(COVER_PALETTES)) {
        const draw = () => renderToStaticMarkup(createElement(CoverArt, { pattern, tone: tone as keyof typeof COVER_PALETTES, seed: "T-014" }));
        const svg = draw();
        expect(svg).toBe(draw());
        expect(svg).not.toMatch(/NaN|undefined|Infinity/);
        const allowed = new Set<string>(Object.values(palette));
        for (const [, color] of svg.matchAll(/(?:fill|stroke)="(#[0-9a-f]+)"/g)) expect(allowed.has(color), `${pattern} ${color}`).toBe(true);
      }
  });

  it("converte nomes antigos e aceita qualquer texto", () => {
    expect(resolveCoverPattern("gears")).toBe("bloom");
    expect(resolveCoverPattern("flow")).toBe("flow");
    for (const v of ["constructor", "", null, undefined]) expect(COVER_PATTERNS).toContain(resolveCoverPattern(v));
    expect(COVER_PATTERNS).toContain(coverFromSeed("Reunião 14").pattern);
  });
});

describe("bordas de seção", () => {
  const variants = Object.keys(EDGE_SHAPES) as EdgeVariant[];

  it("seguem as medidas da família", () => {
    for (const v of variants) {
      const s = EDGE_SHAPES[v];
      expect(s.h, v).toBeGreaterThanOrEqual(16);
      expect(s.h, v).toBeLessThanOrEqual(56);
      expect(s.w % 8, v).toBe(0);
      expect(s.d + (s.echo ?? ""), v).not.toMatch(/NaN|undefined/);
    }
  });

  it("a máscara cresce com a altura sem deformar", () => {
    const m = edgeMask("scallop", "d", 40, false, false);
    expect(m.maskSize).toBe("64px 40px,100% 8px");
  });

  it("o rasgo começa e termina na mesma altura", () => {
    const y = [...EDGE_SHAPES.torn.d.matchAll(/[ML](\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g)].map((m) => m[2]);
    expect(y.at(-1)).toBe(y[0]);
  });
});
