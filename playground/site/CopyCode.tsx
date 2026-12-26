"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";
import { cn, useToast } from "@robostage/stageui";

export function useCopy() {
  const [copied, setCopied] = useState(false);
  const { addToast } = useToast();
  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(t);
  }, [copied]);
  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      addToast("O navegador não deixou copiar. Selecione o texto e copie.", "error");
    }
  };
  return [copied, copy] as const;
}

/** Bloco de código escuro com botão de copiar. */
export function CopyCode({ code, className, wrap }: { code: string; className?: string; wrap?: boolean }) {
  const [copied, copy] = useCopy();
  return (
    <div className={cn("stage-night stage-noise stage-corner flex min-w-0 items-start gap-2 py-2 pl-4 pr-2", className)}>
      <pre tabIndex={0} className={cn("min-w-0 flex-1 overflow-x-auto py-2 font-mono text-[13px] leading-6", wrap && "whitespace-pre-wrap break-words")}>
        <code>{code}</code>
      </pre>
      <button
        type="button"
        onClick={() => copy(code)}
        className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-tl-lg rounded-br-lg transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-accent"
        aria-label={copied ? "Copiado" : "Copiar código"}
      >
        {copied ? <Check size={17} className="text-accent" /> : <Copy size={17} />}
      </button>
      <span role="status" className="sr-only">{copied ? "Código copiado" : ""}</span>
    </div>
  );
}
