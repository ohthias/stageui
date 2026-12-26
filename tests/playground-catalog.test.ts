import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { GROUPS } from "../playground/catalog/names.ts";

/** Peças de dentro da biblioteca, sem uso direto numa tela. */
const INTERNAL = new Set(["AnimatePresence", "LinkPendingIcon", "LinkPendingOverlay", "MediaEffectLayer", "MotionLazy", "MotionSpan"]);

describe("catálogo do playground", () => {
  const shown = GROUPS.flatMap((g) => g.items.flatMap((row) => [...row] as string[]));

  it("mostra todo componente que a biblioteca exporta", () => {
    const missing: string[] = [];
    for (const file of readdirSync("src", { recursive: true, encoding: "utf8" })) {
      if (!file.endsWith(".tsx")) continue;
      const code = readFileSync(join("src", file), "utf8");
      for (const [, name] of code.matchAll(/^export (?:function|const) ([A-Z][a-z]\w*)/gm)) {
        if (!INTERNAL.has(name) && !shown.includes(name)) missing.push(`${name} (${file})`);
      }
    }
    expect(missing).toEqual([]);
  });

  it("não repete nenhum nome", () => {
    expect(shown.filter((n, i) => shown.indexOf(n) !== i)).toEqual([]);
  });
});
