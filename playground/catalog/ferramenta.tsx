"use client";

import { Bot, Copy, Folder, Grid3x3, Inbox, MousePointer2, Pencil, Play, Redo2, Route, Save, Trash2, Undo2 } from "lucide-react";
import { useState } from "react";
import { DataTable, IconButton, InfoTile, InlineAlert, KeyValue, ListGroup, ListItem, MoveSelect, Panel, PlainCard, PropertyRow, Segmented, ShortcutsDialog, ToolBadge, ToolButton, ToolConfirmDialog, ToolDialog, ToolEmpty, ToolInput, ToolMenu, ToolScope, ToolSection, ToolSelect, ToolSwitch, ToolTabs, Toolbar, ToolbarDivider, ToolbarGroup, ToolbarSpacer, useToast } from "@robostage/stageui";
import { ActionButton, IconToggle, PanelCard, SliderRow } from "@robostage/stageui/tool/panel-kit";
import { DemoList, type Demo } from "./DemoList";
import { groupOf, type DemoKey } from "./names";
import { RUNS } from "./shared";

/** Tela de trabalho: fundo liso dentro da moldura de papel. */
const Desk = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <ToolScope className={`w-full rounded-lg border border-base-300 bg-base-100 p-4 ${className}`}>{children}</ToolScope>
);
const flex = "flex flex-wrap items-center gap-2";

function Seg() {
  const [v, setV] = useState("editar");
  return <Desk className={flex}><Segmented label="Modo" value={v} onChange={setV} options={[{ value: "editar", label: "Editar" }, { value: "simular", label: "Simular" }, { value: "ver", label: "Ver" }]} /></Desk>;
}
function Sw() {
  const [v, setV] = useState(true);
  return <Desk><ToolSwitch label="Mostrar grade" checked={v} onChange={setV} /></Desk>;
}
function TabsDemo() {
  const [v, setV] = useState("saidas");
  return <Desk><ToolTabs label="Painel" value={v} onChange={setV} tabs={[{ value: "saidas", label: "Saídas", count: 3 }, { value: "notas", label: "Notas" }]} /></Desk>;
}
function List() {
  const [v, setV] = useState("1");
  return <Desk><ListGroup label="Saídas">{RUNS.map((r) => <ListItem key={r.id} leading={<Route size={16} />} title={r.saida} description={`${r.tempo} s`} meta={`${r.pontos} pts`} selected={v === r.id} onClick={() => setV(r.id)} />)}</ListGroup></Desk>;
}
function Table() {
  const [sel, setSel] = useState<string>();
  return <Desk><DataTable rows={RUNS} rowKey={(r) => r.id} selectedKey={sel} onRowClick={(r) => setSel(r.id)} columns={[{ key: "saida", header: "Saída", sortValue: (r) => r.saida }, { key: "tempo", header: "Tempo (s)", align: "right", sortValue: (r) => r.tempo }, { key: "pontos", header: "Pontos", align: "right", sortValue: (r) => r.pontos }]} /></Desk>;
}
function MenuDemo() {
  const { addToast } = useToast();
  return <Desk className="min-h-52"><ToolMenu label="Mais ações" items={[{ label: "Duplicar", icon: <Copy size={14} />, onSelect: () => addToast("Duplicado (demonstração).", "success") }, "divider", { label: "Excluir", icon: <Trash2 size={14} />, danger: true, onSelect: () => addToast("Excluído (demonstração).", "info") }]} /></Desk>;
}
function Move() {
  const [v, setV] = useState("Fazer");
  return <Desk className={flex}><span className="text-sm">Coluna: <strong>{v}</strong></span><MoveSelect label="Mover para" options={["Fazer", "Fazendo", "Feito"].map((x) => ({ value: x, label: x }))} onMove={setV} /></Desk>;
}
function Dlg() {
  const [open, setOpen] = useState(false);
  const body = <PropertyRow label="Nome"><ToolInput defaultValue="Saída 2" aria-label="Nome" /></PropertyRow>;
  return <div className="space-y-4"><ToolDialog inline open onClose={() => {}} title="Renomear saída" footer={<ToolButton variant="primary">Salvar</ToolButton>}>{body}</ToolDialog><Desk><ToolButton onClick={() => setOpen(true)}>Abrir de verdade</ToolButton></Desk><ToolDialog open={open} onClose={() => setOpen(false)} title="Renomear saída" footer={<ToolButton variant="primary" onClick={() => setOpen(false)}>Salvar</ToolButton>}>{body}</ToolDialog></div>;
}
function ConfirmDlg() {
  const [open, setOpen] = useState(false);
  return <Desk><ToolButton variant="danger" icon={<Trash2 />} onClick={() => setOpen(true)}>Excluir saída</ToolButton><ToolConfirmDialog open={open} title="Excluir saída?" message="Não dá para desfazer." confirmLabel="Excluir" intent="danger" onConfirm={() => setOpen(false)} onCancel={() => setOpen(false)} /></Desk>;
}
function Keys() {
  const [open, setOpen] = useState(false);
  return <Desk><ToolButton onClick={() => setOpen(true)}>Ver atalhos</ToolButton><ShortcutsDialog open={open} onClose={() => setOpen(false)} groups={[{ title: "Edição", items: [{ keys: ["Ctrl", "Z"], label: "Desfazer" }, { keys: ["R"], label: "Desenhar rota" }] }]} /></Desk>;
}
function Kit() {
  const [on, setOn] = useState(true);
  const [z, setZ] = useState(60);
  return <Desk><PanelCard><div className={flex}><IconToggle active={on} onClick={() => setOn((x) => !x)} Icon={Grid3x3} label="Grade" showLabel /><ActionButton label="Salvar" Icon={Save} variant="primary" onClick={() => {}} /></div><SliderRow label="Zoom" value={z} min={10} max={200} display={`${z}%`} onChange={setZ} /></PanelCard></Desk>;
}

