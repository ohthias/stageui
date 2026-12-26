"use client";

import { Search as Icon } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Button, EmptyState, Input } from "@robostage/stageui";
import { GROUPS } from "../catalog/names";

const plain = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

/** Índice de toda a biblioteca, filtrado enquanto a pessoa digita. */
export function Search() {
  const [q, setQ] = useState("");
  const term = plain(q.trim());
  const groups = GROUPS.map((g) => ({
    ...g,
    hits: g.items.flatMap((row) => row.map((name) => ({ name, anchor: row[0] as string }))).filter((h) => !term || plain(h.name).includes(term) || plain(g.title).includes(term)),
  })).filter((g) => g.hits.length);
  const count = groups.reduce((n, g) => n + g.hits.length, 0);
  return (
    <>
      <div className="max-w-xl">
        <label htmlFor="busca" className="mb-2 block font-bold">Buscar por nome ou grupo</label>
        <Input id="busca" type="search" icon={<Icon size={18} />} placeholder="Card, timer, borda…" value={q} onChange={(e) => setQ(e.target.value)} />
        <p role="status" className="mt-2 text-sm text-base-content/75">{count} {count === 1 ? "componente" : "componentes"}</p>
      </div>
      {!groups.length && <EmptyState title="Nada com esse nome" description="Tente uma parte da palavra, como card ou edge." action={<Button onClick={() => setQ("")}>Limpar busca</Button>} />}
      <div className="mt-10 space-y-12">
        {groups.map((g) => (
          <section key={g.id} className="grid gap-4 border-t border-base-content/20 pt-6 lg:grid-cols-[18rem_1fr] lg:gap-10">
            <div>
              <h2 className="text-3xl font-black tracking-tight"><Link href={`/componentes/${g.id}`} className="hover:text-primary">{g.title}</Link></h2>
              <p className="mt-2 leading-7 text-base-content/75">{g.about}</p>
            </div>
            <ul className="flex flex-wrap content-start gap-2">
              {g.hits.map((h) => (
                <li key={h.name}>
                  <Link href={`/componentes/${g.id}#${h.anchor}`} className="stage-noise block rounded-tl-lg rounded-br-lg bg-base-200 px-3 py-2 font-semibold transition-colors hover:bg-primary hover:text-primary-content">{h.name}</Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
