"use client";

import { Save } from "lucide-react";
import { useState } from "react";
import { AlertModal, Button, ConfirmModal, Field, Input, InputModal, Modal, ResultModal, Sheet, StepsModal, Toast, useConfirm, useToast } from "@robostage/stageui";
import { DemoList, Row, type Demo } from "./DemoList";
import { groupOf, type DemoKey } from "./names";

const noop = () => {};

/** Painel parado na página + botão que abre o modal de verdade. */
function Both({ children }: { children: (p: { open: boolean; onClose: () => void; inline?: boolean }) => React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="space-y-6">
      {children({ open: true, onClose: noop, inline: true })}
      <Row><Button size="sm" tone="outline" onClick={() => setOpen(true)}>Abrir de verdade</Button></Row>
      {children({ open, onClose: () => setOpen(false) })}
    </div>
  );
}
function Confirm() {
  const confirm = useConfirm();
  const { addToast } = useToast();
  return (
    <div className="space-y-6">
      <ConfirmModal inline open onClose={noop} onConfirm={noop} title="Excluir teste?" message="As execuções dele também saem." intent="danger" confirmLabel="Excluir" />
      <Row>
        <Button size="sm" tone="outline" onClick={async () => (await confirm({ title: "Excluir teste?", intent: "danger", requireText: "EXCLUIR", confirmLabel: "Excluir" })) && addToast("Teste excluído (demonstração).", "info")}>
          Abrir com texto de segurança
        </Button>
      </Row>
    </div>
  );
}
function Toasts() {
  const { toast, addToast, promise } = useToast();
  return (
    <div className="mx-auto w-full max-w-md space-y-4">
      <Toast type="success" title="Round salvo" message="285 pontos na mesa A." />
      <Toast type="warning" message="Faltam 30 segundos." />
      <Row>
        <Button size="sm" onClick={() => addToast("Round salvo.", "success")}>Sucesso</Button>
        <Button size="sm" tone="outline" onClick={() => toast({ type: "error", message: "Teste excluído.", action: { label: "Desfazer", onClick: () => addToast("Teste de volta.", "info") } })}>Com ação</Button>
        <Button size="sm" tone="outline" onClick={() => promise(new Promise((r) => setTimeout(r, 1600)), { loading: "Salvando…", success: "Tudo salvo!", error: "Falhou." })}>Com espera</Button>
      </Row>
    </div>
  );
}

const demos: Record<DemoKey<"modais">, Demo> = {
  Modal: { about: "O modal base. No celular, sobe do rodapé.", code: `<Modal open={open} onClose={close} title="Salvar rota" icon={<Save />} footer={…}>…</Modal>`, el: () => <Both>{(p) => <Modal {...p} title="Salvar rota" description="A versão anterior continua no histórico." icon={<Save size={20} />} footer={<Button onClick={p.onClose}>Salvar</Button>}><Field label="Nome da rota"><Input defaultValue="Saída 2" /></Field></Modal>}</Both> },
  ConfirmModal: { about: "Pergunta antes de agir. Com useConfirm, vira uma linha.", code: `const confirm = useConfirm();
if (await confirm({ title: "Excluir teste?", requireText: "EXCLUIR" })) { … }`, el: Confirm },
  AlertModal: { about: "Um aviso e um botão.", code: `<AlertModal open={open} onClose={close} title="Mesa liberada" intent="success" />`, el: () => <Both>{(p) => <AlertModal {...p} title="Mesa liberada" message="A equipe já pode posicionar o robô." intent="success" />}</Both> },
  InputModal: { about: "Pede um valor, com validação.", code: `<InputModal open={open} onClose={close} onSubmit={renomear} title="Renomear robô" label="Nome" />`, el: () => <Both>{(p) => <InputModal {...p} onSubmit={p.onClose} title="Renomear robô" label="Nome" defaultValue="Bitzinho" validate={(v) => (v.length < 3 ? "Use pelo menos 3 letras." : undefined)} />}</Both> },
  ResultModal: { about: "Pontuação grande, detalhamento e selo de recorde.", code: `<ResultModal open={open} onClose={close} score={285} record breakdown={[…]} />`, el: () => <Both>{(p) => <ResultModal {...p} title="Fim do round" score={285} record breakdown={[{ label: "Missões", value: 245 }, { label: "Precisão", value: 40 }]} />}</Both> },
  StepsModal: { about: "Assistente em etapas.", code: `<StepsModal open={open} onClose={close} onFinish={criar} title="Nova equipe" steps={[{ title: "Nome", content: … }]} />`, el: () => <Both>{(p) => <StepsModal {...p} title="Nova equipe" onFinish={p.onClose} steps={[{ title: "Nome", description: "Como aparece no placar.", content: <Field label="Equipe"><Input defaultValue="Equipe Alfa" /></Field> }, { title: "Liga", content: <Field label="Liga"><Input defaultValue="FLL" /></Field> }]} />}</Both> },
  Sheet: { about: "Painel lateral, para detalhes sem sair da tela.", code: `<Sheet open={open} onClose={close} side="right" title="Detalhes do round">…</Sheet>`, el: () => <Both>{(p) => <Sheet {...p} title="Detalhes do round" description="Mesa A, 14:20"><p>Duas penalidades e um anexo trocado.</p></Sheet>}</Both> },
  Toast: { about: "Avisos de canto, com ação e espera.", code: `const { addToast, promise } = useToast();
addToast("Round salvo.", "success");
await promise(salvar(), { loading: "Salvando…", success: "Tudo salvo!", error: "Falhou." });`, el: Toasts },
};

export default function Modais() {
  return <DemoList rows={groupOf("modais")!.items} demos={demos} />;
}