const demos: Record<DemoKey<"ferramenta">, Demo> = {
  ToolButton: { about: "Botão compacto. O ToolScope tira a textura em volta.", code: `<ToolScope>
  <ToolButton variant="primary" icon={<Save />}>Salvar</ToolButton>
</ToolScope>`, el: () => <Desk className={flex}><ToolButton variant="primary" icon={<Save />}>Salvar</ToolButton><ToolButton variant="secondary">Comparar</ToolButton><ToolButton>Exportar</ToolButton><ToolButton variant="ghost">Pular</ToolButton><ToolButton variant="danger">Excluir</ToolButton></Desk> },
  IconButton: { about: "Só ícone, com rótulo e dica.", code: `<IconButton label="Desenhar rota" icon={<Route />} active />`, el: () => <Desk className={flex}><IconButton label="Selecionar" icon={<MousePointer2 />} /><IconButton label="Desenhar rota" icon={<Route />} active /><IconButton label="Escrever" icon={<Pencil />} /></Desk> },
  Toolbar: { wide: true, about: "Barra de ferramentas com grupos e espaço.", code: `<Toolbar>
  <ToolbarGroup><IconButton label="Desfazer" icon={<Undo2 />} /></ToolbarGroup>
  <ToolbarDivider />
  <ToolbarSpacer />
  <ToolButton variant="primary">Salvar</ToolButton>
</Toolbar>`, el: () => <Desk className="p-0!"><Toolbar><ToolbarGroup><IconButton label="Desfazer" icon={<Undo2 />} /><IconButton label="Refazer" icon={<Redo2 />} /></ToolbarGroup><ToolbarDivider /><IconButton label="Rota" icon={<Route />} active /><ToolbarSpacer /><ToolButton icon={<Play />}>Rodar</ToolButton><ToolButton variant="primary" icon={<Save />}>Salvar</ToolButton></Toolbar></Desk> },
  Panel: { about: "Painel lateral, que pode recolher.", code: `<Panel title="Propriedades" collapsible>…</Panel>`, el: () => <Desk><Panel title="Propriedades" collapsible><p className="text-sm">Nada selecionado.</p></Panel></Desk> },
  ToolSection: { about: "Subgrupo dentro de um painel.", code: `<ToolSection title="Movimento">…</ToolSection>`, el: () => <Desk><ToolSection title="Movimento"><p className="text-sm">Reta, curva e giro.</p></ToolSection></Desk> },
  ToolInput: { about: "Campos compactos com rótulo ao lado.", code: `<PropertyRow label="Velocidade"><ToolInput suffix="%" defaultValue={60} /></PropertyRow>`, el: () => <Desk className="space-y-2"><PropertyRow label="Velocidade"><ToolInput suffix="%" defaultValue={60} aria-label="Velocidade" /></PropertyRow><PropertyRow label="Anexo"><ToolSelect aria-label="Anexo"><option>Garra</option><option>Pá</option></ToolSelect></PropertyRow></Desk> },
  Segmented: { about: "Troca de modo.", code: `<Segmented label="Modo" value={modo} onChange={setModo} options={[…]} />`, el: Seg },
  ToolSwitch: { about: "Liga e desliga em uma linha.", code: `<ToolSwitch label="Mostrar grade" checked={on} onChange={setOn} />`, el: Sw },
  ToolTabs: { about: "Abas com contagem.", code: `<ToolTabs label="Painel" value={aba} onChange={setAba} tabs={[{ value: "saidas", label: "Saídas", count: 3 }]} />`, el: TabsDemo },
  ToolBadge: { about: "Marca pequena de estado.", code: `<ToolBadge tone="success" dot>Salvo</ToolBadge>`, el: () => <Desk className={flex}><ToolBadge tone="success" dot>Salvo</ToolBadge><ToolBadge tone="warning">Rascunho</ToolBadge><ToolBadge>v4</ToolBadge></Desk> },
  ListItem: { about: "Lista selecionável.", code: `<ListGroup label="Saídas"><ListItem title="Saída 1" meta="85 pts" selected onClick={…} /></ListGroup>`, el: List },
  InfoTile: { about: "Número pequeno de painel.", code: `<InfoTile label="Tempo" value={24} unit="s" trend="down" />`, el: () => <Desk className="grid grid-cols-2 gap-3"><InfoTile label="Tempo" value={24} unit="s" hint="menos 7 s" trend="down" /><InfoTile label="Pontos" value={120} hint="mais 35" trend="up" /></Desk> },
  PlainCard: { about: "Card liso para grades de arquivos.", code: `<PlainCard title="Bitzinho v4" description="Atualizado hoje" />`, el: () => <Desk><PlainCard title="Bitzinho v4" description="Atualizado hoje" media={<div className="grid h-20 place-items-center bg-base-200"><Bot /></div>} /></Desk> },
  InlineAlert: { about: "Aviso dentro da tela.", code: `<InlineAlert type="warning" title="Sem conexão">…</InlineAlert>`, el: () => <Desk className="space-y-2"><InlineAlert type="warning" title="Sem conexão">As mudanças ficam neste aparelho.</InlineAlert><InlineAlert type="success">Rota salva.</InlineAlert></Desk> },
  ToolEmpty: { about: "Estado vazio de painel.", code: `<ToolEmpty icon={<Inbox />} title="Nenhuma saída" />`, el: () => <Desk><ToolEmpty icon={<Inbox />} title="Nenhuma saída" description="Desenhe a primeira na mesa." action={<ToolButton>Desenhar</ToolButton>} /></Desk> },
  KeyValue: { about: "Lista de atributos.", code: `<KeyValue items={[{ label: "Motores", value: 4 }]} />`, el: () => <Desk><KeyValue items={[{ label: "Motores", value: 4 }, { label: "Sensores", value: 3 }, { label: "Pasta", value: <span className="inline-flex items-center gap-1"><Folder size={14} />Regional</span> }]} /></Desk> },
  DataTable: { wide: true, about: "Tabela com ordenação e seleção pelo teclado.", code: `<DataTable rows={saidas} rowKey={(r) => r.id} columns={[{ key: "tempo", header: "Tempo", sortValue: (r) => r.tempo }]} onRowClick={abrir} />`, el: Table },
  ToolMenu: { about: "Menu de ações.", code: `<ToolMenu label="Mais ações" items={[{ label: "Duplicar", onSelect: duplicar }, "divider", …]} />`, el: MenuDemo },
  MoveSelect: { about: "Move entre colunas sem precisar arrastar.", code: `<MoveSelect label="Mover para" options={colunas} onMove={mover} />`, el: Move },
  ToolDialog: { about: "Diálogo sóbrio, com o mesmo cuidado de teclado do Modal.", code: `<ToolDialog open={open} onClose={close} title="Renomear saída" footer={…}>…</ToolDialog>`, el: Dlg },
  ToolConfirmDialog: { about: "Confirmação. Com useToolConfirm, vira uma linha.", code: `const { confirm, dialog } = useToolConfirm();`, el: ConfirmDlg },
  ShortcutsDialog: { about: "Lista de atalhos do app.", code: `<ShortcutsDialog open={open} onClose={close} groups={[{ title: "Edição", items: [{ keys: ["Ctrl", "Z"], label: "Desfazer" }] }]} />`, el: Keys },
  PanelCard: { about: "Peças do painel do QuickBrick. Importe pelo arquivo.", code: `import { SliderRow, IconToggle } from "@robostage/stageui/tool/panel-kit";`, el: Kit },
};

export default function Ferramenta() {
  return <DemoList rows={groupOf("ferramenta")!.items} demos={demos} />;
}
