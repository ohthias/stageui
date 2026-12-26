#!/usr/bin/env node
/**
 * Troca os imports da cópia local (`@/components/stage/...`) pelos do pacote.
 *
 *   node node_modules/@robostage/stageui/scripts/migrate-imports.mjs [pasta] [--dry]
 *
 * Só mexe em caminhos de import (texto entre aspas); não apaga a pasta antiga
 * nem altera o que estiver dentro dela.
 */
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { extname, join, relative, resolve, sep } from "node:path";

const args = process.argv.slice(2);
const dry = args.includes("--dry");
const root = resolve(args.find((a) => !a.startsWith("--")) ?? ".");

const SKIP = new Set(["node_modules", ".git", ".next"]);
/** Saída de build e arquivos estáticos: só na raiz (existem pastas `public/` com código). */
const SKIP_ROOT = new Set(["dist", "out", "build", "public"]);
const EXT = new Set([".ts", ".tsx", ".mts", ".js", ".jsx", ".mjs", ".css", ".mdx"]);
const OLD_COPY = join(root, "components", "stage") + sep;

export function migrate(code) {
  return (
    code
      // Logo antigo (export default) → o Logo nomeado do pacote.
      .replace(
        /import (\w+) from (["'])(?:@\/components|(?:\.\.?\/)+(?:components\/)?)\/?stage\/layout\/Logo\2/g,
        (_, name, q) => `import { ${name === "Logo" ? "Logo" : `Logo as ${name}`} } from ${q}@robostage/stageui/layout/Brand${q}`,
      )
      .replace(/(["'])(?:@\/|(?:\.\.?\/)+)components\/stage\/stage\.css\1/g, "$1@robostage/stageui/styles.css$1")
      .replace(/(["'])@\/components\/stage(\/[^"']*)?\1/g, "$1@robostage/stageui$2$1")
  );
}

function* walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (SKIP.has(entry.name) || (dir === root && SKIP_ROOT.has(entry.name))) continue;
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(path);
    else if (entry.isFile() && EXT.has(extname(entry.name)) && !path.startsWith(OLD_COPY)) yield path;
  }
}

let changed = 0;
for (const file of walk(root)) {
  const before = readFileSync(file, "utf8");
  const after = migrate(before);
  if (after === before) continue;
  changed++;
  if (dry) console.log(relative(root, file));
  else writeFileSync(file, after);
}
console.log(`${changed} arquivo(s) ${dry ? "seriam alterados" : "alterados"}.`);
