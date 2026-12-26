"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Mascot, ScrollProgress, ThemeToggle, cn } from "@robostage/stageui";
import { REPO, VERSION } from "./links";

const NAV = [
  ["/#texturas", "Texturas"],
  ["/#aplicacoes", "Aplicações"],
  ["/#animacoes", "Animações"],
  ["/#instalar", "Instalar"],
  ["/componentes", "Componentes"],
] as const;

export function TopBar() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);
  const link = "rounded-tl-lg rounded-br-lg px-3 py-2 text-[15px] font-semibold transition-colors hover:bg-base-content/10";
  const items = NAV.map(([href, label]) => (
    <li key={href}>
      <Link
        href={href}
        onClick={() => setOpen(false)}
        aria-current={href === "/componentes" && path.startsWith(href) ? "page" : undefined}
        className={cn(link, "block aria-[current=page]:bg-primary aria-[current=page]:text-primary-content")}
      >
        {label}
      </Link>
    </li>
  ));
  return (
    <header data-site-nav className="stage-paper sticky top-0 z-50 border-b border-base-300 bg-base-100">
      <ScrollProgress />
      <nav aria-label="Principal" className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 sm:px-6">
        <Link href="/" className="mr-auto flex shrink-0 items-center gap-2" aria-label="Stage UI, página inicial">
          <Mascot size={38} />
          <span className="text-xl font-black uppercase italic tracking-tight">
            Stage<span className="text-primary">UI</span>
          </span>
          <span className="mt-1 hidden text-xs font-medium text-base-content/60 sm:inline">{VERSION}</span>
        </Link>
        <ul className="hidden items-center gap-1 lg:flex">{items}</ul>
        <a href={REPO} className={cn(link, "hidden sm:block")}>
          GitHub
        </a>
        <ThemeToggle />
        <button
          type="button"
          className="btn btn-square btn-ghost lg:hidden"
          aria-expanded={open}
          aria-controls="menu-site"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>
      <div id="menu-site" hidden={!open} className="border-t border-base-300 bg-base-100 px-4 py-3 lg:hidden">
        <ul className="space-y-1">
          {items}
          <li>
            <a href={REPO} className={cn(link, "block sm:hidden")}>
              GitHub
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
