import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import pkg from "../package.json";

const files = readdirSync("src", { recursive: true, encoding: "utf8" }).filter((f) => /\.tsx?$/.test(f));
const known = new Set([...Object.keys(pkg.dependencies), ...Object.keys(pkg.peerDependencies)]);

describe("fronteira da biblioteca", () => {
  it("só importa de si mesma e das dependências declaradas", () => {
    for (const file of files) {
      const code = readFileSync(join("src", file), "utf8");
      for (const [, spec] of code.matchAll(/(?:\bfrom |\bimport\()["']([^"']+)["']/g)) {
        if (spec.startsWith(".")) {
          // O build troca .ts/.tsx por .js: sem a extensão, o import quebra em quem instala.
          expect(spec, file).toMatch(/\.tsx?$/);
          continue;
        }
        const name = spec.startsWith("@") ? spec.split("/").slice(0, 2).join("/") : spec.split("/")[0];
        expect(known.has(name), `${file} importa ${spec}`).toBe(true);
      }
    }
  });
});
