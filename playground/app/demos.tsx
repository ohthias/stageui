"use client";

import { Play, Redo2, Save, Undo2 } from "lucide-react";
import { useState } from "react";
import {
  Button,
  CoverPicker,
  Cover,
  DataTable,
  Field,
  IconButton,
  Input,
  Panel,
  PropertyRow,
  Segmented,
  Stepper,
  SwitchRow,
  Tabs,
  ThemeToggle,
  ToolButton,
  ToolInput,
  ToolScope,
  Toolbar,
  ToolbarSpacer,
  setPerfPreference,
  useConfirm,
  useLowPower,
  useToast,
  type CoverValue,
} from "@robostage/stageui";

export function TopBar({ nav, version }: { nav: readonly (readonly [string, string])[]; version: string }) {
  return (
    <header data-site-nav className="sticky top-0 z-40 border-b border-base-300 bg-base-100/90 backdrop-blur perf-lite:bg-base-100">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-6">
        <a href="#conteudo" className="shrink-0 font-black italic">
          STAGE<span className="text-primary">UI</span> <span className="font-mono text-xs font-normal not-italic opacity-60">{version}</span>
        </a>
        <nav aria-label="Seções" className="no-scrollbar flex flex-1 gap-1 overflow-x-auto">
          {nav.map(([id, label]) => (
            <a key={id} href={`#${id}`} className="shrink-0 rounded px-2.5 py-1.5 text-sm font-medium hover:bg-base-200">
              {label}
            </a>
          ))}
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}

/** O modo leve desliga as texturas em aparelhos fracos: sem isto a vitrine pareceria quebrada. */
export function PerfSwitch() {
  const lite = useLowPower();
  if (!lite) return null;
  return (
    <p className="mt-6 flex flex-wrap items-center gap-3 text-sm">
      O modo leve está ligado neste aparelho, então as texturas não aparecem.
      <button type="button" className="btn btn-sm" onClick={() => setPerfPreference("full")}>
        Ver completo
      </button>
    </p>
  );
}

export function CoverDemo() {
  const [value, setValue] = useState<CoverValue>({ pattern: "mountains", tone: "secondary" });
  return (
    <div className="space-y-5">
      <Cover title="Plano da temporada" kicker="Projeto" pattern={value.pattern} tone={value.tone} ratio="3/1" />
      <CoverPicker value={value} onChange={setValue} />
    </div>
  );
}

export function Actions() {
  const { addToast } = useToast();
  const confirm = useConfirm();
  return (
    <div className="mt-8 flex flex-wrap items-center gap-4">
      <Button onClick={() => addToast("Round salvo.", "success")}>Salvar round</Button>
      <Button
        tone="secondary"
        onClick={async () => {
          if (await confirm({ title: "Excluir teste?", intent: "danger", message: "As execuções dele também saem." })) addToast("Teste excluído.", "info");
        }}
      >
        Excluir teste
      </Button>
      <Button tone="ghost" onClick={() => addToast("Não foi possível salvar.", "error")}>
        Simular erro
      </Button>
    </div>
  );
}

export function FormDemo() {
  const [runs, setRuns] = useState(5);
  const [notify, setNotify] = useState(true);
  const [league, setLeague] = useState("fll");
  return (
    <div className="mt-8 grid max-w-3xl gap-6 sm:grid-cols-2">
      <Field label="Nome do teste">
        <Input placeholder="Giro de 90°" />
      </Field>
      <div>
        <p className="mb-2 text-sm font-semibold">Execuções</p>
        <Stepper value={runs} onChange={setRuns} min={1} max={20} label="Execuções" />
      </div>
      <Tabs
        label="Liga"
        value={league}
        onChange={setLeague}
        tabs={[
          { value: "fll", label: "FLL" },
          { value: "obr", label: "OBR" },
          { value: "ftc", label: "FTC" },
        ]}
      />
      <SwitchRow label="Avisar a equipe" checked={notify} onChange={setNotify} />
    </div>
  );
}

const ROWS = [
  { id: "1", saida: "Saída 1", tempo: 24, pontos: 85 },
  { id: "2", saida: "Saída 2", tempo: 31, pontos: 120 },
  { id: "3", saida: "Saída 3", tempo: 18, pontos: 40 },
];

export function ToolDemo() {
  const [mode, setMode] = useState("editar");
  return (
    <ToolScope className="mt-8 grid gap-4 rounded-lg bg-base-100 p-4 text-base-content lg:grid-cols-[1fr_280px]">
      <div className="min-w-0 space-y-4">
        <Toolbar>
          <IconButton label="Desfazer" icon={<Undo2 />} />
          <IconButton label="Refazer" icon={<Redo2 />} />
          <Segmented
            label="Modo"
            value={mode}
            onChange={setMode}
            options={[
              { value: "editar", label: "Editar" },
              { value: "simular", label: "Simular" },
            ]}
          />
          <ToolbarSpacer />
          <ToolButton icon={<Play />}>Rodar</ToolButton>
          <ToolButton variant="primary" icon={<Save />}>
            Salvar
          </ToolButton>
        </Toolbar>
        <DataTable
          rows={ROWS}
          rowKey={(r) => r.id}
          columns={[
            { key: "saida", header: "Saída" },
            { key: "tempo", header: "Tempo (s)", align: "right" },
            { key: "pontos", header: "Pontos", align: "right" },
          ]}
        />
      </div>
      <Panel title="Propriedades">
        <PropertyRow label="Velocidade">
          <ToolInput defaultValue={60} suffix="%" aria-label="Velocidade" />
        </PropertyRow>
        <PropertyRow label="Giro">
          <ToolInput defaultValue={90} suffix="°" aria-label="Giro" />
        </PropertyRow>
      </Panel>
    </ToolScope>
  );
}
